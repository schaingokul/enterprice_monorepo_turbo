
import type {
  Environment,
  StorageScope,
  StorageNamespace,
} from '../types';

import { createStorageNamespace } from '../types';

import {
  DEFAULT_NAMESPACE_CONFIG,
  DEFAULT_STORAGE_VERSION,
  ERROR_CODES,
} from '../constants';

import { ValidationError } from '../errors';

export interface NamespaceBuilderOptions {
  readonly environment?: Environment;
  readonly application?: string;
  readonly tenant?: string;
  readonly module?: string;
  readonly feature?: string;
  readonly version?: string;
  readonly scope?: StorageScope;
}

export interface ParsedNamespace {
  readonly environment: Environment;
  readonly application: string;
  readonly tenant?: string;
  readonly module?: string;
  readonly feature?: string;
  readonly version: string;
  readonly scope: StorageScope;
}

export class NamespaceBuilder {
  private static readonly OPTIONAL_SEGMENT = '-';

  /**
   * Always builds a canonical seven-segment namespace.
   *
   * Format:
   * environment/application/tenant/module/feature/version/scope
   */
  static build(options: NamespaceBuilderOptions): StorageNamespace {
    const scope =
      options.scope ?? DEFAULT_NAMESPACE_CONFIG.scope;

    const environment =
      options.environment ?? DEFAULT_NAMESPACE_CONFIG.environment;

    const application = this.normalize(
      options.application ?? DEFAULT_NAMESPACE_CONFIG.application,
    );

    const tenant = this.normalizeOptional(options.tenant);
    const module = this.normalizeOptional(options.module);
    const feature = this.normalizeOptional(options.feature);

    const version = this.normalize(
      options.version ?? DEFAULT_STORAGE_VERSION,
    );

    if (scope === 'tenant' && tenant === undefined) {
      throw new ValidationError(
        'Tenant identifier is required for tenant scope.',
        {
          code: ERROR_CODES.INVALID_NAMESPACE,
          field: 'tenant',
        },
      );
    }

    const segments = [
      environment,
      application,
      tenant ?? this.OPTIONAL_SEGMENT,
      module ?? this.OPTIONAL_SEGMENT,
      feature ?? this.OPTIONAL_SEGMENT,
      version,
      scope,
    ];

    const namespace = segments.join('/');

    return createStorageNamespace(namespace);
  }

  /**
   * Parses a canonical seven-segment namespace.
   */
  static parse(
    value: StorageNamespace | string,
  ): ParsedNamespace {
    if (typeof value !== 'string') {
      throw this.invalidNamespace();
    }

    const namespace = createStorageNamespace(value);
    const segments = namespace.split('/');

    if (segments.length !== 7) {
      throw this.invalidNamespace();
    }

    const [
      environment,
      application,
      tenant,
      module,
      feature,
      version,
      scope,
    ] = segments;

    if (
      !environment ||
      !application ||
      !version ||
      !scope
    ) {
      throw this.invalidNamespace();
    }

    const parsed: ParsedNamespace = {
      environment: environment as Environment,
      application,
      tenant: this.toOptional(tenant),
      module: this.toOptional(module),
      feature: this.toOptional(feature),
      version,
      scope: scope as StorageScope,
    };

    if (
      scope === 'tenant' &&
      parsed.tenant === undefined
    ) {
      throw this.invalidNamespace();
    }

    // Ensure the namespace uses canonical segment formatting.
    const rebuilt = this.build(parsed);

    if (rebuilt !== namespace) {
      throw this.invalidNamespace();
    }

    return Object.freeze(parsed);
  }

  /**
   * Checks whether a namespace is valid.
   */
  static validate(value: unknown): value is StorageNamespace {
    if (typeof value !== 'string') {
      return false;
    }

    try {
      this.parse(value);
      return true;
    } catch {
      return false;
    }
  }

  private static normalizeOptional(
    value?: string,
  ): string | undefined {
    if (value === undefined) {
      return undefined;
    }

    return this.normalize(value);
  }

  private static toOptional(
    value: string,
  ): string | undefined {
    return value === this.OPTIONAL_SEGMENT
      ? undefined
      : value;
  }

  private static normalize(value: string): string {
    const normalized = value.trim().toLowerCase();

    if (
      !normalized ||
      !/^[a-z0-9][a-z0-9 -]*$/.test(normalized)
    ) {
      throw new ValidationError(
        `Invalid namespace segment: ${value}`,
        {
          code: ERROR_CODES.INVALID_NAMESPACE,
          field: 'namespaceSegment',
        },
      );
    }

    return normalized.replace(/\s+/g, '-');
  }

  private static invalidNamespace(): ValidationError {
    return new ValidationError(
      'Invalid namespace structure.',
      {
        code: ERROR_CODES.INVALID_NAMESPACE,
        field: 'namespace',
      },
    );
  }
}
