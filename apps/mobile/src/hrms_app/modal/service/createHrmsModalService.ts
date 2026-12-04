import {
  DependencyContainer,
} from '../../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  ModalDependencyKeys,
} from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/di/ModalDependencyKeys';

import { HrmsModalService } from './HrmsModalService';

export function createHrmsModalService(
  container: DependencyContainer,
): HrmsModalService {

  const modalEngine = container.resolve(
    ModalDependencyKeys.ModalEngine,
  );

  return new HrmsModalService(modalEngine);
}