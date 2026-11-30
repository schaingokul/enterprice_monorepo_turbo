
export interface TTLRecord {
  readonly key: string;
  readonly expiresAt: number;
  timer?: ReturnType<typeof setTimeout>;
}

export class TTLManager {
  private readonly records = new Map<string, TTLRecord>();

  private static readonly MAX_TIMEOUT = 2_147_483_647;

  /**
   * Registers an expiry for a key.
   *
   * TTL of zero means no expiry.
   */
  setTTL(
    key: string,
    ttl: number,
    onExpire: () => void,
  ): void {
    if (!key || key.trim() !== key) {
      throw new Error('Invalid TTL key.');
    }

    if (!Number.isFinite(ttl) || ttl < 0) {
      throw new Error(
        'TTL must be a finite, non-negative number.',
      );
    }

    this.removeTTL(key);

    if (ttl === 0) {
      return;
    }

    const expiresAt = Date.now() + ttl;

    if (!Number.isFinite(expiresAt)) {
      throw new Error('TTL expiry timestamp is invalid.');
    }

    const record: TTLRecord = {
      key,
      expiresAt,
    };

    this.records.set(key, record);

    record.timer = this.scheduleExpiry(record, onExpire);
  }

  /**
   * Checks whether a key has a registered TTL.
   */
  hasTTL(key: string): boolean {
    return this.records.has(key);
  }

  /**
   * Returns the expiry timestamp.
   */
  getExpiry(key: string): number | undefined {
    return this.records.get(key)?.expiresAt;
  }

  /**
   * Checks expiry using the absolute timestamp.
   */
  isExpired(key: string): boolean {
    const record = this.records.get(key);

    return (
      record !== undefined &&
      Date.now() >= record.expiresAt
    );
  }

  /**
   * Returns remaining TTL in milliseconds.
   *
   * Undefined means no registered TTL.
   * Zero means expired.
   */
  getRemainingTTL(key: string): number | undefined {
    const record = this.records.get(key);

    if (!record) {
      return undefined;
    }

    return Math.max(
      0,
      record.expiresAt - Date.now(),
    );
  }

  /**
   * Removes a TTL registration and cancels its timer.
   */
  removeTTL(key: string): void {
    const record = this.records.get(key);

    if (!record) {
      return;
    }

    if (record.timer !== undefined) {
      clearTimeout(record.timer);
    }

    this.records.delete(key);
  }

  /**
   * Clears all TTL registrations.
   */
  clear(): void {
    for (const record of this.records.values()) {
      if (record.timer !== undefined) {
        clearTimeout(record.timer);
      }
    }

    this.records.clear();
  }

  size(): number {
    return this.records.size;
  }

  private scheduleExpiry(
    record: TTLRecord,
    onExpire: () => void,
  ): ReturnType<typeof setTimeout> {
    const remaining =
      record.expiresAt - Date.now();

    const delay = Math.min(
      Math.max(remaining, 0),
      TTLManager.MAX_TIMEOUT,
    );

    return setTimeout(() => {
      // Ignore callbacks belonging to replaced records.
      if (this.records.get(record.key) !== record) {
        return;
      }

      const actualRemaining =
        record.expiresAt - Date.now();

      // Re-schedule if the maximum timeout was reached
      // before the actual expiration timestamp.
      if (actualRemaining > 0) {
        record.timer = this.scheduleExpiry(
          record,
          onExpire,
        );

        return;
      }

      // Remove registration before executing callback.
      this.records.delete(record.key);
      record.timer = undefined;

      onExpire();
    }, delay);
  }
}
