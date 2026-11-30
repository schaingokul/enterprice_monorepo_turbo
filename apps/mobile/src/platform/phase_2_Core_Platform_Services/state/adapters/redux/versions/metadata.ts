/**
 * Redux Version Adapter Metadata
 *
 * Defines compatibility information for each supported
 * Redux version adapter.
 */

import {
  AdapterMetadata,
} from '../../../version/AdapterMetadata';

import {
  parseVersionRange,
} from '../../../version/VersionRange';

/**
 * Redux v4 adapter metadata.
 */
export const reduxV4AdapterMetadata: AdapterMetadata = {
  id: 'redux-v4',
  name: 'Redux v4 State Adapter',
  type: 'state',
  provider: 'redux',

  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange(
      '>=4.0.0 <5.0.0',
    ),
  ],

  priority: 90,
  enabled: true,

  description:
    'State adapter for Redux 4.x.',

  capabilities: {
    state: true,
    dispatch: true,
    subscribe: true,
    reducers: true,
    middleware: true,
  },
};

/**
 * Redux v5 adapter metadata.
 */
export const reduxV5AdapterMetadata: AdapterMetadata = {
  id: 'redux-v5',
  name: 'Redux v5 State Adapter',
  type: 'state',
  provider: 'redux',

  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange(
      '>=5.0.0 <6.0.0',
    ),
  ],

  priority: 100,
  enabled: true,

  description:
    'State adapter for Redux 5.x.',

  capabilities: {
    state: true,
    dispatch: true,
    subscribe: true,
    reducers: true,
    middleware: true,
  },
};

/**
 * All Redux version adapter metadata.
 */
export const reduxVersionAdapterMetadata:
  AdapterMetadata[] = [
    reduxV4AdapterMetadata,
    reduxV5AdapterMetadata,
  ];