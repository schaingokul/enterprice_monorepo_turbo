import { EngineRegister } from './engineRegister/EngineRegister';

import { ApiEngine } from './phase_1_Core_Foundation/api/ApiEngine';
import { StorageEngine } from './phase_1_Core_Foundation/storage/StorageEngine';
import { ResponsiveEngine } from './phase_1_Core_Foundation/responsive/ResponsiveEngine';
import { DesignTokenEngine } from './phase_1_Core_Foundation/designToken/DesignTokenEngine';
import { EventEngine } from './phase_1_Core_Foundation/events/EventEngine';
import { DependencyContainer } from './phase_1_Core_Foundation/dependency/DependencyContainer';
import { DefaultConfigurationEngine } from './phase_1_Core_Foundation/configuration/engine/DefaultConfigurationEngine';
import { ConfigurationDependencyKey } from './phase_1_Core_Foundation/configuration/di/ConfigurationDependencyKey';
import { registerModalDependencies } from './phase_2_Core_Platform_Services/ModalEngine/di/registerModalDependencies';
import { ModalEventEmitterAdapter } from './phase_2_Core_Platform_Services/ModalEngine/adapters/ModalEventEmitterAdapter';

import {
  DefaultNotificationEngine,
} from './phase_2_Core_Platform_Services/notification/engine/DefaultNotificationEngine';

import {
  NotificationDependencyKey,
} from './phase_2_Core_Platform_Services/notification/di/NotificationDependencyKey';

export class Platform {
    // [x: string]: any;
  readonly engineRegister: EngineRegister;
  readonly dependencyContainer: DependencyContainer;

  private initializationPromise: Promise<void> | null = null;
  private disposalPromise: Promise<void> | null = null;
  private disposed = false;

    constructor() {
      this.engineRegister =
        new EngineRegister();

      this.dependencyContainer =
        new DependencyContainer();


      this.registerEngines();
    }
    
    
  private registerEngines(): void {
    this.engineRegister.register(
      new ApiEngine(),
    );

    this.engineRegister.register(
      new StorageEngine(),
    );

    this.engineRegister.register(
      new ResponsiveEngine(),
    );
    
    this.engineRegister.register(
      new DesignTokenEngine(),
    );

     // 1. Create one EventEngine instance
  const eventEngine = new EventEngine();
  // 4. Register EventEngine
  this.engineRegister.register(eventEngine);

      // ----------------------------------------
    // Notification Engine
    // ----------------------------------------

    // 1. Create NotificationEngine instance
    const notificationEngine =
      new DefaultNotificationEngine();

    // 2. Register NotificationEngine with EngineRegister
    this.engineRegister.register(
      notificationEngine,
    );

    // 3. Register the SAME engine instance in DependencyContainer
    this.dependencyContainer.register(
      NotificationDependencyKey.NotificationEngine,
      notificationEngine,
    );

    // 2. Get its EventBus and create the adapter
  const modalEventEmitter = new ModalEventEmitterAdapter(
    eventEngine.getEventBus(),
  );

   // 3. Register ModalEngine dependencies
  registerModalDependencies(
    this.dependencyContainer,
    this.engineRegister,
    {
      eventEmitter: modalEventEmitter,
    },
  );

  // 5. Resolve ModalEngine
  // const modalEngine = this.dependencyContainer.resolve(
  //   ModalDependencyKeys.ModalEngine,
  // );

  // 6. Register ModalEngine
  // this.engineRegister.register(modalEngine);

    const configurationEngine =
      new DefaultConfigurationEngine();

    this.engineRegister.register(
      configurationEngine,
    );

    this.dependencyContainer.register(
      ConfigurationDependencyKey.ConfigurationEngine,
      configurationEngine,
    );

  }

  async initialize(): Promise<void> {
    if (this.disposed) {
      throw new Error(
        '[Platform] Cannot initialize a disposed Platform instance.',
      );
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    console.log(
      '[Platform] Starting initialization',
    );

    this.initializationPromise =
      this.engineRegister.initialize();

    try {
      await this.initializationPromise;

      console.log(
        '[Platform] Initialization completed',
      );
    } catch (error) {
      this.initializationPromise = null;

      console.error(
        '[Platform] Initialization failed',
        error,
      );

      throw error;
    }
  }

  async dispose(): Promise<void> {
    if (this.disposalPromise) {
      return this.disposalPromise;
    }

    this.disposed = true;

    console.log('[Platform] Disposing platform');

    this.disposalPromise = (async () => {
      try {
        if (this.initializationPromise) {
          try {
            await this.initializationPromise;
          } catch (error) {
            console.error(
              '[Platform] Initialization failed before disposal',
              error,
            );
          }
        }

        await this.engineRegister.dispose();

      } catch (error) {
        console.error(
          '[Platform] Engine disposal failed',
          error,
        );

        throw error;

      } finally {
        this.dependencyContainer.clear();
        this.initializationPromise = null;

        console.log('[Platform] Disposal completed');
      }
    })();

    return this.disposalPromise;
  }
}

export const platform = new Platform();