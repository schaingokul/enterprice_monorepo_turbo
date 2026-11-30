
/**
 * Date utility helper.
 *
 * All timestamps and durations use milliseconds
 * unless the method explicitly states otherwise.
 */
export class DateUtil {
  /**
   * Get current timestamp in milliseconds.
   */
  static now(): number {
    return Date.now();
  }

  /**
   * Create Date object.
   */
  static create(timestamp?: number): Date {
    if (timestamp === undefined) {
      return new Date();
    }

    this.ensureTimestamp(timestamp);

    return new Date(timestamp);
  }

  /**
   * Convert Date to timestamp.
   */
  static toTimestamp(date: Date): number {
    if (!this.isValid(date)) {
      throw new RangeError('Invalid date.');
    }

    return date.getTime();
  }

  /**
   * Check whether an expiration timestamp has passed.
   */
  static isExpired(expiresAt?: number): boolean {
    if (expiresAt === undefined) {
      return false;
    }

    if (!this.isValidTimestamp(expiresAt)) {
      throw new RangeError('Invalid expiration timestamp.');
    }

    return this.now() >= expiresAt;
  }

  /**
   * Add milliseconds to current time.
   */
  static addMilliseconds(milliseconds: number): number {
    this.ensureDuration(milliseconds);

    const result = this.now() + milliseconds;

    this.ensureTimestamp(result);

    return result;
  }

  /**
   * Add seconds to current time.
   */
  static addSeconds(seconds: number): number {
    this.ensureDuration(seconds);

    return this.addMilliseconds(seconds * 1000);
  }

  /**
   * Add minutes to current time.
   */
  static addMinutes(minutes: number): number {
    this.ensureDuration(minutes);

    return this.addMilliseconds(minutes * 60 * 1000);
  }

  /**
   * Add hours to current time.
   */
  static addHours(hours: number): number {
    this.ensureDuration(hours);

    return this.addMilliseconds(hours * 60 * 60 * 1000);
  }

  /**
   * Add days to current time.
   */
  static addDays(days: number): number {
    this.ensureDuration(days);

    return this.addMilliseconds(days * 24 * 60 * 60 * 1000);
  }

  /**
   * Difference between two timestamps.
   *
   * Returns milliseconds.
   */
  static difference(start: number, end: number): number {
    this.ensureTimestamp(start);
    this.ensureTimestamp(end);

    return end - start;
  }

  /**
   * Format timestamp as ISO string.
   */
  static toISOString(timestamp?: number): string {
    return this.create(timestamp).toISOString();
  }

  /**
   * Check whether a Date object is valid.
   */
  static isValid(date: unknown): date is Date {
    return (
      date instanceof Date &&
      Number.isFinite(date.getTime())
    );
  }

  /**
   * Check whether a numeric timestamp is valid.
   */
  static isValidTimestamp(timestamp: unknown): timestamp is number {
    return (
      typeof timestamp === 'number' &&
      Number.isFinite(timestamp) &&
      Number.isFinite(new Date(timestamp).getTime())
    );
  }

  /**
   * Validate a timestamp.
   */
  private static ensureTimestamp(timestamp: number): void {
    if (!this.isValidTimestamp(timestamp)) {
      throw new RangeError('Invalid timestamp.');
    }
  }

  /**
   * Validate a duration.
   *
   * Negative durations are permitted because they can
   * represent dates in the past.
   */
  private static ensureDuration(duration: number): void {
    if (!Number.isFinite(duration)) {
      throw new RangeError('Duration must be a finite number.');
    }
  }
}
