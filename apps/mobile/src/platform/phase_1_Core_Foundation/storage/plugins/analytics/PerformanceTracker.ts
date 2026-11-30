export interface PerformanceRecord {
  operation: string;

  duration: number;

  timestamp: number;
}
export class PerformanceTracker {
  private records: PerformanceRecord[] = [];

  private activeOperations = new Map<string, number>();

  start(operation: string): void {
    this.activeOperations.set(operation, Date.now());
  }

  end(operation: string): void {
    const startTime = this.activeOperations.get(operation);

    if (startTime === undefined) {
      return;
    }

    this.records.push({
      operation,
      duration: Date.now() - startTime,
      timestamp: Date.now(),
    });

    this.activeOperations.delete(operation);
  }

  getRecords(): PerformanceRecord[] {
    return [...this.records];
  }

  clear(): void {
    this.records = [];
    this.activeOperations.clear();
  }
}
