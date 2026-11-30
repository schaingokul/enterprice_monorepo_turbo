jest.mock('../../services/NavigationRef', () => ({
  navigationRef: {
    isReady: jest.fn(),
    navigate: jest.fn(),
    dispatch: jest.fn(),
    getRootState: jest.fn(),
    getCurrentRoute: jest.fn(),
  },
}));

import type { NavigationState } from '@react-navigation/native';
import { navigationRef } from '../../services/NavigationRef';
import { ReactNavigationAdapter } from '../ReactNavigationAdapter';
import type { NavigationRouteTarget } from '../../models/NavigationRequest';
import type { NavigationTree } from '../../models';

const ref = navigationRef as unknown as {
  isReady: jest.Mock;
  navigate: jest.Mock;
  dispatch: jest.Mock;
  getRootState: jest.Mock;
  getCurrentRoute: jest.Mock;
};

const tree: NavigationTree = {
  root: { type: 'stack', name: 'Root', children: [] },
};

describe('ReactNavigationAdapter nested route actions', () => {
  let adapter: ReactNavigationAdapter;

  beforeEach(async () => {
    jest.clearAllMocks();
    ref.isReady.mockReturnValue(true);
    ref.getCurrentRoute.mockReturnValue({ name: 'Home' });
    adapter = new ReactNavigationAdapter();
    await adapter.initialize(tree);
    adapter.setReady(true);
  });

  it('builds a nested React Navigation target from the resolved route path', async () => {
    const target: NavigationRouteTarget = {
      routeNames: ['HRMSDrawer', 'MainTabs', 'Home'],
      routeKind: 'screen',
      navigatorName: 'MainTabs',
      navigatorType: 'tab',
    };

    await adapter.navigate('Home', { section: 'today' }, target);

    expect(ref.navigate).toHaveBeenCalledWith('HRMSDrawer', {
      screen: 'MainTabs',
      params: {
        screen: 'Home',
        params: { section: 'today' },
      },
    });
  });

  it('dispatches a drawer jump to the owning drawer state', async () => {
    const drawerState = {
      key: 'drawer-state-key',
      type: 'drawer',
      index: 0,
      routeNames: ['MainTabs', 'DrawerAttendance'],
      routes: [
        { key: 'tabs-key', name: 'MainTabs' },
        { key: 'attendance-key', name: 'DrawerAttendance' },
      ],
    } as unknown as NavigationState;
    ref.getRootState.mockReturnValue({
      key: 'root-state-key',
      type: 'stack',
      index: 0,
      routeNames: ['HRMSDrawer'],
      routes: [{ key: 'drawer-route-key', name: 'HRMSDrawer', state: drawerState }],
    } as unknown as NavigationState);

    const target: NavigationRouteTarget = {
      routeNames: ['HRMSDrawer', 'DrawerAttendance'],
      routeKind: 'screen',
      navigatorName: 'HRMSDrawer',
      navigatorType: 'drawer',
    };

    await adapter.jumpTo('DrawerAttendance', undefined, target);

    expect(ref.dispatch).toHaveBeenCalledWith(expect.objectContaining({
      target: 'drawer-state-key',
      payload: expect.objectContaining({ name: 'DrawerAttendance' }),
    }));
  });
});
