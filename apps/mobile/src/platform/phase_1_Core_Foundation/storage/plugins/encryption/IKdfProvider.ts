export interface IKdfProvider {
  deriveKey(
    password: string,
    salt: Uint8Array,
    config: KdfConfig
  ): Promise<Uint8Array>;
}

export interface KdfConfig {
  algorithm: 'pbkdf2' | 'argon2id';
  iterations?: number;
  memoryCost?: number;
  timeCost?: number;
  parallelism?: number;
  keyLength: number;
  digest?: string;
}