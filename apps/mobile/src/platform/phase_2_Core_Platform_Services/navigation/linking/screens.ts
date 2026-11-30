import {
  NavigationNode,
  NavigationTree,
} from '../models';

export type LinkingScreens = Record<
  string,
  string | {
    path?: string;
    screens?: LinkingScreens;
  }
>;

export function buildLinkingScreens(
  tree: NavigationTree,
): LinkingScreens {
  return buildNavigatorScreens(
    tree.root,
  );
}

function buildNavigatorScreens(
  navigator: NavigationTree['root'],
): LinkingScreens {
  const screens: LinkingScreens = {};

  navigator.children.forEach(
    (child: NavigationNode) => {
      if (child.type === 'screen') {
        screens[child.name] =
          child.path ?? child.name;

        return;
      }

      screens[child.navigator.name] = {
        screens: buildNavigatorScreens(
          child.navigator,
        ),
      };
    },
  );

  return screens;
}