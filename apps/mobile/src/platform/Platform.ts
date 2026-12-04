import { EngineRegister } from './engineRegister/EngineRegister';

import { ApiEngine } from './phase_1_Core_Foundation/api/ApiEngine';
import { StorageEngine } from './phase_1_Core_Foundation/storage/StorageEngine';
import { ResponsiveEngine } from './phase_1_Core_Foundation/responsive/ResponsiveEngine';
import { DesignTokenEngine } from './phase_1_Core_Foundation/designToken/DesignTokenEngine';
import { EventEngine } from './phase_1_Core_Foundation/events/EventEngine';
import { DependencyContainer } from './phase_1_Core_Foundation/dependency/DependencyContainer';
import { DefaultConfigurationEngine } from './phase_1_Core_Foundation/configuration/engine/DefaultConfigurationEngine';
import { ConfigurationDependencyKey } from './phase_1_Core_Foundation/configuration/di/ConfigurationDependencyKey';

// Modal Engine
import { ModalDependencyKeys } from './phase_2_Core_Platform_Services/ModalEngine/di/ModalDependencyKeys';

import { registerModalDependencies } from './phase_2_Core_Platform_Services/ModalEngine/di/registerModalDependencies';

import { ModalEventEmitterAdapter } from './phase_2_Core_Platform_Services/ModalEngine/adapters/ModalEventEmitterAdapter';

export class Platform {
    [x: string]: any;
  readonly engineRegister: EngineRegister;
  readonly dependencyContainer: DependencyContainer;

   private initializationPromise: Promise<void> | null = null;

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

        // ----------------------------------------
    // 4. Resolve Modal Engine
    // ----------------------------------------
   

    // this.engineRegister.register(
    //   new EventEngine(),
    // );


     // 1. Create one EventEngine instance
  const eventEngine = new EventEngine();
  // 4. Register EventEngine
  this.engineRegister.register(eventEngine);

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

  // // 5. Resolve ModalEngine
  // const modalEngine = this.dependencyContainer.resolve(
  //   ModalDependencyKeys.ModalEngine,
  // );

  // // 6. Register ModalEngine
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

     if (!this.initializationPromise) {

      console.log(
        '[Platform] Starting initialization',
      );

      this.initializationPromise =
        this.engineRegister.initialize();

    }

    // await this.engineRegister.initialize();
     await this.initializationPromise;
  }

  async dispose(): Promise<void> {
  
        console.log(
      '[Platform] Disposing platform',
    );

    await this.engineRegister.dispose();

    this.dependencyContainer.clear();
  }
}

export const platform = new Platform();