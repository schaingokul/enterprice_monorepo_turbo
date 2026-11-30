import type { NavigationRouteTarget } from '../models/NavigationRequest';
import type { NavigationTree, Navigator, ScreenNode } from '../models';

/** Resolves globally unique route names to their nested navigator path. */
export class NavigationTargetResolver {
  resolve(
    trees: readonly NavigationTree[],
    routeName: string,
  ): NavigationRouteTarget | undefined {
    const candidates: NavigationRouteTarget[] = [];

    const addScreen = (
      screen: ScreenNode,
      owner: Navigator,
      parentRoutes: readonly string[],
    ): void => {
      if (screen.name === routeName) {
        candidates.push({
          routeNames: [...parentRoutes, screen.name],
          routeKind: 'screen',
          navigatorName: owner.name,
          navigatorType: owner.type,
        });
      }
    };

    const visit = (
      navigator: Navigator,
      parentRoutes: readonly string[],
    ): void => {
      for (const node of navigator.children) {
        if (node.type === 'screen') {
          addScreen(node, navigator, parentRoutes);
          node.subTabs?.forEach((subTab) =>
            addScreen(subTab, navigator, parentRoutes),
          );
          continue;
        }

        if (node.navigator.name === routeName) {
          candidates.push({
            routeNames: [...parentRoutes, node.navigator.name],
            routeKind: 'navigator',
            navigatorName: navigator.name,
            navigatorType: navigator.type,
          });
        }

        visit(node.navigator, [...parentRoutes, node.navigator.name]);
      }
    };

    trees.forEach((tree) => visit(tree.root, []));

    return candidates.length === 1 ? candidates[0] : undefined;
  }
}
