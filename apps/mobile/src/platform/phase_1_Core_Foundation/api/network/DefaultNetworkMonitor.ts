import { NetworkMonitor } from '../contracts';

export class DefaultNetworkMonitor
  implements NetworkMonitor
{
  constructor(
    private readonly checkConnection: () => boolean,
    private readonly waitForConnection: () => Promise<void>,
  ) {}

  isConnected(): boolean {
    return this.checkConnection();
  }

  async waitUntilConnected(): Promise<void> {
    await this.waitForConnection();
  }
}