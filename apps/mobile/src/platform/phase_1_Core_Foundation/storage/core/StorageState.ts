
// Revised Patterns 
import type { StorageStatus } from '../foundation';

/**
 * Public immutable Storage SDK state.
 */
export interface StorageStateSnapshot {
  readonly status: StorageStatus;
  readonly initialized: boolean;
  readonly running: boolean;

  readonly provider?: string;
  readonly namespace?: string;

  readonly initializedAt?: number;
  readonly stoppedAt?: number;
}

/**
 * Internal mutable state.
 */
type MutableStorageState = {
  -readonly [K in keyof StorageStateSnapshot]:
    StorageStateSnapshot[K];
};

const ALLOWED_TRANSITIONS: Record<
  StorageStatus,
  readonly StorageStatus[]
> = {
  created: ['initializing', 'destroyed'],
  idle: ['initializing', 'destroyed'],
  initializing: ['ready', 'failed', 'destroyed'],
  ready: ['running', 'destroyed'],
  running: ['stopping', 'destroyed'],
  stopping: ['stopped', 'failed', 'destroyed'],
  stopped: ['running', 'destroyed'],
  failed: ['initializing', 'destroyed'],
  destroyed: [],
};

export class StorageState {
  private state: MutableStorageState;

  constructor() {
    this.state = this.createInitialState();
  }

  /**
   * Creates initial state.
   */
  private createInitialState(): MutableStorageState {
    return {
      status: 'created',
      initialized: false,
      running: false,
    };
  }

  /**
   * Returns an immutable state snapshot.
   */
  get(): StorageStateSnapshot {
    return Object.freeze({ ...this.state });
  }

  /**
   * Updates lifecycle status.
   */
  setStatus(status: StorageStatus): void {
    if (this.state.status === status) {
      return;
    }

    const allowed = ALLOWED_TRANSITIONS[this.state.status];

    if (!allowed?.includes(status)) {
      throw new Error(
        `Invalid Storage state transition: ${this.state.status} -> ${status}`,
      );
    }

    const now = Date.now();

    const next: MutableStorageState = {
      ...this.state,
      status,
    };

    switch (status) {
      case 'ready':
        next.initialized = true;
        next.running = false;
        next.initializedAt = now;
        next.stoppedAt = undefined;
        break;

      case 'running':
        next.initialized = true;
        next.running = true;
        next.stoppedAt = undefined;
        break;

      case 'stopping':
        next.running = false;
        break;

      case 'stopped':
        next.initialized = true;
        next.running = false;
        next.stoppedAt = now;
        break;

      case 'failed':
      case 'destroyed':
        next.initialized = false;
        next.running = false;
        next.stoppedAt = now;
        break;

      case 'created':
      case 'idle':
      case 'initializing':
        next.initialized = false;
        next.running = false;
        break;
    }

    this.state = next;
  }

  /**
   * Sets active provider.
   */
  setProvider(provider: string): void {
    this.state = {
      ...this.state,
      provider,
    };
  }

  /**
   * Sets active namespace.
   */
  setNamespace(namespace: string): void {
    this.state = {
      ...this.state,
      namespace,
    };
  }

  isInitialized(): boolean {
    return this.state.initialized;
  }

  isRunning(): boolean {
    return this.state.running;
  }

  isFailed(): boolean {
    return this.state.status === 'failed';
  }

  isDestroyed(): boolean {
    return this.state.status === 'destroyed';
  }

  /**
   * Resets state.
   */
  reset(): void {
    this.state = this.createInitialState();
  }
}

// /**
//  * Storage SDK runtime states.
//  */

// import type { StorageStatus } from '../foundation';

// // export type StorageStatus =
// //   | 'idle'
// //   | 'initializing'
// //   | 'created'
// //   | 'ready'
// //   | 'running'
// //   | 'stopping'
// //   | 'stopped'
// //   | 'destroyed'
// //   | 'failed';

// /**
//  * Runtime state of storage SDK.
//  */
// export interface StorageStateSnapshot {
//   /**
//    * Current lifecycle status.
//    */
//   status: StorageStatus;

//   /**
//    * SDK initialized.
//    */
//   initialized: boolean;

//   /**
//    * SDK started.
//    */
//   running: boolean;

//   /**
//    * Active provider.
//    */
//   provider?: string;

//   /**
//    * Active namespace.
//    */
//   namespace?: string;

//   /**
//    * Initialization timestamp.
//    */
//   initializedAt?: number;

//   /**
//    * Shutdown timestamp.
//    */
//   stoppedAt?: number;
// }

// /**
//  * Storage state manager.
//  *
//  * Responsibilities:
//  * - Maintain SDK lifecycle state.
//  * - Track initialization and running status.
//  * - Track active provider and namespace.
//  * - Provide immutable state snapshots.
//  */

// export class StorageState {
//   private state: StorageStateSnapshot;

//   constructor() {
//     this.state = this.createInitialState();
//   }

//     /**
//    * Creates the initial runtime state.
//    */
//   private createInitialState(): StorageStateSnapshot {
//     return {
//       status: 'created',
//       initialized: false,
//       running: false,
//     };
//   }

//   /**
//    * Get current state.
//    */
//   get(): StorageStateSnapshot {
//     return {
//       ...this.state,
//     };
//   }

//   /**
//    * Update lifecycle status.
//    */
// setStatus(status: StorageStatus): void {
//   this.state.status = status;

//   switch (status) {
//     case 'ready':
//       this.state.initialized = true;
//       this.state.running = false;
//       this.state.initializedAt = Date.now();
//       this.state.stoppedAt = undefined;
//       break;

//     case 'running':
//       this.state.initialized = true;
//       this.state.running = true;
//       this.state.stoppedAt = undefined;
//       break;

//     case 'stopping':
//     case 'stopped':
//       this.state.running = false;
//       this.state.stoppedAt = Date.now();
//       break;

//     case 'failed':
//     case 'destroyed':
//       this.state.initialized = false;
//       this.state.running = false;
//       this.state.stoppedAt = Date.now();
//       break;

//     case 'created':
//     case 'idle':
//     case 'initializing':
//       this.state.initialized = false;
//       this.state.running = false;
//       break;
//   }
// }

//   /**
//    * Set active provider.
//    */
//   setProvider(provider: string): void {
//     this.state.provider = provider;
//   }

//   /**
//    * Set active namespace.
//    */
//   setNamespace(namespace: string): void {
//     this.state.namespace = namespace;
//   }

//  /**
//    * Check whether SDK is initialized.
//    */
//   isInitialized(): boolean {
//     return this.state.initialized;
//   }

//   /**
//    * Check whether SDK is running.
//    */
//   isRunning(): boolean {
//     return this.state.running;
//   }

//   /**
//    * Check whether SDK has failed.
//    */
//   isFailed(): boolean {
//     return this.state.status === 'failed';
//   }

//     /**
//    * Check whether SDK is destroyed.
//    */
//   isDestroyed(): boolean {
//     return this.state.status === 'destroyed';
//   }

//   /**
//    * Reset runtime state.
//    */
//   reset(): void {
//     this.state = this.createInitialState();
//   }
// }
