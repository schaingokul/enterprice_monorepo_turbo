// core/StorageContextBuilder.ts

import type { Environment } from '../foundation/types/Environment';
import type { StorageScope } from '../foundation/types/StorageScope';
import type { StorageContextPolicy } from '../foundation/types/StorageContextPolicy';

import {
  StorageContext,
  type StorageContextOptions,
} from './StorageContext';

interface EnvironmentResolverLike {
  getConfig(): {
    environment: Environment;
    application: string;
    tenant?: string;
  };
}

export class StorageContextBuilder {
  private environment?: Environment;
  private application?: string;
  private tenant?: string;
  private user?: string;
  private session?: string;
  private module?: string;
  private feature?: string;
  private version?: string;
  private scope?: StorageScope;
  private policy?: StorageContextPolicy;

  constructor(
    private readonly environmentResolver?: EnvironmentResolverLike,
  ) {}

  setEnvironment(environment: Environment): this {
    this.environment = environment;
    return this;
  }

  setApplication(application: string): this {
    this.application = application;
    return this;
  }

  setTenant(tenant: string): this {
    this.tenant = tenant;
    this.scope = 'tenant' as StorageScope;
    return this;
  }

  setUser(user: string): this {
    this.user = user;
    this.scope = 'user' as StorageScope;
    return this;
  }

  setSession(session: string): this {
    this.session = session;
    this.scope = 'session' as StorageScope;
    return this;
  }

  setModule(module: string): this {
    this.module = module;
    return this;
  }

  setFeature(feature: string): this {
    this.feature = feature;
    return this;
  }

  setVersion(version: string): this {
    this.version = version;
    return this;
  }

  setScope(scope: StorageScope): this {
    this.scope = scope;
    return this;
  }

  setPolicy(policy: StorageContextPolicy): this {
    this.policy = policy;
    return this;
  }

  build(): StorageContext {
    const environmentConfig =
      this.environmentResolver?.getConfig();

    const options: StorageContextOptions = {
      environment:
        this.environment ?? environmentConfig?.environment as Environment,

      application:
        this.application ?? environmentConfig?.application ?? '',

      tenant:
        this.tenant ?? environmentConfig?.tenant,

      user: this.user,
      session: this.session,
      module: this.module,
      feature: this.feature,
      version: this.version,
      scope: this.scope,
      policy: this.policy,
    };

    if (!options.environment) {
      throw new Error(
        'StorageContextBuilder: environment is required.',
      );
    }

    if (!options.application) {
      throw new Error(
        'StorageContextBuilder: application is required.',
      );
    }

    if (!options.module) {
      throw new Error(
        'StorageContextBuilder: module is required.',
      );
    }

    if (!options.feature) {
      throw new Error(
        'StorageContextBuilder: feature is required.',
      );
    }

    if (!options.version) {
      throw new Error(
        'StorageContextBuilder: version is required.',
      );
    }

    if (!options.scope) {
      throw new Error(
        'StorageContextBuilder: scope is required.',
      );
    }

    return new StorageContext(options);
  }

  reset(): this {
    this.environment = undefined;
    this.application = undefined;
    this.tenant = undefined;
    this.user = undefined;
    this.session = undefined;
    this.module = undefined;
    this.feature = undefined;
    this.version = undefined;
    this.scope = undefined;
    this.policy = undefined;

    return this;
  }
}


// import type { StorageScope } from '../foundation';

// import { EnvironmentResolver } from '../foundation/config';

// import { StorageContext , type StorageContextOptions,} from './StorageContext';

// import type { Environment } from '../foundation/types/Environment';
// import type { StorageContextPolicy } from '../foundation/types/StorageContextPolicy';

// // Revised Patterns

// /**
//  * Storage context builder.
//  *
//  * Responsibilities:
//  * - Configure storage module.
//  * - Configure storage feature.
//  * - Configure storage version.
//  * - Configure storage scope.
//  * - Build a StorageContext using environment configuration.
//  */
// export class StorageContextBuilder {
//   private readonly environmentResolver: EnvironmentResolver;

//   private moduleName?: string;
//   private featureName?: string;
//   private versionValue?: string;
//   private scopeValue?: StorageScope;

//   private tenantId?: string;
//   private userId?: string;
//   private sessionId?: string;

//   constructor(environmentResolver: EnvironmentResolver) {
//     this.environmentResolver = environmentResolver;
//   }

//   module(module: string): this {
//     this.moduleName = this.validateValue(module, 'module');
//     return this;
//   }

