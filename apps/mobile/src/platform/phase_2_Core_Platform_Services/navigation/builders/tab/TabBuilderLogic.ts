import type { Dispatch, SetStateAction } from 'react';

import type { NavigationNode, Navigator, ScreenNode } from '../../models';
import type { TabBarItem } from '../../../../shared/components/navigation/TabBar/TabBar.types';

export type TabSubMenuState = Dispatch<SetStateAction<TabBarItem[] | null>>;

export const getRootTabRouteNames = (
  children: readonly NavigationNode[],
): Set<string> => {
  const names = new Set<string>();

  children.forEach((child) => {
    names.add(child.type === 'screen' ? child.name : child.navigator.name);
  });

  return names;
};

export const getTabBarVisibility = (
  navigator: Navigator,
  routeName: string,
): boolean => {
  if (navigator.tabBar?.visible === false) {
    return false;
  }

  for (const node of navigator.children) {
    if (node.type !== 'screen') {
      continue;
    }

    if (node.name === routeName) {
      return node.options?.tabBar?.visible ?? true;
    }

    if (node.subTabs?.some((subTab) => subTab.name === routeName)) {
      return true;
    }
  }

  const child = navigator.children.find((node) =>
    node.type === 'screen'
      ? node.name === routeName
      : node.navigator.name === routeName,
  );

  if (!child) {
    return true;
  }

  const options = child.type === 'screen'
    ? child.options
    : child.navigator.options;

  return options?.tabBar?.visible ?? true;
};

export const filterTabBarItems = (
  tabs: readonly TabBarItem[],
  rootRouteNames: ReadonlySet<string>,
  activeSubMenu: readonly TabBarItem[] | null,
): TabBarItem[] => tabs.filter((tab) =>
  rootRouteNames.has(tab.key) ||
  tab.key === 'back_to_main' ||
  Boolean(activeSubMenu?.some((subTab) => subTab.key === tab.key)),
);

interface CustomTabPressContext {
  readonly navigator: Navigator;
  readonly navigate: (routeName: string) => void;
  readonly activeSubMenu: readonly TabBarItem[] | null;
  readonly setActiveSubMenu: TabSubMenuState;
}

/** Preserves the app's existing nested-tab behavior in one focused handler. */
export const handleCustomTabPress = (
  tab: TabBarItem,
  context: CustomTabPressContext,
): boolean => {
  const { navigator, navigate, activeSubMenu, setActiveSubMenu } = context;

  if (tab.key === 'back_to_main') {
    setActiveSubMenu(null);

    const firstChild = navigator.children.find(
      (child) => child.type === 'screen' || child.type === 'navigator',
    );
    const targetName = firstChild
      ? firstChild.type === 'screen'
        ? firstChild.name
        : firstChild.navigator.name
      : 'Home';

    navigate(targetName);
    return true;
  }

  const isSubTab = navigator.children.some(
    (child) => child.type === 'screen' &&
      child.subTabs?.some((subTab) =>
        subTab.name === tab.key && subTab.name !== 'back_to_main',
      ),
  );

  if (isSubTab) {
    navigate(tab.key);
    return true;
  }

  const targetChild = navigator.children.find(
    (child): child is ScreenNode =>
      child.type === 'screen' && child.name === tab.key,
  );

  if (targetChild?.subTabs?.length) {
    const subMenu: TabBarItem[] = targetChild.subTabs.map((subTab) => ({
      key: subTab.name,
      label: subTab.name === 'back_to_main'
        ? 'Back'
        : subTab.options?.title ?? subTab.name,
    }));

    setActiveSubMenu(subMenu);

    const firstSubTab = targetChild.subTabs.find(
      (subTab) => subTab.name !== 'back_to_main',
    );

    if (firstSubTab) {
      navigate(firstSubTab.name);
    }

    return true;
  }

  if (activeSubMenu) {
    setActiveSubMenu(null);
  }

  return false;
};

