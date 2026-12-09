import type { DependencyContainer } from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';
import type { EngineRegister } from '../../platform/engineRegister/EngineRegister';

import { ApiEngine } from '../../platform/phase_1_Core_Foundation/api/ApiEngine';
import { ApiRuntime } from '../../platform/phase_1_Core_Foundation/api/runtime/ApiRuntime';

import {
  apiConfiguration,
  apiNetworkConfiguration,
} from '../api/api.config';

export function ApiConfigure(
  container: DependencyContainer,
  engineRegister: EngineRegister,
): void {

  console.log('[ApiConfigure] START');

  // Resolve the engine already registered by Platform.

  const apiEngine = engineRegister.get<ApiEngine>('api');

  // Create Runtime using the existing engine.

  const apiRuntime = new ApiRuntime(
    container,
    apiEngine,
  );

  // Configure API dependencies.

  apiRuntime.initialize({
    configuration: apiConfiguration,
    network: apiNetworkConfiguration,
  });

  console.log('[ApiConfigure] COMPLETE');
}