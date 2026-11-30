jest.mock('../../screens/design-lab/MemoriesScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/design-lab/SendScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/design-lab/Feedback', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/MainNavigationScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/auth/AttendanceScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/auth/Calender', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/auth/PaymentScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../screens/design-lab/ProfileScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../drawer/HRMSDrawerContent', () => ({
  HRMSDrawerContent: () => null,
}));
jest.mock('../../../../IntroScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../../startup/SplashScreen', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../stacks/authStack', () => ({
  authStack: { name: 'AuthStack', type: 'stack', children: [] },
}));
jest.mock('../stacks/chatProfileStack', () => ({
  chatProfileStack: { name: 'ChatProfileStack', type: 'stack', children: [] },
}));

import { mainDrawerNavigator } from '../stacks/mainDrawerNavigator';
import { appNavigationRootTree } from '../appNavigationRootTree';
import { NavigationTreeValidator } from '../../../platform/phase_2_Core_Platform_Services/navigation/configuration/NavigationTreeValidator';

describe('mainDrawerNavigator', () => {
  it('hosts the tab navigator and exposes the HRMS drawer routes', () => {
    expect(mainDrawerNavigator.type).toBe('drawer');
    expect(mainDrawerNavigator.name).toBe('HRMSDrawer');
    expect(mainDrawerNavigator.drawerContent).toBeDefined();
    expect(mainDrawerNavigator.children[0]).toMatchObject({
      type: 'navigator',
      navigator: { name: 'MainTabs', type: 'tab' },
      options: { title: 'Home' },
    });

    expect(
      mainDrawerNavigator.children
        .filter(node => node.type === 'screen')
        .map(node => node.type === 'screen' ? node.options?.title : undefined),
    ).toEqual(['Attendance', 'Payments', 'Profile']);
  });

  it('keeps the drawer nested under the valid application stack root', () => {
    expect(appNavigationRootTree.root.type).toBe('stack');
    expect(
      appNavigationRootTree.root.children.some(
        node => node.type === 'navigator' && node.navigator === mainDrawerNavigator,
      ),
    ).toBe(true);
    expect(
      new NavigationTreeValidator().validate(appNavigationRootTree).valid,
    ).toBe(true);
  });
});
