import type { Navigator } from '../../../platform/phase_2_Core_Platform_Services/navigation/models';
import AttendanceScreen from '../../screens/auth/AttendanceScreen';
import PaymentsScreen from '../../screens/auth/PaymentScreen';
import ProfileScreen from '../../screens/design-lab/ProfileScreen';
import HelpAssistantScreen from '../../screens/HelpAssistantScreen';
import { HRMSDrawerContent } from '../drawer/HRMSDrawerContent';
import { mainTabNavigator } from './mainTabNavigator/mainTabNavigator';

/** HRMS workspace drawer; its first entry hosts the shared tab navigation. */
export const mainDrawerNavigator: Navigator = {
  name: 'HRMSDrawer',
  type: 'drawer',
  drawerWidth: 300,
  options: {
    header: { visible: false },
  },
  drawerContent: HRMSDrawerContent,
  children: [
    {
      type: 'navigator',
      navigator: mainTabNavigator,
      options: {
        title: 'Home',
        header: { visible: false },
      },
    },
    {
      type: 'screen',
      name: 'DrawerAttendance',
      component: AttendanceScreen,
      options: { title: 'Attendance' },
    },
    {
      type: 'screen',
      name: 'DrawerPayments',
      component: PaymentsScreen,
      options: { title: 'Payments' },
    },
    {
      type: 'screen',
      name: 'DrawerProfile',
      component: ProfileScreen,
      options: { title: 'Profile' },
    },
     {
      type: 'screen',
      name: 'HelpAssistant',
      component: HelpAssistantScreen,
      options: { title: 'Profile' },
    },
  ],
};


//
