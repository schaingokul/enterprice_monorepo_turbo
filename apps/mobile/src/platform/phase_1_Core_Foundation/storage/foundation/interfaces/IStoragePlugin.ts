import type { EventType } from '../types';

/**
 * Storage plugin contract.
 *
 * Responsibilities:
 * - Extend storage functionality.
 * - Observe storage operations.
 * - Participate in plugin lifecycle.
 */

export interface IStoragePlugin {
  /**
   * Unique plugin name.
   */
  readonly name: string;

  /**
   * Called when the plugin is initialized by PluginRegistry.
   */
  initialize(): Promise<void>;

  /**
   * Called before a storage operation.
   */
  beforeOperation(event: EventType, payload?: unknown): Promise<void>;

  /**
   * Called after a storage operation.
   */
  afterOperation(event: EventType, payload?: unknown): Promise<void>;

  /**
   * Called when the plugin is unregistered.
   */
  destroy(): Promise<void>;
}
