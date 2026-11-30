import { EncryptionStrategy } from './AESEncryption';

export class EncryptionManager {
  private strategy: EncryptionStrategy;

  constructor(strategy: EncryptionStrategy) {
    this.strategy = strategy;
  }

  encrypt(data: any): string {
    const json = JSON.stringify(data);

    return this.strategy.encrypt(json);
  }

  decrypt<T>(encrypted: string): T {
    const json = this.strategy.decrypt(encrypted);

    return JSON.parse(json) as T;
  }

  setStrategy(strategy: EncryptionStrategy): void {
    this.strategy = strategy;
  }
}
