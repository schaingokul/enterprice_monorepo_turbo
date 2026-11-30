
import { CacheManager } from './CacheManager';

export class CacheCleanup {
  private readonly manager: CacheManager;

  private interval: ReturnType<typeof setInterval> | null = null;

  private readonly cleanupInterval: number;

  constructor(
    manager: CacheManager,
    cleanupInterval: number,
  ) {
    if (
      !Number.isFinite(cleanupInterval) ||
      cleanupInterval < 0
    ) {
      throw new Error(
        'Cache cleanup interval must be a finite, non-negative number',
      );
    }

    this.manager = manager;
    this.cleanupInterval = cleanupInterval;
  }

  start(): void {
    // Zero means automatic cleanup is disabled.
    if (this.cleanupInterval === 0) {
      return;
    }

    // Prevent duplicate cleanup intervals.
    if (this.interval !== null) {
      return;
    }

    // Perform initial cleanup.
    this.runCleanup();

    this.interval = setInterval(() => {
      this.runCleanup();
    }, this.cleanupInterval);
  }

  stop(): void {
    if (this.interval === null) {
      return;
    }

    clearInterval(this.interval);
    this.interval = null;
  }

  isRunning(): boolean {
    return this.interval !== null;
  }

  private runCleanup(): void {
    try {
      const removedCount = this.manager.cleanup();

      if (removedCount > 0) {
        console.log(
          `Cache cleanup completed: ${removedCount} expired entries removed`,
        );
      }
    } catch (error: unknown) {
      console.error('Cache cleanup failed:', error);
    }
  }
}
