// import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

// /**
//  * ============================================================
//  * Tab Item
//  * ============================================================
//  */

// export interface TabBarItem {
//   /**
//    * Unique identifier for the tab.
//    */
//   key: string;

//   /**
//    * Text displayed below/alongside the icon.
//    */
//   label?: string;

//   /**
//    * Icon displayed when the tab is inactive.
//    *
//    * Can be a React element or a custom renderer.
//    */
//   icon?: React.ReactNode;

//   /**
//    * Icon displayed when the tab is active.
//    *
//    * Falls back to `icon` when not provided.
//    */
//   activeIcon?: React.ReactNode;

//   /**
//    * Notification badge.
//    *
//    * Examples:
//    *  - 5
//    *  - "99+"
//    *  - true
//    */
//   badge?: number | string | boolean;

//   /**
//    * Disable interaction with this tab.
//    */
//   disabled?: boolean;

//   /**
//    * Accessibility label for this tab.
//    */
//   accessibilityLabel?: string;

//   /**
//    * Accessibility hint for this tab.
//    */
//   accessibilityHint?: string;

//   /**
//    * Test identifier.
//    */
//   testID?: string;

//   /**
//    * Optional metadata for application use.
//    *
//    * TabBar does not interpret this data.
//    */
//   metadata?: Record<string, unknown>;
// }

// /**
//  * ============================================================
//  * Position
//  * ============================================================
//  */

// export type TabBarPosition =
//   | 'top'
//   | 'bottom';

// /**
//  * ============================================================
//  * Layout Mode
//  * ============================================================
//  */

// export type TabBarMode =
//   | 'fixed'
//   | 'floating';

// /**
//  * ============================================================
//  * Animation
//  * ============================================================
//  */

// export type TabBarAnimationType =
//   | 'slide'
//   | 'fade'
//   | 'scale';

// export interface TabBarAnimationConfig {
//   /**
//    * Enable/disable TabBar animations.
//    *
//    * Default: true
//    */
//   enabled?: boolean;

//   /**
//    * Animation type.
//    *
//    * Default: 'slide'
//    */
//   type?: TabBarAnimationType;

//   /**
//    * Animation duration in milliseconds.
//    *
//    * Default: 250
//    */
//   duration?: number;
// }

// /**
//  * ============================================================
//  * Scroll Behavior
//  * ============================================================
//  */

// export interface TabBarScrollConfig {
//   /**
//    * Enable scroll-based visibility behavior.
//    *
//    * Default: false
//    */
//   enabled?: boolean;

//   /**
//    * Hide TabBar when content scrolls.
//    *
//    * Default: false
//    */
//   hideOnScroll?: boolean;

//   /**
//    * Show TabBar when user scrolls upward.
//    *
//    * Default: false
//    */
//   showOnScrollUp?: boolean;

//   /**
//    * Show TabBar when user scrolls downward.
//    *
//    * Default: false
//    */
//   showOnScrollDown?: boolean;

//   /**
//    * Minimum scroll distance before
//    * visibility changes.
//    *
//    * Default: 10
//    */
//   threshold?: number;
// }

// /**
//  * ============================================================
//  * Safe Area
//  * ============================================================
//  */

// export type TabBarSafeAreaEdge =
//   | 'top'
//   | 'bottom'
//   | 'left'
//   | 'right';

// export interface TabBarSafeAreaConfig {
//   /**
//    * Enable safe-area handling.
//    *
//    * Default: true
//    */
//   enabled?: boolean;

//   /**
//    * Safe-area edges used by TabBar.
//    *
//    * Default:
//    * ['bottom']
//    */
//   edges?: TabBarSafeAreaEdge[];
// }

// /**
//  * ============================================================
//  * Keyboard
//  * ============================================================
//  */

// export interface TabBarKeyboardConfig {
//   /**
//    * Hide TabBar when keyboard opens.
//    *
//    * Default: false
//    */
//   hideOnOpen?: boolean;
// }

// /**
//  * ============================================================
//  * Appearance
//  * ============================================================
//  */

