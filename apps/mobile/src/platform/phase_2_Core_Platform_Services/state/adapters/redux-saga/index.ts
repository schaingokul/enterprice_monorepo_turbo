/**
 * Redux Saga Effect Adapter
 *
 * Public exports for the Redux Saga adapter.
 */

// Main adapter
export {
  ReduxSagaEffectAdapter,
} from './ReduxSagaEffectAdapter';

// Runtime contract
export type {
  ReduxSagaEffectRuntime,
} from './ReduxSagaEffectAdapter';

// Provider metadata
export {
  reduxSagaAdapterMetadata,
} from './metadata';

// Version-specific adapters
export {
  ReduxSagaV1Adapter,
} from './versions/ReduxSagaV1Adapter';

export {
  ReduxSagaV2Adapter,
} from './versions/ReduxSagaV2Adapter';

// Version metadata
export {
  reduxSagaV1AdapterMetadata,
  reduxSagaV2AdapterMetadata,
  reduxSagaVersionAdapterMetadata,
} from './versions/metadata';