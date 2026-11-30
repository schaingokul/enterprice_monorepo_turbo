
import { StorageState } from './StorageState';

import {
  EVENT_NAMES,
  EventDispatcher,
} from '../foundation';

/**
 * Storage SDK lifecycle manager.
 *
 * Responsibilities:
 * - Initialize the Storage SDK.
 * - Manage SDK start and stop operations.
 * - Prevent concurrent initialization.
 * - Prevent operations during destruction.
 * - Manage lifecycle events.
 * - Destroy the SDK safely.
 */
export class StorageLifecycle {
  private readonly state: StorageState;

  private readonly events: EventDispatcher;

  private initializationPromise?: Promise<void>;

  private destructionPromise?: Promise<void>;

  private destroying = false;

  private destroyed = false;

  constructor(
    state?: StorageState,
    events?: EventDispatcher,
  ) {
    this.state = state ?? new StorageState();
    this.events = events ?? new EventDispatcher();
  }

  /**
   * Initialize Storage SDK.
   *
   * Concurrent calls share the same initialization operation.
   */
  public async initialize(): Promise<void> {
    if (this.destroyed || this.destroying) {
      throw new Error(
        'Cannot initialize a destroyed or destroying Storage SDK.',
      );
    }

    if (this.state.isInitialized()) {
      return;
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    const operation = this.initializeInternal();

    this.initializationPromise = operation;

    try {
      await operation;
    } finally {
      if (this.initializationPromise === operation) {
        this.initializationPromise = undefined;
      }
    }
  }

  /**
   * Internal initialization process.
   */
  private async initializeInternal(): Promise<void> {
    this.state.setStatus('initializing');

    try {
      // Future integration:
      // 1. Initialize core storage infrastructure.
      // 2. Validate storage dependencies.
      // 3. Prepare lifecycle resources.
      //
      // Provider initialization belongs to StorageEngine
      // and ProviderManager.

      this.state.setStatus('ready');

    } catch (error) {
      if (this.state.get().status === 'initializing') {
        this.state.setStatus('failed');
      }

      throw error;
    }

    this.events.dispatchLifecycle(
      EVENT_NAMES.INITIALIZED,
    );
  }

  /**
   * Start Storage SDK.
   *
   * Initializes automatically if necessary.
   */
  public async start(): Promise<void> {
    if (this.destroyed || this.destroying) {
      throw new Error(
        'Cannot start a destroyed or destroying Storage SDK.',
      );
    }

    if (this.state.isRunning()) {
      return;
    }

    await this.initialize();

    if (this.destroyed || this.destroying) {
      throw new Error(
        'Storage SDK was destroyed during initialization.',
      );
    }

    if (this.state.isRunning()) {
      return;
    }

    this.state.setStatus('running');

    this.events.dispatchLifecycle(
      EVENT_NAMES.STARTED,
    );
  }

  /**
   * Stop Storage SDK.
   *
   * Providers remain initialized.
   * Background tasks can be stopped here.
   */
  public async stop(): Promise<void> {
    if (this.destroyed || !this.state.isRunning()) {
      return;
    }

    this.state.setStatus('stopping');

    try {
      // Future integration:
      // 1. Stop background synchronization.
      // 2. Stop plugin background tasks.
      // 3. Stop scheduled cleanup tasks.

      this.state.setStatus('stopped');

      this.events.dispatchLifecycle(
        EVENT_NAMES.STOPPED,
      );

    } catch (error) {
      if (this.state.get().status === 'stopping') {
        this.state.setStatus('failed');
      }

      throw error;
    }
  }

  /**
   * Destroy Storage SDK completely.
   *
   * Concurrent destruction calls share one operation.
   */
  public destroy(): Promise<void> {
    if (this.destructionPromise) {
      return this.destructionPromise;
    }

    if (this.destroyed) {
      return Promise.resolve();
    }

    this.destroying = true;

    const operation = this.destroyInternal();

    const trackedOperation = operation.finally(() => {
      if (this.destructionPromise === trackedOperation) {
        this.destructionPromise = undefined;
      }
    });

    this.destructionPromise = trackedOperation;

    return trackedOperation;
  }

  /**
   * Internal destruction workflow.
   */
  private async destroyInternal(): Promise<void> {
    try {
      // Wait for initialization to finish.
      if (this.initializationPromise) {
        try {
          await this.initializationPromise;
        } catch {
          // Continue destruction after initialization failure.
        }
      }

      if (this.destroyed) {
        return;
      }

      // Stop running operations before destruction.
      if (this.state.isRunning()) {
        await this.stop();
      }

    } finally {
      if (!this.state.isDestroyed()) {
        this.state.setStatus('destroyed');
      }

      this.destroyed = true;
      this.destroying = false;

      this.events.dispatchLifecycle(
        EVENT_NAMES.DESTROYED,
      );
    }
  }

  /**
   * Get StorageState manager.
   */
  public getState(): StorageState {
    return this.state;
  }

  /**
   * Check initialization status.
   */
  public isInitialized(): boolean {
    return this.state.isInitialized();
  }

  /**
   * Check running status.
   */
  public isRunning(): boolean {
    return this.state.isRunning();
  }

  /**
   * Check destruction status.
   */
  public isDestroyed(): boolean {
    return this.destroyed;
  }

  /**
   * Check whether destruction is in progress.
   */
  public isDestroying(): boolean {
    return this.destroying;
  }
}

/**
 * Storage lifecycle manager.
 *
 * Responsibilities:
 * - Manage SDK lifecycle transitions.
 * - Prevent duplicate initialization.
 * - Coordinate start, stop and destroy operations.
 * - Dispatch lifecycle events after transitions.
 */

// export class StorageLifecycle {
//   private readonly state: StorageState;

//   private readonly events: EventDispatcher;

//   constructor(state?: StorageState, events?: EventDispatcher) {
//     this.state = state ?? new StorageState();

//     this.events = events ?? new EventDispatcher();
//   }

//   /**
//    * Initialize storage SDK.
//    */
//   async initialize(): Promise<void> {
//     if (this.state.isInitialized()) {
//       return;
//     }

//     this.state.setStatus('initializing');

//     this.events.dispatchLifecycle(EVENT_NAMES.INITIALIZED);

//     this.state.setStatus('ready');
//   }

//   /**
//    * Start storage.
//    */
//   async start(): Promise<void> {
//     if (this.state.isRunning()) {
//       return;
//     }

//     if (!this.state.isInitialized()) {
//       await this.initialize();
//     }

//     this.state.setStatus('running');

//     this.events.dispatchLifecycle(EVENT_NAMES.STARTED);
//   }

//   /**
//    * Stop storage.
//    */
//   async stop(): Promise<void> {
//     if (!this.state.isRunning()) {
//       return;
//     }

//     this.state.setStatus('stopping');

//     this.events.dispatchLifecycle(EVENT_NAMES.STOPPED);

//     this.state.setStatus('stopped');
//   }

//   /**
//    * Destroy storage completely.
//    */
//   async destroy(): Promise<void> {
//     this.state.setStatus('destroyed');

//     this.events.dispatchLifecycle(EVENT_NAMES.DESTROYED);

//     this.events.clear();
//   }

//   /**
//    * Get current state.
//    */
//   getState(): StorageState {
//     return this.state;
//   }
// }