// export type TabBarVariant =
//   | 'solid'
//   | 'transparent'
//   | 'glass';

// export type TabBarSize =
//   | 'small'
//   | 'medium'
//   | 'large';

// /**
//  * ============================================================
//  * Interaction
//  * ============================================================
//  */

// export type TabBarPressFeedback =
//   | 'opacity'
//   | 'ripple'
//   | 'none';

// export interface TabBarInteractionConfig {
//   /**
//    * Press feedback behavior.
//    *
//    * Default: 'opacity'
//    */
//   pressFeedback?: TabBarPressFeedback;

//   /**
//    * Opacity used when press feedback is enabled.
//    *
//    * Default: 0.7
//    */
//   activeOpacity?: number;
// }

// /**
//  * ============================================================
//  * Accessibility
//  * ============================================================
//  */

// export interface TabBarAccessibilityConfig {
//   /**
//    * Accessibility label for the TabBar.
//    */
//   accessibilityLabel?: string;

//   /**
//    * Accessibility role.
//    */
//   accessibilityRole?: string;

//   /**
//    * Accessibility hint.
//    */
//   accessibilityHint?: string;
// }

// /**
//  * ============================================================
//  * Styles
//  * ============================================================
//  */

// export interface TabBarStyleConfig {
//   /**
//    * TabBar container style.
//    */
//   container?: StyleProp<ViewStyle>;

//   /**
//    * Individual tab item style.
//    */
//   item?: StyleProp<ViewStyle>;

//   /**
//    * Active tab item style.
//    */
//   activeItem?: StyleProp<ViewStyle>;

//   /**
//    * Inactive tab item style.
//    */
//   inactiveItem?: StyleProp<ViewStyle>;

//   /**
//    * Label style.
//    */
//   label?: StyleProp<TextStyle>;

//   /**
//    * Active label style.
//    */
//   activeLabel?: StyleProp<TextStyle>;

//   /**
//    * Inactive label style.
//    */
//   inactiveLabel?: StyleProp<TextStyle>;

//   /**
//    * Badge style.
//    */
//   badge?: StyleProp<ViewStyle>;
// }

// /**
//  * ============================================================
//  * Custom Icon Renderer
//  * ============================================================
//  */

// export interface TabBarIconRenderParams {
//   /**
//    * Tab item.
//    */
//   tab: TabBarItem;

//   /**
//    * Whether the tab is currently active.
//    */
//   active: boolean;

//   /**
//    * Whether the tab is disabled.
//    */
//   disabled: boolean;
// }

// export type TabBarIconRenderer = (
//   params: TabBarIconRenderParams,
// ) => React.ReactNode;

// /**
//  * ============================================================
//  * Main TabBar Contract
//  * ============================================================
//  */

// export interface TabBarProps {
//   /**
//    * Tab definitions.
//    */
//   tabs: TabBarItem[];

//   /**
//    * Currently selected tab key.
//    */
//   activeKey: string;

//   /**
//    * Called when a tab is pressed.
//    *
//    * Navigation should be handled by the application
//    * or Navigation Engine adapter.
//    */
//   onPress: (tab: TabBarItem) => void;

//   /**
//    * Optional long-press callback.
//    */
//   onLongPress?: (tab: TabBarItem) => void;

//   /**
//    * TabBar position.
//    *
//    * Default: 'bottom'
//    */
//   position?: TabBarPosition;

//   /**
//    * TabBar layout mode.
//    *
//    * Default: 'fixed'
//    */
//   mode?: TabBarMode;

//   /**
//    * Whether TabBar is visible.
//    *
//    * Default: true
//    */
//   visible?: boolean;

//   /**
//    * Whether application content can render
//    * behind the TabBar.
//    *
//    * Default: false
//    */
//   overlay?: boolean;

//   /**
//    * Maximum number of visible tabs.
//    *
//    * Default: undefined.
//    */
//   maxTabs?: number;

//   /**
//    * Scroll behavior configuration.
//    */
//   scroll?: TabBarScrollConfig;

//   /**
//    * Animation configuration.
//    */
//   animation?: TabBarAnimationConfig;

