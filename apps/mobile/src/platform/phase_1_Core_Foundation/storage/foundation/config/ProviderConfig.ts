
import type { ProviderType } from '../types/ProviderType';
import type { Platform } from '../types/Platform';

/**
 * Provider-specific configuration.
 */
export type ProviderSpecificConfig = Readonly<
  Record<string, unknown>
>;

/**
 * Configuration for a storage provider.
 */
export interface ProviderConfig {
  /**
   * Storage technology.
   * Examples: mmkv async-storage secure-storage sqlite
   */
  readonly type: ProviderType;

  /**
   * Unique name of this provider instance.
   * Examples: employee-storage attendance-storage secure-storage
   */
  readonly name: string;

  /**
   * Target platform.
   */
  readonly platform?: Platform;

  /**
   * Enable or disable this provider.
   */
  readonly enabled?: boolean;

 /**
   * Used when choosing among eligible providers.
   * Lower number means higher priority.
   */
  readonly priority?: number;

  /**
   * Provider-specific configuration.
   *
   * Must not contain raw encryption keys,
   * passwords or other secrets.
   */
  readonly config?: ProviderSpecificConfig;

  // /**
  //  * Mark this provider as the default provider.
  //  */
  // readonly isDefault?: boolean;
}
