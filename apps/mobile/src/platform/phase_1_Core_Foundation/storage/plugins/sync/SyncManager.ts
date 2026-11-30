import { SyncQueue, SyncOperation, SyncOperationType } from './SyncQueue';

export interface SyncHandler {
  sync(operation: SyncOperation): Promise<void>;
}

const generateId = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
    /[xy]/g,
    (character) => {
      const random = Math.floor(Math.random() * 16);

      const value =
        character === 'x'
          ? random
          : (random & 0x3) | 0x8;

      return value.toString(16);
    },
  );
};

export class SyncManager {
  private queue: SyncQueue;

  private handler?: SyncHandler;

  constructor() {
    this.queue = new SyncQueue();
  }

  setHandler(handler: SyncHandler): void {
    this.handler = handler;
  }

  addCreate(key: string, data: any): void {
    this.queue.add({
      id: generateId(),

      type: SyncOperationType.CREATE,

      key,

      data,

      createdAt: Date.now(),
    });
  }

  addUpdate(key: string, data: any): void {
    this.queue.add({
      id: generateId(),

      type: SyncOperationType.UPDATE,

      key,

      data,

      createdAt: Date.now(),
    });
  }

  addDelete(key: string): void {
    this.queue.add({
      id: generateId(),

      type: SyncOperationType.DELETE,

      key,

      createdAt: Date.now(),
    });
  }

  async sync(): Promise<void> {
    if (!this.handler) {
      throw new Error('Sync handler not configured');
    }

    const operations = this.queue.getAll();

    for (const operation of operations) {
      await this.handler.sync(operation);

      this.queue.remove(operation.id);
    }
  }

  getQueue(): SyncQueue {
    return this.queue;
  }

  clear(): void {
    this.queue.clear();
  }

  
}
