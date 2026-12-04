import type { Navigator } from '../../../models';
import type { TabBarItem } from '../../../../../shared/components/navigation/TabBar/TabBar.types';
import {
  filterTabBarItems,
  getSubMenuForRoute,
  getRootTabRouteNames,
  getTabBarVisibility,
  handleCustomTabPress,
} from '../TabBuilderLogic';

const screen = (name: string, options?: { tabBar?: { visible?: boolean } }) => ({
  type: 'screen' as const,
  name,
  component: () => null,
  options,
});

const createTabNavigator = (children: Navigator['children']): Navigator => ({
  type: 'tab',
  name: 'MainTabs',
  children,
});

describe('TabBuilderLogic', () => {
  it('lists direct screen and nested navigator route names', () => {
    const navigator = createTabNavigator([
      screen('Home'),
      {
        type: 'navigator',
        navigator: { type: 'stack', name: 'Reports', children: [] },
      },
    ]);

    expect([...getRootTabRouteNames(navigator.children)]).toEqual(['Home', 'Reports']);
  });

  it('resolves configured tab visibility and defaults unknown routes to visible', () => {
    const navigator = createTabNavigator([
      screen('Home', { tabBar: { visible: false } }),
    ]);

    expect(getTabBarVisibility(navigator, 'Home')).toBe(false);
    expect(getTabBarVisibility(navigator, 'Unknown')).toBe(true);
  });

  it('keeps root tabs and active submenu entries while filtering other routes', () => {
    const tabs: TabBarItem[] = [
      { key: 'Home', label: 'Home' },
      { key: 'Other', label: 'Other' },
      { key: 'ReportList', label: 'Reports' },
      { key: 'back_to_main', label: 'Back' },
    ];

    expect(filterTabBarItems(
      tabs,
      new Set(['Home']),
      [{ key: 'ReportList', label: 'Reports' }],
    )).toEqual([tabs[0], tabs[2], tabs[3]]);
  });

  it('resolves a parent screen submenu when the parent or one of its child routes is active', () => {
    const navigator = createTabNavigator([
      {
        ...screen('Reports'),
        subTabs: [
          { type: 'screen', name: 'back_to_main', component: () => null, options: { title: '<' } },
          { type: 'screen', name: 'ReportList', component: () => null, options: { title: 'Report list' } },
        ],
      },
    ]);

    expect(getSubMenuForRoute(navigator, 'Reports')).toEqual([
      { key: 'back_to_main', label: 'Back' },
      { key: 'ReportList', label: 'Report list' },
    ]);
    expect(getSubMenuForRoute(navigator, 'ReportList')).toEqual([
      { key: 'back_to_main', label: 'Back' },
      { key: 'ReportList', label: 'Report list' },
    ]);
    expect(getSubMenuForRoute(navigator, 'Home')).toBeNull();
  });

  it('opens the first child route when a parent tab with a submenu is pressed', () => {
    const navigator = createTabNavigator([
      {
        ...screen('Reports'),
        subTabs: [
          { type: 'screen', name: 'back_to_main', component: () => null, options: { title: '<' } },
          { type: 'screen', name: 'ReportList', component: () => null, options: { title: 'Report list' } },
        ],
      },
    ]);
    const navigate = jest.fn();
    const setActiveSubMenu = jest.fn();

    const handled = handleCustomTabPress(
      { key: 'Reports', label: 'Reports' },
      {
        navigator,
        currentRouteName: 'Home',
        navigate,
        setActiveSubMenu,
      },
    );

    expect(handled).toBe(true);
    expect(setActiveSubMenu).toHaveBeenCalledWith({
      parentRouteName: 'Reports',
      originRouteName: 'Home',
      items: [
        { key: 'back_to_main', label: 'Back' },
        { key: 'ReportList', label: 'Report list' },
      ],
    });
    expect(navigate).toHaveBeenCalledWith('ReportList');
  });
});
