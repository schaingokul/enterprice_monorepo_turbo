
import type { IModalHost } from '../providers/IModalHost';
import type { IModalProvider } from '../contracts/IModalProvider';

import type {
  ModalRequest,
  ModalState,
  ModalResult,
} from '../models';

/**
 * Bridges the platform host contract to the modal provider.
 *
 * Does not maintain a separate modal state.
 */
export class ModalHostAdapter implements IModalHost {
  constructor(
    private readonly provider: IModalProvider,
  ) {}

  async present(request: ModalRequest): Promise<void> {
    await this.provider.present(request);
  }

  async update(
    modalId: ModalRequest['id'],
    state: ModalState,
  ): Promise<void> {
    await this.provider.update(modalId, state);
  }

  async dismiss(
    modalId: ModalRequest['id'],
    _result?: ModalResult,
  ): Promise<void> {
    await this.provider.dismiss(modalId);
  }

  async dismissAll(): Promise<void> {
    await this.provider.dismissAll();
  }

  isPresented(modalId: ModalRequest['id']): boolean {
    return this.provider.isPresented(modalId);
  }
}
