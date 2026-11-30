/**
 * React Context State Adapter
 *
 * Public exports for the Context adapter.
 */

// Main adapter
export {
  ContextStateAdapter,
} from './ContextStateAdapter';

// Runtime contract
export type {
  ContextStateRuntime,
} from './ContextStateAdapter';

// Store
export {
  ContextStateStore,
} from './ContextStateStore';

// Provider metadata
export {
  contextAdapterMetadata,
} from './metadata';

// Version-specific adapter
export {
  ReactContextAdapter,
} from './versions/ReactContextAdapter';