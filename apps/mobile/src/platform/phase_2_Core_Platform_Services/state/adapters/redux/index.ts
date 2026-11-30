/**
 * Redux State Adapter
 *
 * Public exports for the Redux adapter.
 */

export {
  ReduxStateAdapter,
} from './ReduxStateAdapter';

export {
  ReduxStateStore,
} from './ReduxStateStore';

export type {
  ReduxStoreLike,
} from './ReduxStateStore';

export {
  reduxAdapterMetadata,
} from './metadata';

export {
  ReduxV4Adapter,
} from './versions/ReduxV4Adapter';

export {
  ReduxV5Adapter,
} from './versions/ReduxV5Adapter';

export type {
  ReduxVersionAdapter,
} from './versions/ReduxVersionAdapter';

export {
  reduxV4AdapterMetadata,
  reduxV5AdapterMetadata,
  reduxVersionAdapterMetadata,
} from './versions/metadata';