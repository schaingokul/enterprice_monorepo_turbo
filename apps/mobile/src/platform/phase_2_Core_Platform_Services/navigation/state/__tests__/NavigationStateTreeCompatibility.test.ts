import type { NavigationTree } from '../../models';

import {
  isNavigationStateCompatibleWithTree,
} from '../NavigationStateTreeCompatibility';

const tree = {
  root: {
    name: 'Root',
    type: 'stack',
    children: [
      { type: 'screen', name: 'Home', component: () => null },
      {
        type: 'navigator',
        navigator: {
          name: 'Profile',
          type: 'stack',
          children: [
            { type: 'screen', name: 'ProfileDetails', component: () => null },
          ],
        },
      },
    ],
  },
} as NavigationTree;

describe('isNavigationStateCompatibleWithTree', () => {
  it('accepts saved routes that exist in the current tree', () => {
    expect(
      isNavigationStateCompatibleWithTree(
        {
          index: 1,
          routeNames: ['Home', 'Profile'],
          routes: [
            { name: 'Home' },
            {
              name: 'Profile',
              state: {
                index: 0,
                routeNames: ['ProfileDetails'],
                routes: [{ name: 'ProfileDetails' }],
              },
            },
          ],
        },
        tree,
      ),
    ).toBe(true);
  });

  it('rejects removed routes and invalid nested state', () => {
    expect(
      isNavigationStateCompatibleWithTree(
        { routes: [{ name: 'RemovedScreen' }] },
        tree,
      ),
    ).toBe(false);

    expect(
      isNavigationStateCompatibleWithTree(
        {
          routes: [
            {
              name: 'Profile',
              state: { routes: [{ name: 'RemovedProfileScreen' }] },
            },
          ],
        },
        tree,
      ),
    ).toBe(false);
  });
});
