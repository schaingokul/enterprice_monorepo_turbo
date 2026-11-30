
export interface TTLConfig {
  enabled: boolean;

  /**
   * Default TTL in milliseconds.
   * Zero means no expiration.
   */
  defaultTTL: number;

  /**
   * Automatically schedule expiry callbacks.
   */
  autoCleanup: boolean;

  /**
   * Interval for periodic expiration checks.
   * Zero disables periodic cleanup.
   */
  cleanupInterval: number;

  /**
   * Persist expiration timestamps so they can
   * be restored after application restarts.
   */
  persistExpiration: boolean;
}

export const defaultTTLConfig: TTLConfig = {
  enabled: true,

  defaultTTL: 60 * 60 * 1000,

  autoCleanup: true,

  cleanupInterval: 60 * 1000,

  persistExpiration: true,
};

export type TTLConfigOverrides = Partial<TTLConfig>;

export function createTTLConfig(
  config?: TTLConfigOverrides,
): TTLConfig {
  const result: TTLConfig = {
    ...defaultTTLConfig,
    ...config,
  };

  validateTTLConfig(result);

  return result;
}

function validateTTLConfig(config: TTLConfig): void {
  if (
    !Number.isFinite(config.defaultTTL) ||
    config.defaultTTL < 0
  ) {
    throw new Error(
      'TTL defaultTTL must be finite and non-negative.',
    );
  }

  if (
    !Number.isFinite(config.cleanupInterval) ||
    config.cleanupInterval < 0
  ) {
    throw new Error(
      'TTL cleanupInterval must be finite and non-negative.',
    );
  }

  if (
    config.autoCleanup &&
    config.cleanupInterval === 0
  ) {
    throw new Error(
      'TTL cleanupInterval must be greater than zero when autoCleanup is enabled.',
    );
  }
}
