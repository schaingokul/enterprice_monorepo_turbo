import type {
  StorageNamespace,
  Environment,
  StorageScope,
} from '../foundation';

import {
  NamespaceBuilder,
  createStorageNamespace,
} from '../foundation';

import type { StorageContextPolicy } from '../foundation/types/StorageContextPolicy';


export interface StorageContextOptions {
  readonly environment: Environment;
  readonly application: string;

  readonly tenant?: string;
  readonly user?: string;
  readonly session?: string;

  readonly namespace?: StorageNamespace;

  readonly module?: string;
  readonly feature?: string;
  readonly version?: string;

  readonly scope?: StorageScope;

   readonly policy?: StorageContextPolicy;
}

export class StorageContext {
  private readonly options: Readonly<StorageContextOptions>;

  private readonly namespace: StorageNamespace;

  constructor(options: StorageContextOptions) {
    this.validate(options);

        const normalizedOptions: StorageContextOptions = {
      ...options,
      application: options.application.trim(),
      tenant: options.tenant?.trim(),
      user: options.user?.trim(),
      session: options.session?.trim(),
      module: options.module?.trim(),
      feature: options.feature?.trim(),
      version: options.version?.trim(),
    };

    this.options = Object.freeze({ ...normalizedOptions });
    this.namespace = normalizedOptions.namespace
  ? createStorageNamespace(normalizedOptions.namespace)
  : NamespaceBuilder.build({
      environment: normalizedOptions.environment,
      application: normalizedOptions.application,
      tenant: normalizedOptions.tenant,
      module: normalizedOptions.module,
      feature: normalizedOptions.feature,
      version: normalizedOptions.version,
      scope: normalizedOptions.scope,
    });

        Object.freeze(this);
  }

  private validate(options: StorageContextOptions): void {
    if (!options.environment) {
      throw new Error('StorageContext: environment is required.');
    }

    if (!options.application?.trim()) {
      throw new Error('StorageContext: application is required.');
    }

    if (options.tenant !== undefined && !options.tenant.trim()) {
      throw new Error('StorageContext: tenant cannot be empty.');
    }

    if (options.user !== undefined && !options.user.trim()) {
      throw new Error('StorageContext: user cannot be empty.');
    }

    if (options.session !== undefined && !options.session.trim()) {
      throw new Error('StorageContext: session cannot be empty.');
    }

    if (options.policy) {
      this.validatePolicy(options.policy);
    }

  }

  private validatePolicy(policy: StorageContextPolicy): void {
    if (!policy.provider?.primary?.trim()) {
      throw new Error(
        'StorageContext: a primary provider ID is required.',
      );
    }

    const fallbackIds = policy.provider.fallback ?? [];

    if (fallbackIds.includes(policy.provider.primary)) {
      throw new Error(
        'StorageContext: primary provider cannot also be a fallback.',
      );
    }

    const pluginNames = new Set<string>();

    for (const plugin of policy.plugins ?? []) {
      if (!plugin.name.trim()) {
        throw new Error(
          'StorageContext: plugin name cannot be empty.',
        );
      }

      if (pluginNames.has(plugin.name)) {
        throw new Error(
          `StorageContext: duplicate plugin policy "${plugin.name}".`,
        );
      }

      pluginNames.add(plugin.name);
    }
  }

   getEnvironment(): Environment {
    return this.options.environment;
  }

   getApplication(): string {
    return this.options.application;
   }

  getTenant(): string | undefined {
    return this.options.tenant;
  }

  getUser(): string | undefined {
    return this.options.user;
  }

  getSession(): string | undefined {
    return this.options.session;
  }

  getModule(): string | undefined {
    return this.options.module;
  }

  getFeature(): string | undefined {
    return this.options.feature;
  }

  getVersion(): string | undefined {
    return this.options.version;
  }

  getScope(): StorageScope {
    return this.options.scope ?? 'application';
  }

  getNamespace(): StorageNamespace {
    return this.namespace;
  }

  getPolicy(): StorageContextPolicy | undefined {
    return this.options.policy;
  }

  getOptions(): Readonly<StorageContextOptions> {
    return { ...this.options };
  }

  withTenant(tenant: string): StorageContext {
    return this.clone({
      tenant,
      scope: 'tenant' as StorageScope,
    });
  }

  withUser(user: string): StorageContext {
    return this.clone({
      user,
      scope: 'user' as StorageScope,
    });
  }

  withSession(session: string): StorageContext {
    return this.clone({
      session,
      scope: 'session' as StorageScope,
    });
  }

  withPolicy(policy: StorageContextPolicy): StorageContext {
    return this.clone({ policy });
  }

  private clone(
    changes: Partial<StorageContextOptions>,
  ): StorageContext {
    return new StorageContext({
      ...this.options,
      ...changes,
      // Rebuild namespace whenever identity changes.
      namespace: changes.namespace,
    });
  }

}
