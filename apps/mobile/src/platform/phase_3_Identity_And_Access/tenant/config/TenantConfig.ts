import { Tenant } from '../models/Tenant';

export interface TenantConfig {
  readonly enabled: boolean;
  readonly defaultTenant: Tenant | null;
}