import type { ModalPresentation } from './ModalPresentation';

/**
 * Modal dismissal behavior.
 */
export interface ModalDismissOptions {
  /**
   * Whether the modal can be dismissed.
   */
  readonly dismissible?: boolean;

  /**
   * Allow dismissal by tapping outside the modal.
   */
  readonly closeOnBackdropPress?: boolean;

  /**
   * Allow dismissal using Android hardware back
   * or supported platform back actions.
   */
  readonly closeOnBackButtonPress?: boolean;

  /**
   * Allow dismissal through a close action
   * provided by the modal content.
   */
  readonly closeOnCloseAction?: boolean;
}

/**
 * Modal animation configuration.
 */
export interface ModalAnimationOptions {
  readonly enabled?: boolean;

  readonly type?:
    | 'fade'
    | 'slide'
    | 'scale'
    | 'none';

  readonly duration?: number;
}

/**
 * Modal interaction behavior.
 */
export interface ModalInteractionOptions {
  /**
   * Whether the modal blocks interaction
   * with content behind it.
   */
  readonly blockBackgroundInteraction?: boolean;

  /**
   * Restore accessibility focus after closing.
   */
  readonly restoreFocusOnClose?: boolean;
}

/**
 * Modal stacking behavior.
 */
export interface ModalStackOptions {
  /**
   * Whether another modal can be opened
   * while this modal is active.
   */
  readonly allowNestedModals?: boolean;

  /**
   * Whether this modal should replace
   * the currently active modal.
   */
  readonly replaceActiveModal?: boolean;

  /**
   * Optional stacking priority.
   */
  readonly priority?: number;
}

/**
 * Complete optional modal behavior.
 */
export interface ModalOptions {
  readonly dismiss?: ModalDismissOptions;

  readonly animation?: ModalAnimationOptions;

  readonly interaction?: ModalInteractionOptions;

  readonly stack?: ModalStackOptions;
}

// Usage example
// import type { ModalOptions } from './ModalOptions';

// const modalOptions: ModalOptions = {
//   dismiss: {
//     dismissible: true,
//     closeOnBackdropPress: true,
//     closeOnBackButtonPress: true,
//     closeOnCloseAction: true,
//   },

//   animation: {
//     enabled: true,
//     type: 'slide',
//     duration: 250,
//   },

//   interaction: {
//     blockBackgroundInteraction: true,
//     restoreFocusOnClose: true,
//   },

//   stack: {
//     allowNestedModals: false,
//     replaceActiveModal: false,
//     priority: 1,
//   },
// };