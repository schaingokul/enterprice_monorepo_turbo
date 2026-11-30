/**
 * Events emitted by the storage engine.
 */
export type EventType =
  // Lifecycle events
  | 'initialize'
  | 'destroy'

  // Storage operation events
  | 'set'
  | 'get'
  | 'update'
  | 'remove'
  | 'clear'

  // Error events
  | 'error';