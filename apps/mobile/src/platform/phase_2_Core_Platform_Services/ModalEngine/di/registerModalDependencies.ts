
import { DependencyContainer } from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

// Core
import { ModalEngine } from '../core/ModalEngine';
import { ModalManager } from '../core/ModalManager';
import { ModalRegistry } from '../core/ModalRegistry';
import { ModalRenderer } from '../core/ModalRenderer';
import { ModalLifecycle } from '../core/ModalLifecycle';
import { ModalResultHandler } from '../core/ModalResultHandler';
import type { DependencyKey } from '../../../phase_1_Core_Foundation/dependency/DependencyKey';
// Contracts
import type { IModalEventEmitter } from '../contracts/IModalEventEmitter';

// Configuration
import { ModalConfigurationManager } from '../configuration/ModalConfigurationManager';

// React Native provider
import { ReactNativeModalHost } from '../providers/ReactNativeModalHost';
import { ReactNativeModalProvider } from '../providers/ReactNativeModalProvider';

// Component registry
import { ModalComponentRegistry } from '../registry/ModalComponentRegistry';

// Dependency keys
import { ModalDependencyKeys } from './ModalDependencyKeys';
import { EngineRegister } from '../../../engineRegister/EngineRegister';

export interface RegisterModalDependenciesOptions {
  readonly eventEmitter: IModalEventEmitter;
}

export function registerModalDependencies(
  container: DependencyContainer,
  engineRegister: EngineRegister,
  options: RegisterModalDependenciesOptions,
): void {

  // ----------------------------------------
  // 1. Validate registration options
  // ----------------------------------------

  if (!container) {
    throw new Error(
      '[registerModalDependencies] DependencyContainer is required.',
    );
  }

  if (!options?.eventEmitter) {
    throw new Error(
      '[registerModalDependencies] ModalEventEmitter is required.',
    );
  }

  // ----------------------------------------
  // 2. Prevent duplicate registrations
  // ----------------------------------------

    const dependencyKeys = Object.values(
    ModalDependencyKeys,
    ) as readonly symbol[];

    const alreadyRegistered = dependencyKeys.filter(
    key => container.has(
        key as DependencyKey<unknown>,
    ),
    );

  if (alreadyRegistered.length > 0) {
    throw new Error(
      '[registerModalDependencies] Some ModalEngine dependencies are already registered.',
    );
  }

  // ----------------------------------------
  // 3. Configuration
  // ----------------------------------------

  const configurationManager =
    new ModalConfigurationManager();

  // ----------------------------------------
  // 4. Event Emitter
  // ----------------------------------------

  const eventEmitter = options.eventEmitter;

  // ----------------------------------------
  // 5. Modal Stack Manager
  // ----------------------------------------

  const stackManager =
    new ModalManager();

  // ----------------------------------------
  // 6. Modal Result Handler
  // ----------------------------------------

  const resultHandler =
    new ModalResultHandler();

  // ----------------------------------------
  // 7. Core Modal Registry
  // ----------------------------------------

  const modalRegistry =
    new ModalRegistry();

  // ----------------------------------------
  // 8. React Native Component Registry
  // ----------------------------------------

  const componentRegistry =
    new ModalComponentRegistry();

  // ----------------------------------------
  // 9. React Native Host
  // ----------------------------------------

  const modalHost =
    new ReactNativeModalHost();

  // ----------------------------------------
  // 10. React Native Provider
  // ----------------------------------------

  const modalProvider =
    new ReactNativeModalProvider(
      modalHost,
    );

  // ----------------------------------------
  // 11. Modal Renderer
  // ----------------------------------------

  const renderer =
    new ModalRenderer(
      modalProvider,
    );

  // ----------------------------------------
  // 12. Modal Lifecycle
  // ----------------------------------------

  const lifecycle =
    new ModalLifecycle(
      stackManager,
      eventEmitter,
    );

  // ----------------------------------------
  // 13. Modal Engine
  // ----------------------------------------

  const modalEngine = new ModalEngine({
    renderer,
    registry: modalRegistry,
    stackManager,
    resultHandler,
    lifecycle,
  });

  // ----------------------------------------
  // 14. Register Dependencies
  // ----------------------------------------

  container.register(
    ModalDependencyKeys.ModalConfigurationManager,
    configurationManager,
  );

  container.register(
    ModalDependencyKeys.ModalEventEmitter,
    eventEmitter,
  );

  container.register(
    ModalDependencyKeys.ModalStackManager,
    stackManager,
  );

  container.register(
    ModalDependencyKeys.ModalResultHandler,
    resultHandler,
  );

  container.register(
    ModalDependencyKeys.ModalRegistry,
    modalRegistry,
  );

  container.register(
    ModalDependencyKeys.ModalComponentRegistry,
    componentRegistry,
  );

  container.register(
    ModalDependencyKeys.ModalHost,
    modalHost,
  );

  container.register(
    ModalDependencyKeys.ModalProvider,
    modalProvider,
  );

  container.register(
    ModalDependencyKeys.ModalRenderer,
    renderer,
  );

  container.register(
    ModalDependencyKeys.ModalLifecycle,
    lifecycle,
  );

  container.register(
    ModalDependencyKeys.ModalEngine,
    modalEngine,
  );


  engineRegister.register(
    modalEngine,
  );

  // ----------------------------------------
// 14. Connect Host Events
// ----------------------------------------

modalHost.setEvents({
  onDismissRequest: modalId => {
    void modalEngine
      .dismiss(modalId, 'back-button')
      .catch(error => {
        console.error(
          '[ModalEngine] Back-button dismissal failed:',
          error,
        );
      });
  },
})
}
