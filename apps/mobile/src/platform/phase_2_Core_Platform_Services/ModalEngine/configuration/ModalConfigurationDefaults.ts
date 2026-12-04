
import type { ModalConfiguration } from './ModalConfiguration';

export const DEFAULT_MODAL_CONFIGURATION = {
  version: 1,

  defaults: {
    dismiss: {
      dismissible: true,
      closeOnBackdropPress: true,
      closeOnBackButtonPress: true,
      closeOnCloseAction: true,
    },

    animation: {
      enabled: true,
      type: 'fade',
      duration: 250,
    },

    interaction: {
      blockBackgroundInteraction: true,
      restoreFocusOnClose: true,
    },
  },

  stack: {
    maxDepth: 5,
    allowNestedModals: true,
    replaceActiveModal: false,
  },
} satisfies ModalConfiguration;


// import {
//   DEFAULT_MODAL_CONFIGURATION,
// } from '../configuration';

// const configuration = DEFAULT_MODAL_CONFIGURATION;

// console.log(configuration.stack.maxDepth);
// console.log(configuration.defaults.animation?.duration);