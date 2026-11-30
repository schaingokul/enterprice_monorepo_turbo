
import {
  Navigator,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/models';

import ClientLoginScreen2 from '../../screens/auth/CreateAccount2';
import ClientLoginScreen1 from '../../screens/auth/CreateAccount1';
import Dashboard from '../../screens/auth/Dashboard';
import ProjectDetails from '../../screens/auth/ProjectDetail';
import CalendarScreen from '../../screens/auth/Calender';
import InspoBoardScreen from '../../screens/auth/InspoData';
import InspoBoardScreen2 from '../../screens/auth/InspoData2';
import MainNavigationScreen from '../../screens/MainNavigationScreen';
import FindCoursesScreen from '../../screens/auth/FindUI2Screen';
import PaymentsScreen from '../../screens/auth/PaymentScreen';
import { TabCard } from '../../screens/auth/TabCards';
import AttendanceScreen from '../../screens/auth/AttendanceScreen';
import AttedanceList from '../../screens/auth/AttedanceList';
import MasterCleanScreen from '../../screens/design-lab/MasterCleanScreen';


export const authStack: Navigator = {
  type: 'stack',
  name: 'AuthStack',
  children: [
    {
      type: 'screen',
      name: 'ClientLogin',
      component: ClientLoginScreen2,
      options: {
        header: {
          visible: false,
          // component: ClientHeader,
          
        },
        title: 'Client Login',
      },
    },

    {
      type: 'screen',
      name: 'userLogin',
      component: ClientLoginScreen1,
    },
    {
      type: 'screen',
      name: 'dashboard',
      component: Dashboard,
    },
    {
      type: 'screen',
      name: 'projectdetail',
      component: ProjectDetails,
    },
    {
      type: 'screen',
      name: 'calender',
      component: CalendarScreen,
    },
     {
      type: 'screen',
      name: 'inspo',
      component: InspoBoardScreen,
    },
    {
      type: 'screen',
      name: 'inspo2',
      component: InspoBoardScreen2,
    },
    {
      type: 'screen',
      name: 'paymentScreen',
      component: PaymentsScreen,
    },
    {
      type: 'screen',
      name: 'attendance',
      component: AttendanceScreen,
    },
     {
      type: 'screen',
      name: 'attedanceList',
      component: AttedanceList,
    },
    {
      type: 'screen',
      name: 'tabscreen',
      component: TabCard,
    },
     {
      type: 'screen',
      name: 'masterclean',
      component: MasterCleanScreen,
    },
    
  ],
};