//   /**
//    * Safe-area configuration.
//    */
//   safeArea?: TabBarSafeAreaConfig;

//   /**
//    * Keyboard behavior.
//    */
//   keyboard?: TabBarKeyboardConfig;

//   /**
//    * Visual variant.
//    *
//    * Default: 'solid'
//    */
//   variant?: TabBarVariant;

//   /**
//    * TabBar size.
//    *
//    * Default: 'medium'
//    */
//   size?: TabBarSize;

//   /**
//    * Custom icon renderer.
//    */
//   renderIcon?: TabBarIconRenderer;

//   /**
//    * Interaction configuration.
//    */
//   interaction?: TabBarInteractionConfig;

//   /**
//    * Accessibility configuration.
//    */
//   accessibility?: TabBarAccessibilityConfig;

//   /**
//    * Custom styles.
//    */
//   styles?: TabBarStyleConfig;

//   /**
//    * Test identifier for the TabBar.
//    */
//   testID?: string;
// }



import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export type TabBarVariant = 'solid' | 'curved' | 'floating' | 'transparent' | 'glass';
export type TabBarSize = 'small' | 'medium' | 'large';
export type TabBarPosition = 'bottom' | 'top';
export type TabBarMode = 'fixed' | 'floating';

/**
 * Icon callback properties.
 */
export interface TabBarIconProps {
  readonly focused: boolean;
  readonly color: string;
  readonly size: number;
}

/**
 * A static icon or a callback that renders an icon.
 */
export type TabBarIcon =
  | ReactNode
  | ((props: TabBarIconProps) => ReactNode);


/**
 * Badge values:
 * - true: display a dot
 * - false: hide the badge
 * - number/string: display the supplied value
 */
export type TabBarBadge =
  | boolean
  | number
  | string;


export interface TabBarItem {
  readonly key: string;
  readonly label?: string;
  readonly icon?:TabBarIcon;
  readonly activeIcon?: ReactNode;
  readonly badge?: TabBarBadge;
  readonly disabled?: boolean;
  readonly accessibilityLabel?: string;
  readonly accessibilityHint?: string;
  readonly testID?: string;
}

export interface TabBarFabConfig {
  readonly accessibilityLabel?: string;
  readonly renderIcon?: () => ReactNode;
  readonly onPress: () => void;
  readonly style?: StyleProp<ViewStyle>;
}

export interface TabBarStyleConfig {
  readonly container?: StyleProp<ViewStyle>;
  readonly item?: StyleProp<ViewStyle>;
  readonly activeItem?: StyleProp<ViewStyle>;
  readonly inactiveItem?: StyleProp<ViewStyle>;
  readonly label?: StyleProp<TextStyle>;
  readonly activeLabel?: StyleProp<TextStyle>;
  readonly inactiveLabel?: StyleProp<TextStyle>;
  readonly badge?: StyleProp<ViewStyle>;
  readonly fab?: StyleProp<ViewStyle>;
}

export interface TabBarSafeAreaConfig {
  readonly enabled?: boolean;
  readonly edges?: Array<'top' | 'bottom' | 'left' | 'right'>;
}

export interface TabBarKeyboardConfig {
  readonly hideOnOpen?: boolean;
}


export interface TabBarProps {
  tabs: TabBarItem[];
  activeKey: string;
  onPress: (tab: TabBarItem) => void;
  onLongPress?: (tab: TabBarItem) => void;
  
  readonly position?: TabBarPosition;
  readonly variant?: TabBarVariant;
  readonly size?: TabBarSize;
  readonly visible?: boolean;
  readonly overlay?: boolean;
  readonly maxTabs?: number;
  readonly mode?: TabBarMode;
  readonly safeArea?: TabBarSafeAreaConfig;
  readonly keyboard?: TabBarKeyboardConfig;

  readonly centerFab?: TabBarFabConfig;
  
   renderIcon?: (params: {
    tab: TabBarItem;
    active: boolean;
    disabled: boolean;
  }) => ReactNode;

  readonly styles?: TabBarStyleConfig;
  readonly  testID?: string;
}