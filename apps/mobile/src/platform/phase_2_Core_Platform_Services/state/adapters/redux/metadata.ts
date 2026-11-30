/**
 * Redux Adapter Metadata
 *
 * Describes Redux adapter compatibility information.
 *
 * The actual version-specific implementations are located in:
 *
 * - ./versions/ReduxV4Adapter
 * - ./versions/ReduxV5Adapter
 */

import {
  AdapterMetadata,
} from '../../version/AdapterMetadata';

import {
  parseVersionRange,
} from '../../version/VersionRange';

/**
 * Base metadata for Redux state adapters.
 */
export const reduxAdapterMetadata: AdapterMetadata = {
  id: 'redux',
  name: 'Redux State Adapter',
  type: 'state',
  provider: 'redux',
  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange('>=4.0.0 <6.0.0'),
  ],

  priority: 100,
  enabled: true,

  description:
    'State adapter for Redux-based state management.',

  capabilities: {
    state: true,
    dispatch: true,
    subscribe: true,
    middleware: true,
    reducers: true,
  },
};