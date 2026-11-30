import {
  TenantEngine,
} from './TenantEngine';

import {
  Tenant,
  TenantStatus,
} from '../models/Tenant';

import {
  TenantContext,
} from '../models/TenantContext';

import {
  ConfigurationEngine,
} from '../../../phase_1_Core_Foundation/configuration/engine/ConfigurationEngine';

import {
  TenantConfig,
} from '../config/TenantConfig';

import {
  PlatformStartupError,
} from '../../../bootstrap/errors/PlatformStartupError';

import {
  PlatformStartupErrorCode,
} from '../../../bootstrap/errors/PlatformStartupErrorCode';


export class DefaultTenantEngine
  implements TenantEngine {

  readonly name = 'TenantEngine';

  private tenant: Tenant | null = null;

  private initialized = false;

  private readonly listeners =
    new Set<
      (
        tenant: Tenant | null,
      ) => void
    >();

  private readonly configurationEngine:
    ConfigurationEngine;


  constructor(
    configurationEngine: ConfigurationEngine,
  ) {

    this.configurationEngine =
      configurationEngine;
  }


  async initialize(): Promise<void> {
      
    if (this.initialized && this.tenant) {

    console.log(
      '[TenantEngine] Already initialized:',
      this.tenant.code,
    );

    return;
  }

    console.log(
      '[TenantEngine] Initializing',
    );

    const tenantConfig =
      this.configurationEngine.get<TenantConfig>(
        'tenant',
      );

    console.log(
      '[TenantEngine] Tenant status:',
      tenantConfig.defaultTenant?.status,
    );


    if (!tenantConfig.enabled) {

      throw new Error(
        '[TenantEngine] Tenant configuration is disabled',
      );
    }


    const defaultTenant =
      tenantConfig.defaultTenant;


    if (!defaultTenant) {

      throw new Error(
        '[TenantEngine] Default tenant is not configured',
      );
    }


    if (
      defaultTenant.status !== 'active'
    ) {

      throw new PlatformStartupError(
        PlatformStartupErrorCode.TENANT_INACTIVE,
        `Tenant is inactive: ${defaultTenant.code}`,
      );
    }


    this.tenant =
      defaultTenant;

    this.initialized =
      true;


    console.log(
      '[TenantEngine] Default tenant:',
      defaultTenant.code,
    );

     this.notifyTenantChanged();

    console.log(
      '[TenantEngine] Tenant initialized:',
      defaultTenant.code,
    );

    console.log(
      '[TenantEngine] Initialized',
    );
  }


  getCurrentTenant(): Tenant | null {

    return this.tenant;
  }


  getContext(): TenantContext {

    return {
      tenant: this.tenant,
      initialized: this.initialized,
    };
  }


  onTenantChanged(
    listener: (
      tenant: Tenant | null,
    ) => void,
  ): () => void {

    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }


  async setTenant(
    tenant: Tenant,
  ): Promise<void> {

    if (
      tenant.status !== 'active'
    ) {

      throw new Error(
        `Cannot set inactive tenant: ${tenant.id}`,
      );
    }

    this.tenant =
      tenant;

    this.initialized = true;


    this.notifyTenantChanged();

    console.log(
      '[TenantEngine] Tenant changed:',
      tenant.code,
    );
  }


  async updateTenantStatus(
    status: TenantStatus,
  ): Promise<void> {

    if (!this.tenant) {

      throw new Error(
        '[TenantEngine] No current tenant',
      );
    }

    this.tenant = {
      ...this.tenant,
      status,
    };

    console.log(
      '[TenantEngine] Tenant status updated:',
      this.tenant.code,
      status,
    );

    this.notifyTenantChanged();
  }


  async clearTenant(): Promise<void> {

    this.tenant =
      null;

       this.initialized = false;
       
    this.notifyTenantChanged();

    console.log(
      '[TenantEngine] Tenant cleared',
    );
  }


  hasTenant(): boolean {

    return this.tenant !== null;
  }


  private notifyTenantChanged(): void {

    for (
      const listener of this.listeners
    ) {

      listener(
        this.tenant,
      );
    }
  }


  async dispose(): Promise<void> {

    console.log(
      '[TenantEngine] Disposing',
    );

    this.tenant =
      null;

    this.initialized =
      false;

    this.listeners.clear();

    console.log(
      '[TenantEngine] Disposed',
    );
  }
}