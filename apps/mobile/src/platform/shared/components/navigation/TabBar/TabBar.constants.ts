// import type {
//   TabBarAnimationConfig,
//   TabBarInteractionConfig,
//   TabBarKeyboardConfig,
//   TabBarPosition,
//   TabBarSafeAreaConfig,
//   TabBarSize,
//   TabBarVariant,
// } from './TabBar.types';

// export const DEFAULT_TAB_BAR_POSITION: TabBarPosition = 'bottom';

// export const DEFAULT_TAB_BAR_VARIANT: TabBarVariant = 'solid';

// export const DEFAULT_TAB_BAR_SIZE: TabBarSize = 'medium';

// export const DEFAULT_TAB_BAR_ANIMATION: Required<TabBarAnimationConfig> = {
//   enabled: true,
//   type: 'slide',
//   duration: 250,
// };

// export const DEFAULT_TAB_BAR_SAFE_AREA: Required<TabBarSafeAreaConfig> = {
//   enabled: true,
//   edges: ['bottom'],
// };

// export const DEFAULT_TAB_BAR_KEYBOARD: Required<TabBarKeyboardConfig> = {
//   hideOnOpen: false,
// };

// export const DEFAULT_TAB_BAR_INTERACTION: Required<TabBarInteractionConfig> = {
//   pressFeedback: 'opacity',
//   activeOpacity: 0.7,
// };



import type { TabBarSize, TabBarVariant } from './TabBar.types';

export const DEFAULT_TAB_BAR_VARIANT: TabBarVariant = 'solid';
export const DEFAULT_TAB_BAR_SIZE: TabBarSize = 'medium';

/** Colors owned by the shared TabBar, independent of app screen modules. */
export const TAB_BAR_COLORS = {
  deepNavy: '#001F3F',
  surfaceNavy: '#052648',
  mutedGold: '#D4AF37',
  white: '#FFFFFF',
  glassBorder: 'rgba(255, 215, 0, 0.20)',
  glassBorderStrong: 'rgba(255, 215, 0, 0.45)',
} as const;
