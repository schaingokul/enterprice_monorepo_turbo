/**
 * React Context Adapter Metadata
 *
 * Provider-level metadata for React Context.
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

export const contextAdapterMetadata: AdapterMetadata = {
  id: 'context',
  name: 'React Context State Adapter',
  type: 'state',
  provider: 'react-context',

  adapterVersion: '1.0.0',

  supportedVersions: [
    parseVersionRange(
      '>=18.0.0 <20.0.0',
    ),
  ],

  priority: 80,
  enabled: true,

  description:
    'State adapter for React Context based state management.',

  capabilities: {
    state: true,
    dispatch: true,
    subscribe: true,
    providers: true,
    consumers: true,
  },
};