
import type { ModalOptions } from '../models/ModalOptions';

export interface ModalStackConfiguration {
  /**
   * Maximum number of simultaneously active modals.
   */
  readonly maxDepth: number;

  /**
   * Whether nested modals are allowed.
   */
  readonly allowNestedModals: boolean;

  /**
   * Whether a new modal replaces the active modal.
   */
  readonly replaceActiveModal: boolean;
}

export interface ModalConfiguration {
  /**
   * Configuration schema version.
   */
  readonly version: 1;

  /**
   * Default options applied when opening a modal.
   */
  readonly defaults: ModalOptions;

  /**
   * Global modal stack settings.
   */
  readonly stack: ModalStackConfiguration;
}


// Property	Responsibility
// version	Configuration schema version
// defaults	Default modal options
// stack.maxDepth	Maximum modal stack depth
// stack.allowNestedModals	Enable or disable nested modals
// stack.replaceActiveModal	Control modal replacement

// Configuration example
// import type { ModalConfiguration } from './ModalConfiguration';

// export const modalConfiguration: ModalConfiguration = {
//   version: 1,

//   defaults: {
//     dismiss: {
//       dismissible: true,
//       closeOnBackdropPress: true,
//       closeOnBackButtonPress: true,
//       closeOnCloseAction: true,
//     },

//     animation: {
//       enabled: true,
//       type: 'fade',
//       duration: 250,
//     },

//     interaction: {
//       blockBackgroundInteraction: true,
//       restoreFocusOnClose: true,
//     },

//     stack: {
//       allowNestedModals: true,
//       replaceActiveModal: false,
//       priority: 0,
//     },
//   },

//   stack: {
//     maxDepth: 5,
//     allowNestedModals: true,
//     replaceActiveModal: false,
//   },
// };