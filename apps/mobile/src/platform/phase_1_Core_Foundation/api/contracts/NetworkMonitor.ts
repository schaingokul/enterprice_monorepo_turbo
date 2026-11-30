export interface NetworkMonitor {
  isConnected(): boolean;

  waitUntilConnected(): Promise<void>;
}