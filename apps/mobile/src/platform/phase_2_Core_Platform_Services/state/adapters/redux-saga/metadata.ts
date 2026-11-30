/**
 * Redux Saga Adapter Metadata
 *
 * Provider-level metadata for Redux Saga.
 *
 * Version-specific compatibility is defined separately in:
 *
 * - ./versions/metadata.ts
 */

import {
  AdapterMetadata,
} from '../../version/AdapterMetadata';

import {
  parseVersionRange,
} from '../../version/VersionRange';

export const reduxSagaAdapterMetadata: AdapterMetadata = {
  id: 'redux-saga',
  name: 'Redux Saga Effect Adapter',
  type: 'effect',
  provider: 'redux-saga',

  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange(
      '>=1.0.0 <3.0.0',
    ),
  ],

  priority: 100,
  enabled: true,

  description:
    'Effect adapter for Redux Saga-based side effects.',

  capabilities: {
    effects: true,
    async: true,
    cancellation: true,
    watchers: true,
    workers: true,
    middleware: true,
  },
};