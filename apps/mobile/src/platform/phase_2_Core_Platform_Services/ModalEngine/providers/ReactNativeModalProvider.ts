
import type { IModalHost } from './IModalHost';

import { ModalProvider } from '../core/ModalProvider';

import type { ModalRequest } from '../models/ModalRequest';
import type { ModalState } from '../models/ModalState';

/**
 * React Native platform provider.
 *
 * Connects the core ModalProvider with the
 * React Native modal host implementation.
 */
export class ReactNativeModalProvider extends ModalProvider {
  constructor(
    private readonly host: IModalHost,
  ) {
    super();
  }

  /**
   * Presents a modal through the React Native host.
   */
  protected async onPresent(
    request: ModalRequest,
  ): Promise<void> {
    await this.host.present(request);
  }

  /**
   * Updates the state of a presented modal.
   */
  protected async onUpdate(
    request: ModalRequest,
    state: ModalState,
  ): Promise<void> {
    await this.host.update(request.id, state);
  }

  /**
   * Dismisses a modal through the React Native host.
   */
  protected async onDismiss(
    request: ModalRequest,
  ): Promise<void> {
    await this.host.dismiss(request.id);
  }
}
