// import {
//   DEFAULT_TRANSITION_CONFIG,
//   type ScreenTransitionConfig,
// } from '../TransitionConfig';

// import type {
//   NavigatorType,
// } from '../../models/Navigator';

// import {
//   TransitionTreeRegistry,
// } from './TransitionTreeRegistry';

// import type {
//   TransitionNavigatorNode,
//   TransitionScreenNode,
// } from './TransitionTree';

// /**
//  * Resolves the final transition configuration for a screen.
//  *
//  * Configuration priority:
//  *
//  * 1. Global default
//  * 2. Application tree default
//  * 3. Navigator default
//  * 4. Screen-specific configuration
//  */
// export class TransitionTreeResolver {
//   constructor(
//     private readonly registry: TransitionTreeRegistry,
//   ) {}

//   /**
//    * Resolve transition configuration for a screen.
//    */
//   resolve(
//     treeName: string,
//     navigatorName: string,
//     navigatorType: NavigatorType,
//     screenName: string,
//   ): ScreenTransitionConfig {

//     // --------------------------------------------------
//     // 1. Get application transition tree
//     // --------------------------------------------------

//     const tree = this.registry.get(treeName);

//     if (!tree)  {
//       return {
//         ...DEFAULT_TRANSITION_CONFIG.default,
//       };
//     }

//     // --------------------------------------------------
//     // 2. Find navigator
//     // --------------------------------------------------

//     const navigator = this.findNavigator(
//       tree.navigators,
//       navigatorName,
//       navigatorType,
//     );

//     // --------------------------------------------------
//     // 3. Find screen
//     // --------------------------------------------------

//     const screen = navigator?.screens?.find(
//       (item: TransitionScreenNode) =>
//         item.name === screenName,
//     );

//     // --------------------------------------------------
//     // 4. Merge configurations
//     // --------------------------------------------------

//     const resolved = this.mergeConfigs(
//       DEFAULT_TRANSITION_CONFIG.default,
//       tree.default,
//       navigator?.default,
//       screen?.transition,
//     );

//     // --------------------------------------------------
//     // 5. Apply enabled/disabled hierarchy
//     // --------------------------------------------------

//     const isDisabled =
//       tree.enabled === false ||
//       navigator?.enabled === false ||
//       screen?.enabled === false;

//     if (isDisabled) {
//       return {
//         ...resolved,
//         enabled: false,
//       };
//     }

//     return resolved;
//   }

//   /**
//    * Recursively find a navigator by name and type.
//    */
//   private findNavigator(
//     navigators: TransitionNavigatorNode[],
//     name: string,
//     type: NavigatorType,
//   ): TransitionNavigatorNode | undefined {

//     for (const navigator of navigators) {

//       // Check current navigator.
//       if (
//         navigator.name === name &&
//         navigator.type === type
//       ) {
//         return navigator;
//       }

//       // Search nested navigators.
//       if (navigator.navigators?.length) {

//         const nested = this.findNavigator(
//           navigator.navigators,
//           name,
//           type,
//         );

//         if (nested) {
//           return nested;
//         }
//       }
//     }

//     return undefined;
//   }

//   /**
//    * Merge multiple transition configurations.
//    *
//    * Later configurations override earlier configurations.
//    * Nested enter and exit properties are merged independently.
//    */
//   private mergeConfigs(
//     ...configs: Array<ScreenTransitionConfig | undefined>
//   ): ScreenTransitionConfig {

//     return configs.reduce<ScreenTransitionConfig>(
//       (result, config) => {

//         if (!config) {
//           return result;
//         }

//         return {
//           ...result,
//           ...config,

//           enter: {
//             ...result.enter,
//             ...config.enter,
//           },

//           exit: {
//             ...result.exit,
//             ...config.exit,
//           },
//         };
//       },
//       {},
//     );
//   }
// }



//New 

// import type { NavigationTree } from '../../models/NavigationTree';
// import type { Navigator, NavigatorType } from '../../models/Navigator';
// import type {
//   NavigationNode,
//   ScreenNode,
// } from '../../models/NavigationNode';

// import {
//   DEFAULT_TRANSITION_CONFIG,
//   mergeTransitionConfigs,
//   type ScreenTransitionConfig,
// } from '../TransitionConfig';

// /**
//  * Result of locating a navigator and its requested screen.
//  */
// interface ResolvedNavigator {
//   navigator: Navigator;
//   screen?: ScreenNode;
// }

// /**
//  * Resolves transition configuration directly from
//  * the application's NavigationTree.
//  *
//  * NavigationTree is the single source of truth.
//  *
//  * Configuration priority:
//  *
//  * 1. Global defaults (disabled by default)
//  * 2. Navigator-specific transition
//  * 3. Screen-specific transition
//  */
// export class TransitionTreeResolver {
//   constructor(
//     private readonly tree: NavigationTree,
//   ) {}

//   /**
//    * Resolve the transition configuration for a screen.
//    */
//   resolve(
//     navigatorName: string,
//     navigatorType: NavigatorType,
//     screenName: string,
//   ): ScreenTransitionConfig {
//     const resolvedNavigator = this.findNavigator(
//       this.tree.root,
//       navigatorName,
//       navigatorType,
//       screenName,
//     );

//     // No matching navigator: normal navigation.
//     if (!resolvedNavigator) {
//       return this.getDisabledConfig();
//     }

//     const { navigator, screen } = resolvedNavigator;

//     // Merge global fallback, navigator and screen settings.
//     const resolved = mergeTransitionConfigs(
//       DEFAULT_TRANSITION_CONFIG.default,
//       navigator.transition,
//       screen?.transition,
//     );

