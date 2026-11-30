export type StorageStatus =
  | 'idle'
  | 'created'
  | 'initializing'
  | 'ready'
  | 'running'
  | 'stopping'
  | 'stopped'
  | 'failed'
  | 'destroyed';