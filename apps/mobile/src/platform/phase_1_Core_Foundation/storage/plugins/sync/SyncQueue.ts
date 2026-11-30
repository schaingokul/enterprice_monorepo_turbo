export enum SyncOperationType {
  CREATE = 'create',

  UPDATE = 'update',

  DELETE = 'delete',
}

export interface SyncOperation {
  id: string;

  type: SyncOperationType;

  key: string;

  data?: any;

  createdAt: number;
}

export class SyncQueue {
  private queue: SyncOperation[];

  constructor() {
    this.queue = [];
  }

  add(operation: SyncOperation): void {
    this.queue.push(operation);
  }

  remove(id: string): void {
    this.queue = this.queue.filter(item => item.id !== id);
  }

  getAll(): SyncOperation[] {
    return [...this.queue];
  }

  size(): number {
    return this.queue.length;
  }

  clear(): void {
    this.queue = [];
  }

  isEmpty(): boolean {
    return this.queue.length === 0;
  }
}
