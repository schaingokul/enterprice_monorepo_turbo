import {
  DependencyKey,
} from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import {
  TenantEngine,
} from '../engine/TenantEngine';

export const TenantDependencyKey = {

  TenantEngine:
    Symbol(
      'Tenant.TenantEngine',
    ) as DependencyKey<TenantEngine>,

} as const;