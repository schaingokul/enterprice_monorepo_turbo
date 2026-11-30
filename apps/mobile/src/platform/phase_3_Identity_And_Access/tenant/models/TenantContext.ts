import { Tenant } from './Tenant';

export interface TenantContext {
  readonly tenant: Tenant | null;
  readonly initialized: boolean;
}


// {
//   tenant: { id: 'tenant_001', code: 'ADECCO', name: 'Adecco', status: 'active', },
//   initialized: true,
// }