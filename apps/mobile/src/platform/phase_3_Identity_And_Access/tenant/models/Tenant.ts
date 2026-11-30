export type TenantStatus =
  | 'active'
  | 'inactive';

export interface Tenant {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  readonly status: TenantStatus;
  readonly metadata?: Record<string, unknown>;
}


//   const tenant: Tenant = {
//   id: 'tenant_001',
//   code: 'ADECCO',
//   name: 'Adecco',
//   status: 'active',
// };