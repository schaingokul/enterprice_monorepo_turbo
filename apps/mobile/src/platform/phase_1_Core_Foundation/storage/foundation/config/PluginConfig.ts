
import type { PluginType } from '../types/PluginType';

/**
 * Plugin-specific configuration.
 */
export type PluginSpecificConfig = Readonly<
  Record<string, unknown>
>;

/**
 * Configuration for a storage plugin.
 */
export interface PluginConfig {
  /**
   * Plugin implementation type.
   *
   * Examples:
   * cache
   * ttl
   * encryption
   * sync
   */
  readonly type: PluginType;

  /**
   * Unique name of this plugin instance.
   *
   * Examples:
   * employee-cache
   * storage-encryption
   * background-sync
   */
  readonly name: string;

  /**
   * Enable or disable the plugin.
   */
  readonly enabled?: boolean;

  /**
   * Plugin execution priority.
   *
   * Lower number executes first.
   * Applies to the operation pipeline, not automatically
   * to every lifecycle operation.
   */
  readonly order?: number;

  /**
   * Plugin-specific configuration.
   */
  readonly config?: PluginSpecificConfig;

  /**
   * Initialize this plugin during SDK startup.
   *
   * Set false when lazy initialization is supported.
   */
  readonly initializeOnStartup?: boolean;
}
