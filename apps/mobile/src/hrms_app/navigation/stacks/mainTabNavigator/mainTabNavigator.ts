// import HomeScreen from '../../../screens/HomeScreen';
import MemoriesScreen from '../../../screens/design-lab/MemoriesScreen';
import SendScreen from '../../../screens/design-lab/SendScreen';
import FeedbackScreen from '../../../screens/design-lab/Feedback';

import type { Navigator } from '../../../../platform/phase_2_Core_Platform_Services/navigation/models';
import MainNavigationScreen from '../../../screens/MainNavigationScreen';
import AttendanceScreen from '../../../screens/auth/AttendanceScreen';
import { RequestDashboardScreen } from '../../../screens/request/RequestDashboard';
import DashboardScreen3 from '../../../screens/design-lab/DashboardScreen3';
import DashboardScreen4 from '../../../screens/design-lab/DashboardScreen4';
import EmployeeWelcomeHeader from '../../../screens/design-lab/EmployeeWelcomeHeader';
import EmployeeCelebrationsScreen from '../../../screens/design-lab/EmployeeCelebrationsScreen';
import KoreanFoodScreen from '../../../screens/design-lab/KoreanFoodScreen';

export const mainTabNavigator: Navigator = {
  name: 'MainTabs',
  type: 'tab',

  tabBar: { visible: true, presentation: 'custom', mode: 'floating' },

  children: [
  {
      name: 'Home',
      type: 'screen',
      component: MainNavigationScreen,
       options: {
        header: { visible: false, },
        tabBar: { visible: true, },
      },
    },

    {
      name: 'Request',
      type: 'screen',
      component: RequestDashboardScreen,

      options: {
        header: { visible: false, },
        tabBar: { visible: true, },
      },
      subTabs: [
       { type: 'screen', name: 'back_to_main', component: RequestDashboardScreen, options: { title: '<' } },
        { type: 'screen', name: 'Calendar', component: RequestDashboardScreen, options: { title: 'Request' } },
        // { type: 'screen', name: 'Attedance', component: AttendanceScreen, options: { title: 'Attendance' } },
        // { type: 'screen', name: 'Library', component: SendScreen, options: { title: 'Library' } },
      ],
    },

    {
      name: 'Send',
      type: 'screen',
      component: KoreanFoodScreen,

      options: {
        header: { visible: false, },
        tabBar: { visible: true, },
      },
    },

    // {
    //   name: 'Feedback',
    //   type: 'screen',
    //   component: FeedbackScreen,

    //   options: {
    //    header: { visible: false, },
    //     tabBar: { visible: true, },
    //   },
    // },

  ],
};
