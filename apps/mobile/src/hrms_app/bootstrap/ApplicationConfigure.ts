import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  EngineRegister,
} from '../../platform/engineRegister/EngineRegister';

import { ConfigurationConfigure } from './ConfigurationConfigure';
import { configureNavigation } from './configureNavigation';
import { StateConfigure } from './StateConfigure';
import { TenantConfigure } from './TenantConfigure';
import { ModalConfigure } from './ModalConfigure';


import { ModalConfiguration } from './ModalConfiguration';
import { ModalDependencyKeys } from '../../platform/phase_2_Core_Platform_Services/ModalEngine';
import { initializeHrmsModal } from '../modal/service/HrmsModal';
import { ApiConfigure } from './ApiConfigure';
import { NotificationConfigure } from './NotificationConfigure';

export function ApplicationConfigure(
  container: DependencyContainer,
  engineRegister: EngineRegister,
): void {

  console.log('[ApplicationConfigure] START');

  ApiConfigure(container, engineRegister);
  
  configureNavigation( container );

  ConfigurationConfigure( container );

  TenantConfigure( container, engineRegister );

  StateConfigure( container, engineRegister );

  NotificationConfigure(container, engineRegister);

  console.log('[ApplicationConfigure] Before ModalConfigure');

  ModalConfigure(container, engineRegister);
  console.log('[ApplicationConfigure] After ModalConfigure');
  console.log( '[ApplicationConfigure] Modal enabled:', ModalConfiguration.enabled, );

  if (ModalConfiguration.enabled) {
    const modalEngine = container.resolve(
      ModalDependencyKeys.ModalEngine,

    );

    console.log('[ApplicationConfigure] ModalEngine resolved');

    initializeHrmsModal(modalEngine);

    console.log('[ApplicationConfigure] HRMS service initialized');
  } else {
    console.log('[ApplicationConfigure] Modal is disabled');
  }
}