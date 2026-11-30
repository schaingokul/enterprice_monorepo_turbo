
import type { ProviderType } from './ProviderType';

export interface ContextProviderPolicy {
  /**
   * Registered provider instance ID.
   * Example: hrms-secure-storage
   */
  readonly primary: string;

  /**
   * Optional provider instance IDs to try if the primary
   * provider is unavailable and the data is not security-bound.
   */
  readonly fallback?: readonly string[];

  /**
   * When true, an insecure provider must never be selected.
   */
  readonly requireSecure?: boolean;
}

export interface ContextPluginPolicy {
  /**
   * Registered plugin instance ID.
   * Example: hrms-encryption
   */
  readonly name: string;

  readonly enabled: boolean;

  /**
   * Lower values execute earlier.
   */
  readonly order?: number;
}

export interface StorageContextPolicy {
  readonly provider: ContextProviderPolicy;

  readonly plugins?: readonly ContextPluginPolicy[];
}

/**
 * Resolved provider information for a context.
 */
export interface ResolvedContextProvider {
  readonly providerId: string;
  readonly providerType?: ProviderType;
  readonly requireSecure: boolean;
}

/**
 * A validated, ordered list of plugin instance IDs.
 */
export interface ResolvedContextPlugins {
  readonly plugins: readonly ContextPluginPolicy[];
}
