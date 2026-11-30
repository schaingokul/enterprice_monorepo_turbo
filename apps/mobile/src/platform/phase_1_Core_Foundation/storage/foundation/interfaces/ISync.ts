export interface ISync {
  /**
   * Initialize the synchronization service.
   */
  initialize(): Promise<void>;

  /**
   * Push local changes to the remote source.
   */
  push(): Promise<void>;

  /**
   * Pull remote changes into local storage.
   */
  pull(): Promise<void>;

  /**
   * Synchronize local and remote data.
   */
  sync(): Promise<void>;

  /**
   * Check whether synchronization is currently in progress.
   */
  isSyncing(): boolean;

  /**
   * Cancel the current synchronization operation.
   */
  cancel(): Promise<void>;

  /**
   * Cancel ongoing work and release synchronization resources.
   */
  destroy(): Promise<void>;
}