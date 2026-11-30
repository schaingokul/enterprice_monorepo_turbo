import {
  Engine,
} from '../../../engineRegister/Engine';

import {
  Tenant,
  TenantStatus,
} from '../models/Tenant';

import {
  TenantContext,
} from '../models/TenantContext';


export interface TenantEngine extends Engine {

  getCurrentTenant(): Tenant | null;

  getContext(): TenantContext;

  setTenant(
    tenant: Tenant,
  ): Promise<void>;

  updateTenantStatus(
    status: TenantStatus,
  ): Promise<void>;

  clearTenant(): Promise<void>;

  hasTenant(): boolean;

  onTenantChanged(
    listener: (
      tenant: Tenant | null,
    ) => void,
  ): () => void;
}