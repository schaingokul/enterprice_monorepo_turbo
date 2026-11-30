export interface StorageMetrics {
  reads: number;

  writes: number;

  deletes: number;

  errors: number;

  cacheHits: number;

  cacheMisses: number;
}

export class MetricsCollector {
  private metrics: StorageMetrics;

  constructor() {
    this.metrics = {
      reads: 0,

      writes: 0,

      deletes: 0,

      errors: 0,

      cacheHits: 0,

      cacheMisses: 0,
    };
  }

  recordRead(): void {
    this.metrics.reads++;
  }

  recordWrite(): void {
    this.metrics.writes++;
  }

  recordDelete(): void {
    this.metrics.deletes++;
  }

  recordError(): void {
    this.metrics.errors++;
  }

  recordCacheHit(): void {
    this.metrics.cacheHits++;
  }

  recordCacheMiss(): void {
    this.metrics.cacheMisses++;
  }

  getMetrics(): StorageMetrics {
    return {
      ...this.metrics,
    };
  }

  reset(): void {
    this.metrics = {
      reads: 0,

      writes: 0,

      deletes: 0,

      errors: 0,

      cacheHits: 0,

      cacheMisses: 0,
    };
  }
}
