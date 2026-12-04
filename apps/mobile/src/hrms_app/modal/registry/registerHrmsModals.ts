import {
  IModalRegistry,
} from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/contracts/IModalRegistry';

import {
  ModalComponentRegistry,
} from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/registry/ModalComponentRegistry';

import { SuccessModal } from '../components/SuccessModal';
import {LeaveRequestForm} from '../components/LeaveRequestForm';

export function registerHrmsModals(
  componentRegistry: ModalComponentRegistry,
  modalRegistry: IModalRegistry,
): void {

  const definitions = [
    {
      key: 'hrms-success',
      name: 'HRMS Success Modal',
      component: LeaveRequestForm,
    },
  ];

  for (const definition of definitions) {

    if (!componentRegistry.has(definition.key)) {
      componentRegistry.register({
        componentKey: definition.key,
        component: definition.component,
        displayName: definition.name,
      });
    }

    if (!modalRegistry.has(definition.key)) {
      modalRegistry.register({
        componentKey: definition.key,
        displayName: definition.name,
      });
    }
  }
}