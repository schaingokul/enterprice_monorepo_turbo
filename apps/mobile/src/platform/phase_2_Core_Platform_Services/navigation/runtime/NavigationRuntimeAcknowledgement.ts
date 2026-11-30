
export interface NavigationRuntimeAcknowledgementContext {
  readonly transactionId: string;
  readonly configurationVersion: number;
}

interface PendingAcknowledgement {
  readonly transactionId: string;
  readonly configurationVersion: number;
  readonly promise: Promise<void>;
  resolve: () => void;
  reject: (error: Error) => void;
  timeout: ReturnType<typeof setTimeout>;
  settled: boolean;
}

export class NavigationRuntimeAcknowledgement {
  private readonly pending = new Map<
    string,
    PendingAcknowledgement
  >();

  constructor(
    private readonly timeoutMs: number = 10000,
  ) {
    if (timeoutMs <= 0) {
      throw new Error(
        'Acknowledgement timeout must be greater than zero.',
      );
    }
  }

  waitForRender(
    context: NavigationRuntimeAcknowledgementContext,
  ): Promise<void> {
    if (!context.transactionId.trim()) {
      throw new Error(
        'Transaction ID cannot be empty.',
      );
    }

    if (context.configurationVersion < 1) {
      throw new Error(
        'Configuration version must be greater than zero.',
      );
    }

    const existing = this.pending.get(
      context.transactionId,
    );

    if (existing) {
      if (
        existing.configurationVersion !==
        context.configurationVersion
      ) {
        throw new Error(
          'Transaction acknowledgement version mismatch.',
        );
      }

      return existing.promise;
    }

    let resolvePromise!: () => void;
    let rejectPromise!: (error: Error) => void;

    const promise = new Promise<void>((resolve, reject) => {
      resolvePromise = resolve;
      rejectPromise = reject;
    });

    const acknowledgement: PendingAcknowledgement = {
      transactionId: context.transactionId,
      configurationVersion: context.configurationVersion,
      promise,
      resolve: resolvePromise,
      reject: rejectPromise,
      timeout: setTimeout(() => {
        this.reject(
          context.transactionId,
          new Error(
            `Navigation render acknowledgement timed out for transaction ${context.transactionId}.`,
          ),
        );
      }, this.timeoutMs),
      settled: false,
    };

    this.pending.set(
      context.transactionId,
      acknowledgement,
    );

    return promise;
  }

  acknowledge(
    context: NavigationRuntimeAcknowledgementContext,
  ): void {
    const acknowledgement = this.pending.get(
      context.transactionId,
    );

    if (!acknowledgement) {
      return;
    }

    if (
      acknowledgement.configurationVersion !==
      context.configurationVersion
    ) {
      this.reject(
        context.transactionId,
        new Error(
          'Navigation render acknowledgement version mismatch.',
        ),
      );

      return;
    }

    if (acknowledgement.settled) {
      return;
    }

    acknowledgement.settled = true;

    clearTimeout(acknowledgement.timeout);

    this.pending.delete(context.transactionId);

    acknowledgement.resolve();
  }

  reject(
    transactionId: string,
    error: Error,
  ): void {
    const acknowledgement = this.pending.get(
      transactionId,
    );

    if (!acknowledgement || acknowledgement.settled) {
      return;
    }

    acknowledgement.settled = true;

    clearTimeout(acknowledgement.timeout);

    this.pending.delete(transactionId);

    acknowledgement.reject(error);
  }

  cancelAll(
    reason: string = 'Navigation runtime acknowledgement cancelled.',
  ): void {
    for (const transactionId of this.pending.keys()) {
      this.reject(
        transactionId,
        new Error(reason),
      );
    }
  }

  hasPending(
    transactionId: string,
  ): boolean {
    return this.pending.has(transactionId);
  }

  getPendingCount(): number {
    return this.pending.size;
  }
}
