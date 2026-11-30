import type { Platform } from './Platform';
import type { ProviderType } from './ProviderType';

/**
 * Configuration for a storage provider instance.
 */
export interface ProviderOptions<
  T extends Record<string, unknown> = Record<string, unknown>,
> {
  /**
   * Unique provider instance name.
   */
  readonly name: string;

  /**
   * Provider implementation type.
   */
  readonly type: ProviderType;

  /**
   * Runtime platform supported by the provider.
   */
  readonly platform: Platform;

  /**
   * Whether this provider is enabled.
   */
  readonly enabled?: boolean;

  /**
   * Provider-specific configuration.
   */
  readonly config?: T;
}