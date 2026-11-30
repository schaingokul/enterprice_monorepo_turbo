
import type { NavigationTree } from '../models/NavigationTree';

import {
  createNavigationRuntimeSnapshot,
  type NavigationRuntimeSnapshot,
} from './NavigationRuntimeSnapshot';

export type NavigationRuntimeListener = () => void;

export class NavigationRuntimeStore {
  private snapshot?: NavigationRuntimeSnapshot;

  private readonly listeners = new Set<NavigationRuntimeListener>();

  private readonly appliedTransactions = new Set<string>();

  initialize(
    tree: NavigationTree,
    configurationVersion: number,
  ): NavigationRuntimeSnapshot {
    if (this.snapshot) {
      throw new Error(
        'Navigation runtime store has already been initialized.',
      );
    }

    const snapshot = createNavigationRuntimeSnapshot(
      tree,
      configurationVersion,
    );

    this.snapshot = snapshot;

    this.notifyListeners();

    return snapshot;
  }

  getSnapshot = (): NavigationRuntimeSnapshot | undefined => {
    return this.snapshot;
  };

  subscribe = (
    listener: NavigationRuntimeListener,
  ): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  publish(
    tree: NavigationTree,
    configurationVersion: number,
    transactionId: string,
  ): NavigationRuntimeSnapshot {
    if (!this.snapshot) {
      throw new Error(
        'Navigation runtime store has not been initialized.',
      );
    }

    if (!transactionId.trim()) {
      throw new Error(
        'Transaction ID cannot be empty.',
      );
    }

    if (this.appliedTransactions.has(transactionId)) {
      if (
        this.snapshot.configurationVersion === configurationVersion &&
        this.snapshot.transactionId === transactionId
      ) {
        return this.snapshot;
      }

      throw new Error(
        `Transaction ${transactionId} has already been applied.`,
      );
    }

    if (
      configurationVersion !==
      this.snapshot.configurationVersion + 1
    ) {
      throw new Error(
        'Invalid navigation configuration version.',
      );
    }

    const nextSnapshot = createNavigationRuntimeSnapshot(
      tree,
      configurationVersion,
      transactionId,
    );

    this.snapshot = nextSnapshot;
    this.appliedTransactions.add(transactionId);

    this.notifyListeners();

    return nextSnapshot;
  }

  restore(
    previousSnapshot: NavigationRuntimeSnapshot,
    transactionId: string,
  ): NavigationRuntimeSnapshot {
    if (!this.snapshot) {
      throw new Error(
        'Navigation runtime store has not been initialized.',
      );
    }

    if (!transactionId.trim()) {
      throw new Error(
        'Transaction ID cannot be empty.',
      );
    }

    if (
      this.snapshot.transactionId !== transactionId
    ) {
      throw new Error(
        'Cannot restore runtime state: transaction ownership mismatch.',
      );
    }

    if (
      previousSnapshot.configurationVersion >=
      this.snapshot.configurationVersion
    ) {
      throw new Error(
        'Previous runtime snapshot version is invalid.',
      );
    }

    this.snapshot = createNavigationRuntimeSnapshot(
  previousSnapshot.tree,
  previousSnapshot.configurationVersion,
  transactionId,
);

    this.appliedTransactions.delete(transactionId);

    this.notifyListeners();

    return previousSnapshot;
  }

  getVersion(): number {
    return this.snapshot?.configurationVersion ?? 0;
  }

  isInitialized(): boolean {
    return this.snapshot !== undefined;
  }

  private notifyListeners(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}
