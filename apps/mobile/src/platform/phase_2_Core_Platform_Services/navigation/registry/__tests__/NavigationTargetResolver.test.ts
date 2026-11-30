import type { NavigationTree } from '../../models';
import { NavigationTargetResolver } from '../NavigationTargetResolver';

const Home = () => null;
const Attendance = () => null;

const tree: NavigationTree = {
  root: {
    type: 'stack',
    name: 'HRMSRoot',
    children: [
      {
        type: 'navigator',
        navigator: {
          type: 'drawer',
          name: 'HRMSDrawer',
          children: [
            {
              type: 'screen',
              name: 'DrawerAttendance',
              component: Attendance,
            },
            {
              type: 'navigator',
              navigator: {
                type: 'tab',
                name: 'MainTabs',
                children: [
                  { type: 'screen', name: 'Home', component: Home },
                ],
              },
            },
          ],
        },
      },
    ],
  },
};

describe('NavigationTargetResolver', () => {
  const resolver = new NavigationTargetResolver();

  it('resolves the complete path to a nested tab screen', () => {
    expect(resolver.resolve([tree], 'Home')).toEqual({
      routeNames: ['HRMSDrawer', 'MainTabs', 'Home'],
      routeKind: 'screen',
      navigatorName: 'MainTabs',
      navigatorType: 'tab',
    });
  });

  it('identifies drawer-owned screen and navigator routes for jumpTo', () => {
    expect(resolver.resolve([tree], 'DrawerAttendance')).toMatchObject({
      routeNames: ['HRMSDrawer', 'DrawerAttendance'],
      routeKind: 'screen',
      navigatorName: 'HRMSDrawer',
      navigatorType: 'drawer',
    });

    expect(resolver.resolve([tree], 'MainTabs')).toMatchObject({
      routeNames: ['HRMSDrawer', 'MainTabs'],
      routeKind: 'navigator',
      navigatorName: 'HRMSDrawer',
      navigatorType: 'drawer',
    });
  });

  it('refuses ambiguous names across registered trees', () => {
    expect(resolver.resolve([tree, tree], 'Home')).toBeUndefined();
  });
});
