
import type {
  TransitionDirection,
  TransitionEasing,
  TransitionMode,
  TransitionType,
} from './TransitionTypes';

import type { NavigatorType } from '../models/Navigator';
/**
 * Individual animation configuration.
 */
export interface TransitionAnimationConfig {
  enabled?: boolean;
  type?: TransitionType;
  direction?: TransitionDirection;
  duration?: number;
  delay?: number;
  easing?: TransitionEasing;
  opacity?: boolean;
}

/**
 * Complete screen transition configuration.
 */
export interface ScreenTransitionConfig {
  enabled?: boolean;

  /**
   * Animation used when entering a screen.
   */
  enter?: TransitionAnimationConfig;

  /**
   * Animation used when leaving a screen.
   */
  exit?: TransitionAnimationConfig;

  /**
   * How outgoing and incoming animations coordinate.
   */
  mode?: TransitionMode;

  /**
   * Whether this screen participates in
   * automatically coordinated transitions.
   */
  managed?: boolean;
}

/**
 * Reusable visual transition profile.
 *
 * Used by navigator definitions and screen definitions.
 */
export interface NavigatorTransitionProfile
  extends ScreenTransitionConfig {}

/**
 * Navigator-level transition configuration.
 */
export interface NavigatorTransitionConfig {
  enabled?: boolean;

  default?: ScreenTransitionConfig;

  /**
   * Optional transition for navigation within
   * this particular navigator.
   */
  navigation?: ScreenTransitionConfig;

  /**
   * Optional transition when leaving this navigator.
   */
  exit?: ScreenTransitionConfig;
}

/**
 * Global transition configuration.
 */
export interface NavigationTransitionConfig {
  enabled?: boolean;

  default?: ScreenTransitionConfig;

  stack?: NavigatorTransitionConfig;

  tab?: NavigatorTransitionConfig;

  drawer?: NavigatorTransitionConfig;

  modal?: NavigatorTransitionConfig;

  /**
   * Maximum duration to wait for a registered
   * screen animation controller.
   */
  registrationTimeout?: number;

  /**
   * Prevent multiple transitions from executing
   * simultaneously.
   */
  preventConcurrentTransitions?: boolean;
}

/**
 * Default global configuration.
 */
// export const DEFAULT_TRANSITION_CONFIG:
//   Required<NavigationTransitionConfig> = {

//     enabled: true,

//     default: {
//       enabled: true,

//       mode: 'sequential',

//       managed: true,

//       enter: {
//         enabled: true,
//         type: 'slide',
//         direction: 'up',
//         duration: 700,
//         delay: 0,
//         easing: 'cubicOut',
//         opacity: true,
//       },

//       exit: {
//         enabled: true,
//         type: 'slide',
//         direction: 'down',
//         duration: 500,
//         delay: 0,
//         easing: 'cubicIn',
//         opacity: true,
//       },
//     },

//     stack: {
//       enabled: true,
//     },

//     tab: {
//       enabled: true,

//       default: {
//         enabled: true,
//         mode: 'parallel',
//         managed: true,

//         enter: {
//           enabled: true,
//           type: 'fade',
//           duration: 250,
//           easing: 'easeOut',
//         },

//         exit: {
//           enabled: true,
//           type: 'fade',
//           duration: 200,
//           easing: 'easeIn',
//         },
//       },
//     },

//     drawer: {
//       enabled: true,
//     },

//     modal: {
//       enabled: true,
//     },

//     registrationTimeout: 3000,

//     preventConcurrentTransitions: true,
//   };

// Default Template

export const DEFAULT_TRANSITION_CONFIG: NavigationTransitionConfig = {
  default: {
    enabled: false,
    mode: 'sequential',
  },

  stack: {},
  tab: {},
  drawer: {},
  modal: {},

  registrationTimeout: 3000,
  preventConcurrentTransitions: true,
};

  /**
 * Merge multiple transition configurations.
 *
 * Later configurations override earlier configurations.
 * Enter and exit animation properties are merged independently.
 */
export function mergeTransitionConfigs(
  ...configs: Array<ScreenTransitionConfig | undefined>
): ScreenTransitionConfig {

  return configs.reduce<ScreenTransitionConfig>(
    (result, config) => {

      if (!config) {
        return result;
      }

      return {
        ...result,
        ...config,

        ...(result.enter || config.enter
          ? {
              enter: {
                ...result.enter,
                ...config.enter,
              },
            }
          : {}),

         ...(result.exit || config.exit
          ? {
              exit: {
                ...result.exit,
                ...config.exit,
              },
            }
          : {}),
      };
    },
    {},
  );
}

/**
 * Resolve the final transition configuration.
 *
 * Priority:
 * 1. Global defaults
 * 2. Navigator-type defaults
 * 3. Navigator-type navigation configuration
 * 4. Individual navigator defaults
 * 5. Individual navigator navigation configuration
 * 6. Individual navigator profile
 * 7. Screen-specific configuration
 *
 * Explicitly disabled parent configurations cannot
 * be re-enabled by child configurations.
 */
export function resolveTransitionConfig(
  globalConfig: NavigationTransitionConfig,
  navigatorType: NavigatorType,
  navigatorConfigs: Array<{
    config?: NavigatorTransitionConfig;
    profile?: NavigatorTransitionProfile;
  }> = [],
  screenConfig?: ScreenTransitionConfig,
): ScreenTransitionConfig {

  const typeConfig = globalConfig[navigatorType];

  const configs: ScreenTransitionConfig[] = [
    ...(globalConfig.default ? [globalConfig.default] : []),
    ...(typeConfig?.default ? [typeConfig.default] : []),
    ...(typeConfig?.navigation ? [typeConfig.navigation] : []),
  ];

  for (const item of navigatorConfigs) {
    if (item.config?.default) {
      configs.push(item.config.default);
    }

    if (item.config?.navigation) {
      configs.push(item.config.navigation);
    }

    if (item.profile) {
      configs.push(item.profile);
    }
  }

  if (screenConfig) {
    configs.push(screenConfig);
  }

  const resolved = mergeTransitionConfigs(...configs);

  const parentDisabled =
    globalConfig.enabled === false ||
    typeConfig?.enabled === false ||
    navigatorConfigs.some(item =>
      item.config?.enabled === false ||
      item.profile?.enabled === false
    );

  const screenDisabled =
    screenConfig?.enabled === false;

  const explicitlyEnabled =
    globalConfig.enabled === true ||
    globalConfig.default?.enabled === true ||
    typeConfig?.enabled === true ||
    typeConfig?.default?.enabled === true ||
    typeConfig?.navigation?.enabled === true ||
    navigatorConfigs.some(item =>
      item.config?.enabled === true ||
      item.config?.default?.enabled === true ||
      item.config?.navigation?.enabled === true ||
      item.profile?.enabled === true
    ) ||
    screenConfig?.enabled === true;

  resolved.enabled =
    explicitlyEnabled &&
    !parentDisabled &&
    !screenDisabled;

  return resolved;
}