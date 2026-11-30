import WelcomeScreen from '../../../IntroScreen';
import type {
  NavigationTree,
} from '../../platform/phase_2_Core_Platform_Services/navigation/models';
import SplashScreen from '../../startup/SplashScreen';
import AttendanceScreen from '../screens/auth/AttendanceScreen';
import { AppNavigationPolicies } from './policies';
import { authStack } from './stacks/authStack';
import { mainDrawerNavigator } from './stacks/mainDrawerNavigator';
import { chatProfileStack } from './stacks/chatProfileStack';


export const appNavigationRootTree: NavigationTree = {
  root: {

    name: 'HRMSRoot',
    type: 'stack',
    options: {
        header: {
          visible: false,
        },
      },
    children: [
      {
        name: 'Splash',
        type: 'screen',
        component: SplashScreen,
        options: {
          header: {
            visible: false,
          },
        },
        policy: AppNavigationPolicies.Splash,
      },
      {
        name: 'Welcome',
        type: 'screen',
        component: WelcomeScreen,
        
        policy: AppNavigationPolicies.Welcome,
      },
      {
        type: 'navigator',
        navigator: authStack,
        options: {
          header: {
            visible: false,
            },
        },
      },
      {
        type: 'navigator',
        navigator: mainDrawerNavigator,
      },
      {
        type: 'navigator',
        navigator: {
          name: 'AttendanceModal',
          type: 'modal',
          options: {
            header: { visible: false },
          },
          children: [
            {
              type: 'screen',
              name: 'AttendanceModalScreen',
              component: AttendanceScreen,
              options: {
                title: 'Attendance',
                modal: {
                  presentation: 'modal',
                  animation: 'slide_from_bottom',
                  gestureEnabled: true,
                },
              },
            },
          ],
        },
        options: {
          header: { visible: false },
        },
      },
      // Chat and Profile test navigator
      {
        type: 'navigator',
        navigator: chatProfileStack,
        options: {
          header: {visible: false},
        },
      },
    ],

  },

};
