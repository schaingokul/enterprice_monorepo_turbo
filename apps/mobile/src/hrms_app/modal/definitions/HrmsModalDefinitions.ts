import type { ModalOptions } from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/models/ModalOptions';

import type { ModalPresentation } from '../../../platform/phase_2_Core_Platform_Services/ModalEngine/models/ModalPresentation';
import { ModalConfiguration } from '../../bootstrap/ModalConfiguration';


export interface HrmsModalDefinition<TData> {
  readonly componentKey: string;
  readonly presentation: ModalPresentation;
  readonly options: ModalOptions;
  readonly mapProps: (data: TData) => Record<string, unknown>;
}

const defaultOptions: ModalOptions = {
  dismiss: {
    closeOnBackdropPress:
      ModalConfiguration.defaults.closeOnBackdropPress,

    closeOnBackButtonPress:
      ModalConfiguration.defaults.closeOnBackButtonPress,
  },

  animation: {
    enabled: ModalConfiguration.defaults.animationEnabled,
    type: 'scale',
    duration: ModalConfiguration.defaults.animationDuration,
  },
};

export const HrmsModalDefinitions = {
  'leave-submitted': {
    componentKey: 'hrms-success',

     presentation: {
      type: 'bottom-sheet',
      
      animation: {
        type: 'none',
        duration: 300,
      },
    },

    options: defaultOptions,

    mapProps: (data) => ({
       title: `${data.tile.title} Submitted!`,
      message: 'Your leave request has been submitted successfully.',
      referenceNumber: data.referenceNumber,
      formData: data.tile,
      buttonLabel: 'Done',
    }),
  },

  'employee-created': {
    componentKey: 'hrms-success',

    presentation: {
      type: 'center',
      width: '90%',
      animation: {
        type: 'fade',
        duration: 250,
      },
    },

    options: defaultOptions,

    mapProps: (data: { employeeName: string }) => ({
      title: 'Employee Created!',
      message: `${data.employeeName} was created successfully.`,
      buttonLabel: 'Done',
    }),

  },
  
} satisfies Record<string, HrmsModalDefinition<any>>;