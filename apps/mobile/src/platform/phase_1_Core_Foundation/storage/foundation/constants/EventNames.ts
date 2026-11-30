
/**
 * Storage SDK event names.
 *
 * Used for:
 * - Lifecycle events
 * - Storage operations
 * - Provider events
 * - Plugin events
 * - Serialization events
 * - Encryption events
 * - Synchronization events
 * - Error tracking
 */
export const EVENT_NAMES = {
  /**
   * Storage lifecycle events
   */
  INITIALIZED: 'storage.initialized',
  DESTROYED: 'storage.destroyed',
  STARTED: 'storage.started',
  STOPPED: 'storage.stopped',

  /**
   * Storage operation events
   */
  SET: 'storage.set',
  GET: 'storage.get',
  UPDATE: 'storage.update',
  REMOVE: 'storage.remove',
  CLEAR: 'storage.clear',
  HAS: 'storage.has',
  KEYS: 'storage.keys',

  /**
   * Provider events
   */
  PROVIDER_INITIALIZED: 'provider.initialized',
  PROVIDER_FAILED: 'provider.failed',
  PROVIDER_CHANGED: 'provider.changed',

  /**
   * Plugin events
   */
  PLUGIN_INITIALIZED: 'plugin.initialized',
  PLUGIN_FAILED: 'plugin.failed',

  /**
   * Serialization events
   */
  SERIALIZED: 'storage.serialized',
  DESERIALIZED: 'storage.deserialized',

  /**
   * Encryption events
   */
  ENCRYPTED: 'storage.encrypted',
  DECRYPTED: 'storage.decrypted',

  /**
   * Synchronization events
   */
  SYNC_STARTED: 'sync.started',
  SYNC_COMPLETED: 'sync.completed',
  SYNC_FAILED: 'sync.failed',

  /**
   * Error events
   */
  ERROR: 'storage.error',
} as const;

/**
 * Canonical event name type.
 */
export type EventName =
  (typeof EVENT_NAMES)[keyof typeof EVENT_NAMES];
