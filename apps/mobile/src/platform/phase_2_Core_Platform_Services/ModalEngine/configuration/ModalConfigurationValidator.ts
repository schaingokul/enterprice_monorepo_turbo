
import type { ModalConfiguration } from './ModalConfiguration';

type UnknownRecord = Record<string, unknown>;

export class ModalConfigurationValidator {
  /**
   * Validates the complete ModalEngine configuration.
   */
  static validate(
    configuration: unknown,
  ): asserts configuration is ModalConfiguration {
    if (!this.isRecord(configuration)) {
      throw new Error(
        '[ModalConfigurationValidator] Configuration must be an object.',
      );
    }

    if (configuration.version !== 1) {
      throw new Error(
        '[ModalConfigurationValidator] Unsupported configuration version.',
      );
    }

    this.validateDefaults(configuration.defaults);
    this.validateStack(configuration.stack);
  }

  /**
   * Validates default modal options.
   */
  private static validateDefaults(
    defaults: unknown,
  ): void {
    if (!this.isRecord(defaults)) {
      throw new Error(
        '[ModalConfigurationValidator] Defaults must be an object.',
      );
    }

    const dismiss = defaults.dismiss;

    if (dismiss !== undefined) {
      if (!this.isRecord(dismiss)) {
        throw new Error(
          '[ModalConfigurationValidator] Dismiss configuration must be an object.',
        );
      }

      this.validateBooleanProperties(dismiss, [
        'dismissible',
        'closeOnBackdropPress',
        'closeOnBackButtonPress',
        'closeOnCloseAction',
      ]);
    }

    const animation = defaults.animation;

    if (animation !== undefined) {
      if (!this.isRecord(animation)) {
        throw new Error(
          '[ModalConfigurationValidator] Animation configuration must be an object.',
        );
      }

      this.validateBooleanProperties(animation, ['enabled']);

      if (
        animation.type !== undefined &&
        !['fade', 'slide', 'scale', 'none'].includes(
          String(animation.type),
        )
      ) {
        throw new Error(
          '[ModalConfigurationValidator] Unsupported animation type.',
        );
      }

      if (
        animation.duration !== undefined &&
        (
          typeof animation.duration !== 'number' ||
          !Number.isFinite(animation.duration) ||
          animation.duration < 0
        )
      ) {
        throw new Error(
          '[ModalConfigurationValidator] Animation duration must be a non-negative finite number.',
        );
      }
    }

    const interaction = defaults.interaction;

    if (interaction !== undefined) {
      if (!this.isRecord(interaction)) {
        throw new Error(
          '[ModalConfigurationValidator] Interaction configuration must be an object.',
        );
      }

      this.validateBooleanProperties(interaction, [
        'blockBackgroundInteraction',
        'restoreFocusOnClose',
      ]);
    }

    if (defaults.stack !== undefined) {
      throw new Error(
        '[ModalConfigurationValidator] Stack settings must be configured at the global configuration level.',
      );
    }
  }

  /**
   * Validates global stack configuration.
   */
  private static validateStack(
    stack: unknown,
  ): void {
    if (!this.isRecord(stack)) {
      throw new Error(
        '[ModalConfigurationValidator] Stack configuration must be an object.',
      );
    }

    if (
      typeof stack.maxDepth !== 'number' ||
      !Number.isInteger(stack.maxDepth) ||
      stack.maxDepth < 1
    ) {
      throw new Error(
        '[ModalConfigurationValidator] maxDepth must be a positive integer.',
      );
    }

    this.validateBooleanProperties(stack, [
      'allowNestedModals',
      'replaceActiveModal',
    ]);
  }

  /**
   * Validates selected properties as booleans.
   */
  private static validateBooleanProperties(
    object: UnknownRecord,
    properties: readonly string[],
  ): void {
    for (const property of properties) {
      const value = object[property];

      if (value !== undefined && typeof value !== 'boolean') {
        throw new Error(
          `[ModalConfigurationValidator] "${property}" must be a boolean.`,
        );
      }
    }
  }

  /**
   * Checks whether a value is a non-null object.
   */
  private static isRecord(
    value: unknown,
  ): value is UnknownRecord {
    return (
      typeof value === 'object' &&
      value !== null &&
      !Array.isArray(value)
    );
  }
}


// Property	Validation
// version	Must equal 1
// defaults	Must be an object
// Dismiss options	Boolean values
// Animation enabled	Boolean
// Animation type	fade, slide, scale, none
// Animation duration	Non-negative finite number
// Interaction options	Boolean values
// maxDepth	Positive integer
// Stack options	Boolean values