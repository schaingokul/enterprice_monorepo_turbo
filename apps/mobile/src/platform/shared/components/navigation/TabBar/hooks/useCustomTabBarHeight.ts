import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';
/**
 * Helper hook to calculate exact dynamic TabBar height for page scroll paddings
 */
export const useCustomTabBarHeight = (
  visible: boolean = true,
  navigationMode: 'auto' | 'gesture' | 'three_button' = 'auto'
) => {
  const insets = useSafeAreaInsets();

  // Use safe bottom inset to prevent zero/negative value glitches
  const safeBottomInset = Math.max(insets.bottom || 0, 0);

  const isThreeButtonMode = navigationMode === 'three_button' || (navigationMode === 'auto' && Platform.OS === 'android' && safeBottomInset >= 35);
  const isGestureMode = !isThreeButtonMode;
  
  const TAB_BAR_HEIGHT = 56;
  const navigationModePadding = isThreeButtonMode ? insets.bottom : 0;
  console.log("insets.bottom", insets.bottom)
  const totalTabBarHeight = TAB_BAR_HEIGHT + (isGestureMode ? Math.max(safeBottomInset, 16) : 0);

  return totalTabBarHeight + navigationModePadding;
};