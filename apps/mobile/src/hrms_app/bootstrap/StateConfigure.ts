
import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  StateConfigBuilder,
} from '../../platform/phase_2_Core_Platform_Services/state/builder/StateConfigBuilder';

import {
  registerStateDependencies,
} from '../../platform/phase_2_Core_Platform_Services/state/di/registerStateDependencies';

import {
  ReduxStateAdapter,
} from '../../platform/phase_2_Core_Platform_Services/state/adapters/redux/ReduxStateAdapter';

import {
  ReduxV5Adapter,
} from '../../platform/phase_2_Core_Platform_Services/state/adapters/redux/versions/ReduxV5Adapter';

import type {
  AdapterMetadata,
} from '../../platform/phase_2_Core_Platform_Services/state/version/AdapterMetadata';
import { EngineRegister } from '../../platform/engineRegister/EngineRegister';


// ======================================================
// 1. STATE CONFIGURATION
// ======================================================

const stateConfigMeta =
  new StateConfigBuilder()
    .addProvider({
      name: 'redux',
      version: '5.0.0',
      enabled: true,
    })
    .build();


// ======================================================
// 2. REDUX ADAPTER CONFIGURATION
// ======================================================

const reduxStateAdapter =
  new ReduxStateAdapter();

const reduxV5Adapter =
  new ReduxV5Adapter();

// Attach Redux v5 version implementation.
reduxStateAdapter.setVersionAdapter(
  reduxV5Adapter,
);


// ======================================================
// 3. REDUX ADAPTER METADATA
// ======================================================

const reduxMetadata: AdapterMetadata = {
  id: reduxStateAdapter.name,
  name: reduxStateAdapter.name,
  type: 'state',
  provider: 'redux',
  adapterVersion: '1.0.0',
  supportedVersions: [
    {
      // Keep the range format expected by your
      // existing VersionRange implementation.
      min: '5.0.0',
      max: '5.999.999',
    } as any,
  ],
  priority: 100,
  enabled: true,
  description: 'Redux state management adapter',
};


// ======================================================
// 4. STATE DEPENDENCY CONFIGURATION
// ======================================================

export function StateConfigure(
  container: DependencyContainer,
  engineRegister: EngineRegister,
): void {

  registerStateDependencies(
    container,
    engineRegister,
    stateConfigMeta,
    {
      stateAdapters: [
        {
          adapter: reduxStateAdapter,
          metadata: reduxMetadata,
        },
      ],

      effectAdapters: [],
    },
  );
}
