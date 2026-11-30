// /**
//  * Redux v5 Adapter
//  *
//  * Version-specific adapter for Redux 5.x.
//  *
//  * This adapter implements the generic StateAdapter contract
//  * while keeping Redux v5-specific behavior isolated from
//  * the State Engine core.
//  */

// import {
//   StateAdapter,
// } from '../../../contracts/StateAdapter';

// import {
//   StateDefinition,
// } from '../../../contracts/StateDefinition';

// import {
//   StateStore,
// } from '../../../contracts/StateStore';

// import {
//   ReduxStateStore,
//   ReduxStoreLike,
// } from '../ReduxStateStore';

// export class ReduxV5Adapter
//   implements StateAdapter
// {
//   public readonly name =
//     'redux-v5';

//   private initialized = false;

//   /**
//    * Initialize Redux v5 adapter.
//    */
//   async initialize(): Promise<void> {
//     if (this.initialized) {
//       return;
//     }

//     this.initialized = true;
//   }

//   /**
//    * Dispose Redux v5 adapter.
//    */
//   async dispose(): Promise<void> {
//     if (!this.initialized) {
//       return;
//     }

//     this.initialized = false;
//   }

//   /**
//    * Check whether the adapter is initialized.
//    */
//   isInitialized(): boolean {
//     return this.initialized;
//   }

//   /**
//    * Check whether this adapter supports the state definition.
//    */
//   supports<TState = unknown>(
//     definition: StateDefinition<TState>,
//   ): boolean {
//     return (
//       this.initialized &&
//       !!definition &&
//       typeof definition.name === 'string' &&
//       definition.name.length > 0
//     );
//   }

//   /**
//    * Create a Redux v5 state store.
//    */
//   createStore<TState = unknown>(
//     definition: StateDefinition<TState>,
//   ): StateStore<TState> {
//     this.ensureInitialized();

//     if (!definition) {
//       throw new Error(
//         '[ReduxV5Adapter] State definition is required.',
//       );
//     }

//     if (
//       !definition.name ||
//       typeof definition.name !== 'string'
//     ) {
//       throw new Error(
//         '[ReduxV5Adapter] State name must be a non-empty string.',
//       );
//     }

//     const store =
//       new ReduxStateStore<TState>(
//         definition.name,
//         definition.initialState,
//         definition,
//       );

//     store.initialize();

//     return store;
//   }

//   /**
//    * Dispatch an action through Redux v5.
//    */
//   dispatch<TPayload = unknown>(
//     store: StateStore,
//     action: string,
//     payload?: TPayload,
//   ): void {
//     this.ensureInitialized();

//     if (!store) {
//       throw new Error(
//         '[ReduxV5Adapter] State store is required.',
//       );
//     }

//     if (
//       !action ||
//       typeof action !== 'string'
//     ) {
//       throw new Error(
//         '[ReduxV5Adapter] Action must be a non-empty string.',
//       );
//     }

//     const reduxStore =
//       this.getReduxStore(store);

//     reduxStore.dispatchAction(
//       action,
//       payload,
//     );
//   }

//   /**
//    * Attach an actual Redux v5 store.
//    *
//    * Redux types are intentionally hidden behind
//    * ReduxStoreLike so the State Engine remains
//    * framework-independent.
//    */
//   attachReduxStore<TState>(
//     store: StateStore<TState>,
//     reduxStore: ReduxStoreLike<TState>,
//   ): void {
//     this.ensureInitialized();

//     if (!reduxStore) {
//       throw new Error(
//         '[ReduxV5Adapter] Redux store is required.',
//       );
//     }

//     const reduxStateStore =
//       this.getReduxStore(store);

//     reduxStateStore.attachReduxStore(
//       reduxStore,
//     );
//   }

//   /**
//    * Get the Redux-specific store implementation.
//    */
//   private getReduxStore<TState>(
//     store: StateStore<TState>,
//   ): ReduxStateStore<TState> {
//     if (
//       !(store instanceof ReduxStateStore)
//     ) {
//       throw new Error(
//         '[ReduxV5Adapter] Provided store is not a ReduxStateStore.',
//       );
//     }

//     return store;
//   }

//   /**
//    * Ensure the adapter is initialized.
//    */
//   private ensureInitialized(): void {
//     if (!this.initialized) {
//       throw new Error(
//         '[ReduxV5Adapter] Adapter is not initialized.',
//       );
//     }
//   }
// }


import {
  createStore,
  Reducer,
} from 'redux';

import {
  StateDefinition,
  StateAction,
} from '../../../contracts/StateDefinition';

import {
  StateStore,
} from '../../../contracts/StateStore';

import {
  ReduxStateStore,
  ReduxStoreLike,
} from '../ReduxStateStore';

import {
  ReduxVersionAdapter,
} from './ReduxVersionAdapter';

