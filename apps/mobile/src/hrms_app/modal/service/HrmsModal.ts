import type {
  IModalEngine,
} from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/contracts/IModalEngine';

import { HrmsModalService } from './HrmsModalService';

let hrmsModalService: HrmsModalService | null = null;

export function initializeHrmsModal(
  modalEngine: IModalEngine,
): void {
   console.log('[HrmsModal] initializeHrmsModal called');
  if (hrmsModalService) {
    console.log('[HrmsModal] Already initialized');
    return;
  }

  hrmsModalService = new HrmsModalService(modalEngine);
    console.log('[HrmsModal] Service initialized successfully');
}

export function getHrmsModal(): HrmsModalService {
  if (!hrmsModalService) {
    throw new Error(
      '[HrmsModal] Modal service has not been initialized.',
    );
  }

  return hrmsModalService;
}