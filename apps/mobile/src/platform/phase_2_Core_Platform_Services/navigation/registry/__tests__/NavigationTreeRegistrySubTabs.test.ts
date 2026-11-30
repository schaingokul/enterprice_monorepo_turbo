import type { NavigationTree } from '../../models';
import { NavigationTreeRegistry } from '../NavigationTreeRegistry';
import { DefaultNavigationRegistry } from '../NavigationRegistry';
import { DefaultNavigatorRegistry } from '../NavigatorRegistry';
import { DefaultScreenRegistry } from '../ScreenRegistry';

describe('NavigationTreeRegistry legacy subTabs', () => {
  it('registers and removes nested tab screen definitions with their parent tree', () => {
    const screens = new DefaultScreenRegistry();
    const navigators = new DefaultNavigatorRegistry();
    const routes = new DefaultNavigationRegistry(screens);
    const registry = new NavigationTreeRegistry(screens, navigators, routes);
    const subTab = {
      type: 'screen' as const,
      name: 'ReportList',
      component: () => null,
    };
    const createTree = (subTabs: typeof subTab[] = []): NavigationTree => ({
      root: {
        type: 'stack',
        name: 'Root',
        children: [
          {
            type: 'screen',
            name: 'Reports',
            component: () => null,
            subTabs,
          },
        ],
      },
    });

    const initialTree = createTree([subTab]);
    registry.registerTree(initialTree);

    expect(routes.get('ReportList')).toEqual(subTab);

    registry.replaceTree(createTree(), initialTree);

    expect(routes.has('ReportList')).toBe(false);
  });
});
