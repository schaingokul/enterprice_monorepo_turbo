import { BasePlugin } from '../BasePlugin';

import { EncryptionManager } from './EncryptionManager';

import { AESEncryption } from './AESEncryption';

export interface EncryptionPluginOptions {
  readonly name?: string;
  readonly secretKey: string;
}

export class EncryptionPlugin extends BasePlugin {
  private readonly encryptionManager: EncryptionManager;

  constructor(options: EncryptionPluginOptions) {
    if (!options.secretKey || !options.secretKey.trim()) {
      throw new Error(
        'Encryption secret key is required.',
      );
    }

    super({
      name: options.name ?? 'encryption',
      version: '1.0.0',
    });

    this.encryptionManager = new EncryptionManager(
      new AESEncryption(options.secretKey),
    );
  }

  async initialize(): Promise<void> {
    console.log('Encryption Plugin Initialized');
  }

  async destroy(): Promise<void> {
    console.log('Encryption Plugin Destroyed');
  }

  getManager(): EncryptionManager {
    return this.encryptionManager;
  }
}
