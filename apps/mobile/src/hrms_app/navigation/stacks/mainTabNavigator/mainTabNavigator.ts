// import HomeScreen from '../../../screens/HomeScreen';
import MemoriesScreen from '../../../screens/design-lab/MemoriesScreen';
import SendScreen from '../../../screens/design-lab/SendScreen';
import FeedbackScreen from '../../../screens/design-lab/Feedback';

import type { Navigator } from '../../../../platform/phase_2_Core_Platform_Services/navigation/models';
import MainNavigationScreen from '../../../screens/MainNavigationScreen';
import CalendarScreen from '../../../screens/auth/Calender';
import AttendanceScreen from '../../../screens/auth/AttendanceScreen';

export const mainTabNavigator: Navigator = {
  name: 'MainTabs',
  type: 'tab',

  tabBar: { visible: false, },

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
      name: 'Memories',
      type: 'screen',
      component: MemoriesScreen,

      options: {
        header: { visible: false, },
        tabBar: { visible: true, },
      },
      subTabs: [
       { type: 'screen', name: 'back_to_main', component: MemoriesScreen, options: { title: '<' } },
        { type: 'screen', name: 'Calendar', component: MemoriesScreen, options: { title: 'Album' } },
        { type: 'screen', name: 'Attedance', component: AttendanceScreen, options: { title: 'Attendance' } },
        { type: 'screen', name: 'Library', component: SendScreen, options: { title: 'Library' } },
      ],
    },

    {
      name: 'Send',
      type: 'screen',
      component: SendScreen,

      options: {
        header: { visible: false, },
        tabBar: { visible: true, },
      },
    },

    {
      name: 'Feedback',
      type: 'screen',
      component: FeedbackScreen,

      options: {
       header: { visible: false, },
        tabBar: { visible: true, },
      },
    },
    
  ],
};