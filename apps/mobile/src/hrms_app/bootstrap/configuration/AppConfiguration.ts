import {
  TenantConfiguration,
} from '../TenantConfiguration';

import {ModalConfiguration} from '../ModalConfiguration';

export const AppConfiguration = {

  tenant: TenantConfiguration,
  modal: ModalConfiguration,
} as const;