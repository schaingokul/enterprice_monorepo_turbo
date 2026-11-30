import { EngineRegister } from './engineRegister/EngineRegister';

import { ApiEngine } from './phase_1_Core_Foundation/api/ApiEngine';
import { StorageEngine } from './phase_1_Core_Foundation/storage/StorageEngine';
import { ResponsiveEngine } from './phase_1_Core_Foundation/responsive/ResponsiveEngine';
import { DesignTokenEngine } from './phase_1_Core_Foundation/designToken/DesignTokenEngine';
import { EventEngine } from './phase_1_Core_Foundation/events/EventEngine';
import { DependencyContainer } from './phase_1_Core_Foundation/dependency/DependencyContainer';
import { DefaultConfigurationEngine } from './phase_1_Core_Foundation/configuration/engine/DefaultConfigurationEngine';
import { ConfigurationDependencyKey } from './phase_1_Core_Foundation/configuration/di/ConfigurationDependencyKey';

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

    this.engineRegister.register(
      new EventEngine(),
    );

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

    await this.engineRegister.initialize();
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