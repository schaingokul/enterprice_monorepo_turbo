import { TenantConfig, } from '../../platform/phase_3_Identity_And_Access/tenant/config/TenantConfig';

export const TenantConfiguration: TenantConfig = {

  enabled: true,

  defaultTenant: {
    id: 'tenant_001',
    code: 'SMARTHR',
    name: 'SmartHR',
    status: 'active',
  },

};