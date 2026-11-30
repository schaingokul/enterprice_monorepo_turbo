import {
  StateConfig,
} from '../config/StateConfig';

import {
  StateProviderConfig,
} from '../config/StateProviderConfig';

import {
  StateEffectConfig,
} from '../config/StateEffectConfig';

import {
  StateCompatibilityConfig,
} from '../config/StateCompatibilityConfig';


export class StateConfigBuilder {

  private providers: StateProviderConfig[] = [];

  private effects: StateEffectConfig[] = [];

  private compatibility:
    StateCompatibilityConfig | undefined;

  private autoResolve:
    boolean | undefined;

  private strict:
    boolean | undefined;


  addProvider(
    provider: StateProviderConfig,
  ): this {

    if (!provider) {
      throw new Error(
        '[StateConfigBuilder] Provider configuration is required.',
      );
    }

    if (
      !provider.name ||
      typeof provider.name !== 'string'
    ) {
      throw new Error(
        '[StateConfigBuilder] Provider name must be a non-empty string.',
      );
    }

    const alreadyExists =
      this.providers.some(
        existing =>
          existing.name === provider.name,
      );

    if (alreadyExists) {
      throw new Error(
        `[StateConfigBuilder] Provider "${provider.name}" is already configured.`,
      );
    }

    this.providers.push(
      provider,
    );

    return this;
  }


  addEffect(
    effect: StateEffectConfig,
  ): this {

    if (!effect) {
      throw new Error(
        '[StateConfigBuilder] Effect configuration is required.',
      );
    }

    if (
      !effect.name ||
      typeof effect.name !== 'string'
    ) {
      throw new Error(
        '[StateConfigBuilder] Effect name must be a non-empty string.',
      );
    }

    const alreadyExists =
      this.effects.some(
        existing =>
          existing.name === effect.name,
      );

    if (alreadyExists) {
      throw new Error(
        `[StateConfigBuilder] Effect "${effect.name}" is already configured.`,
      );
    }

    this.effects.push(
      effect,
    );

    return this;
  }


  setCompatibility(
    compatibility: StateCompatibilityConfig,
  ): this {

    if (!compatibility) {
      throw new Error(
        '[StateConfigBuilder] Compatibility configuration is required.',
      );
    }

    this.compatibility =
      compatibility;

    return this;
  }


  setAutoResolve(
    autoResolve: boolean,
  ): this {

    if (
      typeof autoResolve !== 'boolean'
    ) {
      throw new Error(
        '[StateConfigBuilder] autoResolve must be a boolean.',
      );
    }

    this.autoResolve =
      autoResolve;

    return this;
  }


  setStrict(
    strict: boolean,
  ): this {

    if (
      typeof strict !== 'boolean'
    ) {
      throw new Error(
        '[StateConfigBuilder] strict must be a boolean.',
      );
    }

    this.strict =
      strict;

    return this;
  }


  build(): StateConfig {

    this.validate();

    return {
      providers: [
        ...this.providers,
      ],

      ...(this.effects.length > 0
        ? {
            effects: [
              ...this.effects,
            ],
          }
        : {}),

      ...(this.compatibility
        ? {
            compatibility:
              this.compatibility,
          }
        : {}),

      ...(this.autoResolve !== undefined
        ? {
            autoResolve:
              this.autoResolve,
          }
        : {}),

      ...(this.strict !== undefined
        ? {
            strict:
              this.strict,
          }
        : {}),
    };
  }


  private validate(): void {

    if (
      this.providers.length === 0
    ) {
      throw new Error(
        '[StateConfigBuilder] At least one state provider is required.',
      );
    }
  }
}