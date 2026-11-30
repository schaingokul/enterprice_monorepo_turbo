/**
 * Redux Saga Version Adapter Metadata
 *
 * Defines compatibility information for each supported
 * Redux Saga version adapter.
 */

import {
  AdapterMetadata,
} from '../../../version/AdapterMetadata';

import {
  parseVersionRange,
} from '../../../version/VersionRange';

export const reduxSagaV1AdapterMetadata: AdapterMetadata = {
  id: 'redux-saga-v1',
  name: 'Redux Saga v1 Effect Adapter',
  type: 'effect',
  provider: 'redux-saga',

  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange(
      '>=1.0.0 <2.0.0',
    ),
  ],

  priority: 90,
  enabled: true,

  description:
    'Effect adapter for Redux Saga 1.x.',

  capabilities: {
    effects: true,
    async: true,
    cancellation: true,
    watchers: true,
    workers: true,
    middleware: true,
  },
};

export const reduxSagaV2AdapterMetadata: AdapterMetadata = {
  id: 'redux-saga-v2',
  name: 'Redux Saga v2 Effect Adapter',
  type: 'effect',
  provider: 'redux-saga',

  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange(
      '>=2.0.0 <3.0.0',
    ),
  ],

  priority: 100,
  enabled: true,

  description:
    'Effect adapter for Redux Saga 2.x.',

  capabilities: {
    effects: true,
    async: true,
    cancellation: true,
    watchers: true,
    workers: true,
    middleware: true,
  },
};

export const reduxSagaVersionAdapterMetadata:
  AdapterMetadata[] = [
    reduxSagaV1AdapterMetadata,
    reduxSagaV2AdapterMetadata,
  ];