import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  ModalDependencyKeys,
} from '../../platform/phase_2_Core_Platform_Services/ModalEngine/di/ModalDependencyKeys';

import {
  ModalConfiguration,
} from './ModalConfiguration';

import {
  registerHrmsModals,
} from '../modal/registry/registerHrmsModals';
import { EngineRegister } from '../../platform/engineRegister/EngineRegister';

export function ModalConfigure(
  container: DependencyContainer,
  engineRegister: EngineRegister,
): void {

  if (!ModalConfiguration.enabled) {
    console.log(
      '[ModalConfigure] ModalEngine feature disabled',
    );

    return;
  }

  const componentRegistry =
    container.resolve(
      ModalDependencyKeys.ModalComponentRegistry,
    );

  const modalRegistry =
    container.resolve(
      ModalDependencyKeys.ModalRegistry,
    );

  registerHrmsModals(
    componentRegistry,
    modalRegistry,
  );

  console.log(
    '[ModalConfigure] HRMS modal components registered',
  );
}