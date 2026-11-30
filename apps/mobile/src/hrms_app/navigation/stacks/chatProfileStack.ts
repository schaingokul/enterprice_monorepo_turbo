
import type {Navigator} from '../../../platform/phase_2_Core_Platform_Services/navigation/models';

import ChatScreen from '../../screens/design-lab/ChatScreen';
import ProfileScreen from '../../screens/design-lab/ProfileScreen';
import CustomTransitionDemoScreen from '../../screens/design-lab/CustomTransitionDemoScreen';


export const chatProfileStack: Navigator = {
  name: 'ChatProfileStack',
  type: 'stack',

  children: [
    {
      type: 'screen',
      name: 'ChatScreen',
      component: ChatScreen,

      options: {
        header: {visible: false},
      },

      transition: {
        enabled: true,
        enter: {
          type: 'slide',
          direction: 'left',
          duration: 400,
        },
      },
    },

    {
      type: 'screen',
      name: 'ProfileScreen',
      component: ProfileScreen,

      options: {
        header: {visible: false},
      },

      transition: {
        enabled: true,

        enter: {
          type: 'slide',
          direction: 'right',
          duration: 600,
        },

        exit: {
          type: 'fade',
          duration: 100,
        },
      },
    },

    // NEW SCREEN
    {
      type: 'screen',
      name: 'CustomTransitionDemo',
      component: CustomTransitionDemoScreen,
      options: {
        header: { visible: false },
      },
    },
  ],
};
