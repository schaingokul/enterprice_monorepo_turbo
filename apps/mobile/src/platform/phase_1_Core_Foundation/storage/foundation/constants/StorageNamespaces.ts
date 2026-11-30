
import type {
  Environment,
  StorageScope,
  StorageNamespace,
} from '../types';

import { createStorageNamespace } from '../types';

/**
 * Supported environments.
 */
export const ENVIRONMENT_NAMES = {
  DEVELOPMENT: 'development',
  TEST: 'test',
  UAT: 'uat',
  STAGING: 'staging',
  PRODUCTION: 'production',
} as const satisfies Record<string, Environment>;

/**
 * Default application identifiers.
 */
export const APPLICATION_NAMES = {
  MOBILE_APP: 'mobile-app',
  WEB_APP: 'web-app',
  ADMIN_PANEL: 'admin-panel',
  SAAS_PLATFORM: 'saas-platform',
} as const;

/**
 * Storage ownership scopes.
 */
export const STORAGE_SCOPES = {
  GLOBAL: 'global',
  APPLICATION: 'application',
  TENANT: 'tenant',
  USER: 'user',
  SESSION: 'session',
  TEMPORARY: 'temporary',
} as const satisfies Record<string, StorageScope>;

/**
 * Default storage version.
 */
export const DEFAULT_STORAGE_VERSION = 'v1';

/**
 * Default namespace configuration.
 */
export const DEFAULT_NAMESPACE_CONFIG = {
  environment: ENVIRONMENT_NAMES.DEVELOPMENT,
  application: APPLICATION_NAMES.MOBILE_APP,
  version: DEFAULT_STORAGE_VERSION,
  scope: STORAGE_SCOPES.APPLICATION,
} as const;

/**
 * Namespace builder options.
 */
export interface NamespaceBuilderOptions {
  readonly environment?: Environment;
  readonly application?: string;
  readonly tenant?: string;
  readonly user?: string;
  readonly session?: string;
  readonly module?: string;
  readonly feature?: string;
  readonly version?: string;
  readonly scope?: StorageScope;
}

/**
 * Dynamic namespace builder.
 */
export class NamespaceBuilder {
  /**
   * Build a validated namespace path.
   */
  static build(options: NamespaceBuilderOptions): StorageNamespace {
    const scope =
      options.scope ?? DEFAULT_NAMESPACE_CONFIG.scope;

    const tenant = this.normalize(options.tenant);
    const user = this.normalize(options.user);
    const session = this.normalize(options.session);

    if (scope === 'tenant' && !tenant) {
      throw new Error(
        'Tenant identifier is required for tenant scope.',
      );
    }

    if (scope === 'user' && !user) {
      throw new Error(
        'User identifier is required for user scope.',
      );
    }

    if (scope === 'session' && !session) {
      throw new Error(
        'Session identifier is required for session scope.',
      );
    }

    const namespaceParts = [
      this.normalize(
        options.environment ?? DEFAULT_NAMESPACE_CONFIG.environment,
      ),
      this.normalize(
        options.application ?? DEFAULT_NAMESPACE_CONFIG.application,
      ),
      tenant,
      user,
      session,
      this.normalize(options.module),
      this.normalize(options.feature),
      this.normalize(
        options.version ?? DEFAULT_STORAGE_VERSION,
      ),
      scope,
    ].filter((value): value is string => value !== undefined);

    const namespace = namespaceParts.join('/');

    return createStorageNamespace(namespace);
  }

  /**
   * Normalize and validate an individual segment.
   */
  private static normalize(
    value?: string,
  ): string | undefined {
    if (value === undefined) {
      return undefined;
    }

    const normalized = value.trim().toLowerCase();

    if (!normalized) {
      throw new Error(
        'Namespace segments cannot be empty.',
      );
    }

    if (!/^[a-z0-9][a-z0-9 -]*$/.test(normalized)) {
      throw new Error(
        `Invalid namespace segment: ${value}`,
      );
    }

    return normalized.replace(/\s+/g, '-');
  }

  /**
   * Split namespace into segments.
   */
  static parse(namespace: StorageNamespace): string[] {
    return namespace.split('/');
  }

  /**
   * Validate namespace format.
   */
  static validate(namespace: StorageNamespace): boolean {
    if (!namespace) {
      return false;
    }

    return namespace
      .split('/')
      .every(segment => /^[a-z0-9][a-z0-9-]*$/.test(segment));
  }
}
