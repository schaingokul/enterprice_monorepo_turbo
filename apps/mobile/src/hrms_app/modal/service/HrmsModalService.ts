import type {
  IModalEngine,
} from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/contracts/IModalEngine';

import {
  createModalId,
} from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/models/ModalId';
import { ModalConfiguration } from '../../bootstrap/ModalConfiguration';


import {
  HrmsModalDefinitions,
  HrmsModalDefinition,
} from '../definitions/HrmsModalDefinitions';

type ModalKey = keyof typeof HrmsModalDefinitions;

type ModalData<K extends ModalKey> =
  Parameters<(typeof HrmsModalDefinitions)[K]['mapProps']>[0];

export class HrmsModalService {

  private sequence = 0;

  constructor(
    private readonly modalEngine: IModalEngine,
  ) {}

  async open<K extends ModalKey>(
  key: K,
  data: ModalData<K>,
): Promise<void> {
  if (!ModalConfiguration.enabled) {
    return;
  }

  const definition = HrmsModalDefinitions[key] as
    HrmsModalDefinition<ModalData<K>>;

  this.sequence += 1;

  const modalId = createModalId(
    `${String(key)}-${Date.now()}-${this.sequence}`,
  );

  const props = {
    ...definition.mapProps(data),

    onClose: () => {
      void this.modalEngine
        .dismiss(modalId, 'programmatic')
        .catch(error => {
          console.error(
            '[HrmsModalService] Modal dismissal failed:',
            error,
          );
        });
    },
  };

  await this.modalEngine.open({
    id: modalId,
    presentation: definition.presentation,
    options: definition.options,
    content: {
      type: 'registered',
      componentKey: definition.componentKey,
      props,
    },
  });
}
}