export class ReduxV5Adapter
  implements ReduxVersionAdapter
{
  public readonly name = 'redux-v5';

  public readonly supportedVersion = '5.x';

  private initialized = false;

  // ============================================================
  // Lifecycle
  // ============================================================

  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;

    console.log(
      '[ReduxV5Adapter] Initialized',
    );
  }

  async dispose(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.initialized = false;

    console.log(
      '[ReduxV5Adapter] Disposed',
    );
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  // ============================================================
  // Capability
  // ============================================================

  supports<TState = unknown>(
    definition: StateDefinition<TState>,
  ): boolean {
    return (
      this.initialized &&
      !!definition &&
      typeof definition.name === 'string' &&
      definition.name.length > 0
    );
  }

  // ============================================================
  // Store Creation
  // ============================================================

  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState> {
    this.ensureInitialized();

    this.validateDefinition(definition);

    /**
     * Create reducer from the framework-independent
     * StateDefinition.actions.
     */
    const reducer =
      this.createReducer(definition);

    /**
     * Create the actual Redux store.
     */
    const reduxStore =
      createStore(reducer);

    /**
     * Wrap the Redux store inside our framework-independent
     * ReduxStateStore abstraction.
     */
    const stateStore =
      new ReduxStateStore<TState>(
        definition.name,
        definition.initialState,
        definition,
      );

    stateStore.initialize();

    /**
     * Attach actual Redux store.
     */
    stateStore.attachReduxStore(
      this.toReduxStoreLike<TState>(
        reduxStore,
      ),
    );

    return stateStore;
  }

  // ============================================================
  // Dispatch
  // ============================================================

  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (!store) {
      throw new Error(
        '[ReduxV5Adapter] Store is required.',
      );
    }

    if (
      typeof action !== 'string' ||
      action.length === 0
    ) {
      throw new Error(
        '[ReduxV5Adapter] Action name is required.',
      );
    }

    const reduxStateStore =
      this.getReduxStateStore(store);

    reduxStateStore.dispatchAction(
      action,
      payload,
    );
  }

  // ============================================================
  // Attach Existing Redux Store
  // ============================================================

  attachReduxStore<TState>(
    store: StateStore<TState>,
    reduxStore: ReduxStoreLike<TState>,
  ): void {
    this.ensureInitialized();

    if (!reduxStore) {
      throw new Error(
        '[ReduxV5Adapter] Redux store is required.',
      );
    }

    const reduxStateStore =
      this.getReduxStateStore(store);

    reduxStateStore.attachReduxStore(
      reduxStore,
    );
  }

  // ============================================================
  // Reducer Creation
  // ============================================================

  private createReducer<TState>(
    definition: StateDefinition<TState>,
  ): Reducer<TState> {
    const actions =
      definition.actions ?? {};

    return (
      state = definition.initialState,
      action: {
        type: string;
        payload?: unknown;
      },
    ): TState => {
      const stateAction =
        actions[action.type];

      /**
       * Unknown Redux action.
       *
       * Redux reducers must return the existing state.
       */
      if (!stateAction) {
        return state;
      }

      return stateAction(
        state,
        action.payload,
      );
    };
  }

  // ============================================================
  // Redux Store Adapter
  // ============================================================

  private toReduxStoreLike<TState>(
    reduxStore: {
      getState(): TState;
      dispatch(action: unknown): unknown;
      subscribe(
        listener: () => void,
      ): () => void;
    },
  ): ReduxStoreLike<TState> {
    return {
      getState: () =>
        reduxStore.getState(),

      dispatch: (action: unknown) =>
        reduxStore.dispatch(action),

      subscribe: (
        listener: () => void,
      ) =>
        reduxStore.subscribe(listener),
    };
  }

  // ============================================================
  // Helpers
  // ============================================================

  private getReduxStateStore<TState>(
    store: StateStore<TState>,
  ): ReduxStateStore<TState> {
    if (
      !(store instanceof ReduxStateStore)
    ) {
      throw new Error(
        '[ReduxV5Adapter] Provided store is not a ReduxStateStore.',
      );
    }

    return store;
  }

  private validateDefinition<TState>(
    definition: StateDefinition<TState>,
  ): void {
    if (!definition) {
      throw new Error(
        '[ReduxV5Adapter] State definition is required.',
      );
    }

    if (
      typeof definition.name !== 'string' ||
      definition.name.length === 0
    ) {
      throw new Error(
        '[ReduxV5Adapter] State definition name is required.',
      );
    }

    if (
      definition.actions &&
      typeof definition.actions !== 'object'
    ) {
      throw new Error(
        `[ReduxV5Adapter] Invalid actions for state "${definition.name}".`,
      );
    }
  }

  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        '[ReduxV5Adapter] Adapter is not initialized.',
      );
    }
  }
}