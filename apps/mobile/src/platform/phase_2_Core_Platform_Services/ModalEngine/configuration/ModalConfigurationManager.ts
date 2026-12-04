
import type { ModalConfiguration } from './ModalConfiguration';
import { DEFAULT_MODAL_CONFIGURATION } from './ModalConfigurationDefaults';
import { ModalConfigurationValidator } from './ModalConfigurationValidator';

export class ModalConfigurationManager {
  private configuration: ModalConfiguration;

  constructor(
    initialConfiguration: ModalConfiguration = DEFAULT_MODAL_CONFIGURATION,
  ) {
    ModalConfigurationValidator.validate(initialConfiguration);

    this.configuration = this.createSnapshot(initialConfiguration);
  }

  /**
   * Returns the current immutable configuration snapshot.
   */
  getConfiguration(): ModalConfiguration {
    return this.configuration;
  }

  /**
   * Validates and atomically replaces the current configuration.
   */
  update(configuration: ModalConfiguration): void {
    ModalConfigurationValidator.validate(configuration);

    const snapshot = this.createSnapshot(configuration);

    this.configuration = snapshot;
  }

  /**
   * Restores the default modal configuration.
   */
  reset(): void {
    this.configuration = this.createSnapshot(
      DEFAULT_MODAL_CONFIGURATION,
    );
  }

  /**
   * Creates a copied and frozen configuration snapshot.
   */
  private createSnapshot(
    configuration: ModalConfiguration,
  ): ModalConfiguration {
    const defaults = configuration.defaults;

    return Object.freeze({
      version: configuration.version,

      defaults: Object.freeze({
        dismiss: defaults.dismiss
          ? Object.freeze({ ...defaults.dismiss })
          : undefined,

        animation: defaults.animation
          ? Object.freeze({ ...defaults.animation })
          : undefined,

        interaction: defaults.interaction
          ? Object.freeze({ ...defaults.interaction })
          : undefined,
      }),

      stack: Object.freeze({
        ...configuration.stack,
      }),
    });
  }
}



// Usage example

// import {
//   ModalConfigurationManager,
//   DEFAULT_MODAL_CONFIGURATION,
// } from './configuration';

// const configurationManager = new ModalConfigurationManager();

// // Read configuration
// const configuration = configurationManager.getConfiguration();

// // Replace configuration
// configurationManager.update({
//   ...DEFAULT_MODAL_CONFIGURATION,
//   stack: {
//     maxDepth: 3,
//     allowNestedModals: true,
//     replaceActiveModal: false,
//   },
// });

// // Restore defaults
// configurationManager.reset();