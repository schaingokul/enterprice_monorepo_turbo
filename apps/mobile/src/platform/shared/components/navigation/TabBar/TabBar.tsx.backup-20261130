
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Platform,
  Animated,
  PixelRatio
} from 'react-native';

import type { TabBarProps, TabBarItem } from './TabBar.types';
import { TAB_BAR_COLORS } from './TabBar.constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Defs, LinearGradient, Stop, Mask, ForeignObject, G } from 'react-native-svg';
import { BlurView } from '@react-native-community/blur';
import {useCustomTabBarHeight} from './hooks/useCustomTabBarHeight';


const { width } = Dimensions.get('window');


export const TabBar: React.FC<TabBarProps & { navigationMode?: 'auto' | 'gesture' | 'three_button' }> = ({
  tabs,
  activeKey,
  onPress,
  onLongPress,
  variant = 'solid',
  size = 'medium',
  visible = true,
  overlay = false,
  centerFab,
  renderIcon,
  safeArea = { enabled: true, edges: ['bottom'] },
  styles: customStyles,
  testID,
  navigationMode = 'auto', // 👈 Allows manual override from parent if auto-detection fails
}) => {
  // if (!visible) return null;

  const insets = useSafeAreaInsets();

  // --- NAVIGATION MODE DETECTION STATE ---
  const [navModeType, setNavModeType] = React.useState<'gesture' | 'three_button'>('gesture');

  React.useEffect(() => {
    // 1. If explicit prop override is provided, use it directly
    if (navigationMode === 'gesture' || navigationMode === 'three_button') {
      setNavModeType(navigationMode);
      return;
    }

    if (Platform.OS !== 'android') {
      setNavModeType('gesture');
      return;
    }

    const screenHeight = Dimensions.get('screen').height;
    const windowHeight = Dimensions.get('window').height;
    const systemBarHeight = screenHeight - windowHeight;

    // 2. ROBUST DETECTION FALLBACK:
    // When insets and systemBarHeight report 0 (common in some edge-to-edge configurations),
    // default safely to 'gesture' instead of incorrectly flipping to 'three_button'.
    // Only flag 'three_button' if there is a distinct, confirmed large system bar gap.
    const isActuallyThreeButton = insets.bottom >= 35;
    console.log("isActuallyThreeButton", isActuallyThreeButton)
    const currentMode = isActuallyThreeButton ? 'three_button' : 'gesture';
     console.log("currentMode", currentMode)
    
    setNavModeType(currentMode);

    console.log('----------------------------------------');
    console.log(`📱 DEVICE NAVIGATION DETECTED: ${currentMode.toUpperCase()}`);
    console.log(`📐 SCREEN VS WINDOW HEIGHT GAP: ${systemBarHeight}px`);
    console.log(`📐 BOTTOM INSET SIZE: ${insets.bottom}px`);
    console.log('----------------------------------------');
  }, [insets.bottom, navigationMode]);

  // Derived Navigation Mode Flags
  const isThreeButtonMode = navModeType === 'three_button';
  const isGestureMode = !isThreeButtonMode;
  
  // 🎯 3-Button mode gets a fixed spacing offset; Gesture mode adapts to safe area or defaults safely
  const navigationModePadding = isThreeButtonMode ? insets.bottom : 0; 

  const TAB_BAR_HEIGHT = 80;
  const totalTabBarHeight = TAB_BAR_HEIGHT + (isGestureMode ? Math.max(insets.bottom, 16) : 0);

  const breathingRoomBuffer = PixelRatio.getPixelSizeForLayoutSize(12);

  const dynamicHideOffset = totalTabBarHeight + navigationModePadding + breathingRoomBuffer;

  // Visual Layout Constants for SVG Cutout Curve
  const CENTER_X = width / 2;
  const CURVE_DIP = 15;

  const svgPath = `
    M 0 0
    Q ${CENTER_X} ${CURVE_DIP * 2}, ${width} 0
    L ${width} ${totalTabBarHeight}
    L 0 ${totalTabBarHeight}
    Z
  `;

  // Preserve Logical Split for Tabs & Center FAB
  const midIndex = Math.floor(tabs.length / 2);
  const leftTabs = tabs.slice(0, midIndex);
  const rightTabs = tabs.slice(midIndex);

  // --- ADD THIS STATE AT THE TOP OF YOUR COMPONENT ---
  const [showBlur, setShowBlur] = React.useState(false);

  // 2️⃣ Use a fixed maximum off-screen distance so height changes don't re-trigger animations
  const hideOffsetRef = React.useRef(dynamicHideOffset);
  hideOffsetRef.current = dynamicHideOffset;

  // 🚀 2. Setup Animated values for smooth translateY and opacity
  const translateYAnim = React.useRef(new Animated.Value(visible ? 0 : dynamicHideOffset)).current;
  const opacityAnim = React.useRef(new Animated.Value(visible ? 1 : 0)).current;

  React.useEffect(() => {
      Animated.parallel([
        Animated.timing(translateYAnim, {
          toValue: visible ? 0 : hideOffsetRef.current,
          duration: 380, // Animation speed in milliseconds
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: visible ? 1 : 0,
          duration: 380,
          useNativeDriver: true,
        }),
      ]).start();
    }, [visible, translateYAnim, opacityAnim]);

  React.useEffect(() => {
    // Defer the heavy ForeignObject BlurView mount past the initial cold-start render pass
    const timer = setTimeout(() => {
      setShowBlur(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);


  // Icon Rendering Logic
  const renderTabIcon = (tab: TabBarItem, isActive: boolean) => {
    if (renderIcon) {
      return renderIcon({
        tab,
        active: isActive,
        disabled: !!tab.disabled,
      });
    }

    if (isActive && tab.activeIcon) {
      return tab.activeIcon;
    }

    if (typeof tab.icon === 'function') {
      return tab.icon({
        focused: isActive,
        color: isActive ? '#905BF5' : '#A2A8BA',
        size: 22,
      });
    }

    return tab.icon;
  };

  // Tab Item Rendering Logic
  const renderSingleTab = (tab: TabBarItem) => {
    const isActive = activeKey === tab.key;
    const isDisabled = !!tab.disabled;

    return (
      <TouchableOpacity
        key={tab.key}
        disabled={isDisabled}
        testID={tab.testID}
        accessibilityLabel={tab.accessibilityLabel ?? tab.label}
        accessibilityHint={tab.accessibilityHint}
        activeOpacity={0.7}
        onPress={() => onPress(tab)}
        onLongPress={() => onLongPress?.(tab)}
        style={[
          styles.tabItem,
          customStyles?.item,
          isActive && customStyles?.activeItem,
          isDisabled && styles.disabledItem,
        ]}
      >
        <View style={styles.iconWrapper}>
          {renderTabIcon(tab, isActive)}

          {tab.badge !== undefined && (
            <View style={[styles.badge, customStyles?.badge]}>
              {typeof tab.badge === 'boolean' ? null : (
                <Text style={styles.badgeText}>{tab.badge}</Text>
              )}
            </View>
          )}
        </View>

        {tab.label && (
          <Text
            style={[
              styles.tabLabel,
              customStyles?.label,
              isActive
                ? [styles.activeTabLabel, customStyles?.activeLabel]
                : customStyles?.inactiveLabel,
            ]}
            numberOfLines={1}
          >
            {tab.label}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View 
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.tabBarWrapper, 
        customStyles?.container, 
        { 
          justifyContent: 'flex-end',
          bottom: navigationModePadding,
          height: totalTabBarHeight,
          transform: [
            { 
              translateY: translateYAnim 
            }
          ],
          opacity: opacityAnim
        }
      ]} 
      testID={testID}
    >
      {/* Background Curved SVG Path */}
      {/* <Svg
        width={width}
        height={totalTabBarHeight}
        style={styles.tabSvgBackground}
      >
        
        <Path d={svgPath} fill={TAB_BAR_COLORS.mutedGold} />
      
      </Svg> */}

      <Svg
        width={width}
        height={totalTabBarHeight}
        style={styles.tabSvgBackground}
      >
        <Defs>
          {/* Glass Gloss Ambient Sheen */}
          <LinearGradient id="glassGlossSheen" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={TAB_BAR_COLORS.white} stopOpacity="0.45" />
            <Stop offset="35%" stopColor={TAB_BAR_COLORS.white} stopOpacity="0.12" />
            <Stop offset="80%" stopColor={TAB_BAR_COLORS.white} stopOpacity="0.0" />
            <Stop offset="100%" stopColor={TAB_BAR_COLORS.deepNavy} stopOpacity="0.30" />
          </LinearGradient>

          {/* Top Rim Specular Reflection */}
          <LinearGradient id="glassRimReflection" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={TAB_BAR_COLORS.glassBorder} stopOpacity="0.6" />
            <Stop offset="20%" stopColor={TAB_BAR_COLORS.glassBorderStrong} stopOpacity="1.0" />
            <Stop offset="50%" stopColor={TAB_BAR_COLORS.white} stopOpacity="0.7" />
            <Stop offset="80%" stopColor={TAB_BAR_COLORS.glassBorderStrong} stopOpacity="1.0" />
            <Stop offset="100%" stopColor={TAB_BAR_COLORS.glassBorder} stopOpacity="0.6" />
          </LinearGradient>
        </Defs>

        {/* ---------------------------------------------------- */}
        {/* BASE SVG PATH FILLED WITH MUTED GOLD */}
        {/* ---------------------------------------------------- */}
        <Path d={svgPath} fill={TAB_BAR_COLORS.mutedGold} />

        {/* ---------------------------------------------------- */}
        {/* FROSTED GLASS SHEEN OVERLAY (No ForeignObject / Blur) */}
        {/* ---------------------------------------------------- */}
        <Path d={svgPath} fill="url(#glassGlossSheen)" />

      </Svg>

      {/* Render Floating Center Action Button */}
      {/* <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.fabButton, centerFab?.style, customStyles?.fab]}
        onPress={() => centerFab?.onPress?.()}
      >
        {centerFab?.renderIcon ? (
          centerFab.renderIcon()
        ) : (
          <Text style={styles.fabIcon}>+</Text>
        )}
      </TouchableOpacity> */}

      {/* Tab Row Layout */}
      <View style={[styles.tabItemsContainer, { bottom: isGestureMode ? Math.max(insets.bottom, 20) : 10 }]}>
        {leftTabs.map(renderSingleTab)}
        <View style={styles.fabSpacer} />
        {rightTabs.map(renderSingleTab)}
      </View>
    </Animated.View>
  );
};

// Precise UI Styles for Curved Cutout & Alignment
const styles = StyleSheet.create({
  tabBarWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 999,
  },
  blurContainer: {
    width: '100%',
    height: '100%',
  },
  svgContainer: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  tabSvgBackground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 12,
    width: '100%', 
    height: '100%',
  
  },
  tabItemsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  disabledItem: {
    opacity: 0.4,
  },
  iconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 14,
    color: TAB_BAR_COLORS.white,
    marginTop: 4,
    fontWeight: '500',

  },
  activeTabLabel: {
    color: TAB_BAR_COLORS.deepNavy,
    fontWeight: '700',
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // Semi-transparent glass fill
    borderRadius: 10, // Rounded pill shape
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.6)', // Subtle crisp highlight border
    // Optional shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    
    padding: 10 
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    
    minWidth: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  fabSpacer: {
    width: 58,
  },
  fabButton: {
    position: 'absolute',
    
    top: -22,
    left: width / 2 - 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: TAB_BAR_COLORS.surfaceNavy,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#B172FC',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 10,
  },
  fabIcon: {
  // Borders (split from shorthand)
  borderColor: 'rgba(255, 255, 255, 0.4)',
 
  // Text / Icon styling
  color: TAB_BAR_COLORS.mutedGold,
  fontSize: 32,
  fontWeight: '300',
  marginTop: Platform.OS === 'ios' ? -2 : -4,

  // --- Shadow (iOS & Android native properties) ---
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.15,
  shadowRadius: 32,
  elevation: 8, // Android equivalent for shadow
},
});

export default TabBar;