//     // Global configuration is opt-in.
//     // An individual navigator or screen can explicitly enable itself.
//     const explicitlyEnabled =
//       navigator.transition?.enabled === true ||
//       screen?.transition?.enabled === true;

//     // Explicitly disabled navigator or screen takes precedence.
//     const explicitlyDisabled =
//       navigator.transition?.enabled === false ||
//       screen?.transition?.enabled === false;

//     resolved.enabled =
//       explicitlyEnabled && !explicitlyDisabled;

//     return resolved;
//   }

//   /**
//    * Recursively locate the requested navigator and screen.
//    */
//   private findNavigator(
//     currentNavigator: Navigator,
//     targetName: string,
//     targetType: NavigatorType,
//     screenName: string,
//   ): ResolvedNavigator | undefined {
//     // Check whether this is the requested navigator.
//     if (
//       currentNavigator.name === targetName &&
//       currentNavigator.type === targetType
//     ) {
//       const screen = this.findScreen(
//         currentNavigator.children,
//         screenName,
//       );

//       return {
//         navigator: currentNavigator,
//         screen,
//       };
//     }

//     // Search nested navigators.
//     for (const node of currentNavigator.children) {
//       if (node.type !== 'navigator') {
//         continue;
//       }

//       const result = this.findNavigator(
//         node.navigator,
//         targetName,
//         targetType,
//         screenName,
//       );

//       if (result) {
//         return result;
//       }
//     }

//     return undefined;
//   }

//   /**
//    * Find a screen inside the navigator's children.
//    */
//   private findScreen(
//     children: NavigationNode[],
//     screenName: string,
//   ): ScreenNode | undefined {
//     for (const node of children) {
//       if (
//         node.type === 'screen' &&
//         node.name === screenName
//       ) {
//         return node;
//       }

//       // Search legacy subTabs as well.
//       if (node.type === 'screen' && node.subTabs?.length) {
//         const subTab = node.subTabs.find(
//           item => item.name === screenName,
//         );

//         if (subTab) {
//           return subTab;
//         }
//       }
//     }

//     return undefined;
//   }

//   /**
//    * Return a disabled configuration.
//    */
//   private getDisabledConfig(): ScreenTransitionConfig {
//     return {
//       ...DEFAULT_TRANSITION_CONFIG.default,
//       enabled: false,
//     };
//   }
// }



// NEW NEW
import type {
  NavigationTreeRegistry,
} from '../../registry/NavigationTreeRegistry';

import type {
  Navigator,
  NavigatorType,
} from '../../models/Navigator';

import type {
  NavigationNode,
  ScreenNode,
} from '../../models/NavigationNode';

import {
  DEFAULT_TRANSITION_CONFIG,
  resolveTransitionConfig,
  type NavigationTransitionConfig,
  type ScreenTransitionConfig,
} from '../TransitionConfig';

interface ResolvedNavigator {
  navigator: Navigator;
  screen: ScreenNode;
  ancestors: Navigator[];
}

export class TransitionTreeResolver {
  constructor(
    private readonly treeRegistry: NavigationTreeRegistry,
    private readonly globalConfig: NavigationTransitionConfig =
      DEFAULT_TRANSITION_CONFIG,
  ) {}

  /**
   * Resolve transition configuration for a screen.
   */
  resolve(
    treeName: string,
    navigatorName: string,
    navigatorType: NavigatorType,
    screenName: string,
  ): ScreenTransitionConfig {

    const tree = this.treeRegistry.getTree(treeName);

    if (!tree) {
      return this.getDisabledConfig();
    }

    const resolved = this.findNavigator(
      tree.root,
      navigatorName,
      navigatorType,
      screenName,
    );

    if (!resolved) {
      return this.getDisabledConfig();
    }

    const {
      navigator,
      screen,
      ancestors,
    } = resolved;

    // Build the navigator configuration chain.
    // Ancestors are already ordered root-to-child.

    const navigatorConfigs = [
      ...ancestors,
      navigator,
    ].map(item => ({
      profile: item.transition,
    }));

    return resolveTransitionConfig(
      this.globalConfig,
      navigatorType,
      navigatorConfigs,
      screen.transition,
    );
  }

  /**
   * Recursively find the navigator and its screen.
   */
  private findNavigator(
    currentNavigator: Navigator,
    targetName: string,
    targetType: NavigatorType,
    screenName: string,
    ancestors: Navigator[] = [],
  ): ResolvedNavigator | undefined {

    if (
      currentNavigator.name === targetName &&
      currentNavigator.type === targetType
    ) {
      const screen = this.findScreen(
        currentNavigator.children,
        screenName,
      );

      if (!screen) {
        return undefined;
      }

      return {
        navigator: currentNavigator,
        screen,
        ancestors,
      };
    }

    for (const node of currentNavigator.children) {
      if (node.type !== 'navigator') {
        continue;
      }

      const result = this.findNavigator(
        node.navigator,
        targetName,
        targetType,
        screenName,
        [...ancestors, currentNavigator],
      );

      if (result) {
        return result;
      }
    }

    return undefined;
  }

  /**
   * Find a direct screen or a legacy nested subTab.
   */
  private findScreen(
    children: readonly NavigationNode[],
    screenName: string,
  ): ScreenNode | undefined {

    for (const node of children) {
      if (node.type !== 'screen') {
        continue;
      }

      if (node.name === screenName) {
        return node;
      }

      if (node.subTabs?.length) {
        const subTab = this.findScreen(
          node.subTabs,
          screenName,
        );

        if (subTab) {
          return subTab;
        }
      }
    }

    return undefined;
  }

  /**
   * Return a disabled configuration.
   */
  private getDisabledConfig(): ScreenTransitionConfig {
    return {
      ...DEFAULT_TRANSITION_CONFIG.default,
      enabled: false,
    };
  }
}