//   feature(feature: string): this {
//     this.featureName = this.validateValue(feature, 'feature');
//     return this;
//   }

//   version(version: string): this {
//     this.versionValue = this.validateValue(version, 'version');
//     return this;
//   }

//   scope(scope: StorageScope): this {
//     this.scopeValue = scope;
//     return this;
//   }

//   tenant(tenant: string): this {
//     this.tenantId = this.validateValue(tenant, 'tenant');
//     return this;
//   }

//   user(user: string): this {
//     this.userId = this.validateValue(user, 'user');
//     return this;
//   }

//   session(session: string): this {
//     this.sessionId = this.validateValue(session, 'session');
//     return this;
//   }

//   build(): StorageContext {
//     this.validateConfiguration();

//     const environment = this.environmentResolver.getConfig();

//     return new StorageContext({
//       application: environment.application,
//       environment: environment.environment,

//       tenant: this.tenantId ?? environment.tenant,

//       user: this.userId,
//       session: this.sessionId,

//       module: this.moduleName,
//       feature: this.featureName,
//       version: this.versionValue,

//       scope: this.scopeValue,
//     });
//   }

//   private validateValue(value: string, field: string): string {
//     if (typeof value !== 'string' || !value.trim()) {
//       throw new Error(
//         `StorageContextBuilder: ${field} is required.`,
//       );
//     }

//     return value.trim();
//   }

//   private validateConfiguration(): void {
//     if (!this.moduleName) {
//       throw new Error('StorageContextBuilder: module is required.');
//     }

//     if (!this.featureName) {
//       throw new Error('StorageContextBuilder: feature is required.');
//     }

//     if (!this.versionValue) {
//       throw new Error('StorageContextBuilder: version is required.');
//     }

//     if (!this.scopeValue) {
//       throw new Error('StorageContextBuilder: scope is required.');
//     }

//     if (this.scopeValue === 'tenant' &&
//         !this.tenantId) {
//       const tenant = this.environmentResolver.getTenant();

//       if (!tenant) {
//         throw new Error(
//           'StorageContextBuilder: tenant is required for tenant scope.',
//         );
//       }
//     }

//     if (this.scopeValue === 'user' && !this.userId) {
//       throw new Error(
//         'StorageContextBuilder: user is required for user scope.',
//       );
//     }

//     if (this.scopeValue === 'session' && !this.sessionId) {
//       throw new Error(
//         'StorageContextBuilder: session is required for session scope.',
//       );
//     }
//   }
// }

/**
 * Storage context builder.
 *
 * Responsibilities:
 * - Configure storage module.
 * - Configure storage feature.
 * - Configure storage version.
 * - Configure storage scope.
 * - Build a StorageContext using environment configuration.
 */


// export class StorageContextBuilder {
//   private moduleName?: string;

//   private featureName?: string;

//   private versionValue?: string;

//   private scopeValue?: StorageScope;

//   /**
//    * Set business module.
//    *
//    * Example:
//    * authentication
//    * attendance
//    * leave
//    */
//   module(module: string): this {
//     this.moduleName = module;

//     return this;
//   }

//   /**
//    * Set feature.
//    *
//    * Example:
//    * login
//    * summary
//    * request
//    */
//   feature(feature: string): this {
//     this.featureName = feature;

//     return this;
//   }

//   /**
//    * Set storage version.
//    *
//    * Example:
//    * v1
//    */
//   version(version: string): this {
//     this.versionValue = version;

//     return this;
//   }

//   /**
//    * Set storage scope.
//    *
//    * Example:
//    * session
//    * user
//    * tenant
//    * global
//    */
//   scope(scope: StorageScope): this {
//     this.scopeValue = scope;

//     return this;
//   }

//   /**
//    * Build StorageContext.
//    */
//   build(): StorageContext {
//     const environment = EnvironmentResolver.getConfig();

//     if (!this.moduleName) {
//       throw new Error('StorageContextBuilder: module is required');
//     }

//     if (!this.featureName) {
//       throw new Error('StorageContextBuilder: feature is required');
//     }

//     if (!this.versionValue) {
//       throw new Error('StorageContextBuilder: version is required');
//     }

//     if (!this.scopeValue) {
//       throw new Error('StorageContextBuilder: scope is required');
//     }

//     return new StorageContext({
//       application: environment.application,

//       tenant: environment.tenant,

//       environment: environment.environment,

//       module: this.moduleName,

//       feature: this.featureName,

//       version: this.versionValue,

//       scope: this.scopeValue,
//     });
//   }
// }

