import type { ProviderRuntimeDependencies } from
  '../foundation/interfaces/ProviderRuntimeDependencies';

export interface ProviderRuntimeDependencyResolver {
  resolve(
    providerName: string,
    providerType: string,
  ): ProviderRuntimeDependencies;
}