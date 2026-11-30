import React, { useMemo } from 'react';
import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

import type { TabBarItem, TabBarProps } from '../TabBar.types';

const { width } = Dimensions.get('window');

export const CurvedTabBar: React.FC<TabBarProps> = ({
  tabs,
  activeKey,
  onPress,
  onLongPress,
  visible = true,
  centerFab,
  renderIcon,
  styles,
  testID,
}) => {
  const TAB_BAR_HEIGHT = 70;
  const CENTER_X = width / 2;
  const CURVE_DIP = 18;

  const svgPath = `
    M 0 0
    Q ${CENTER_X} ${CURVE_DIP * 2}, ${width} 0
    L ${width} ${TAB_BAR_HEIGHT + 40}
    L 0 ${TAB_BAR_HEIGHT + 40}
    Z
  `;

  const midPoint = Math.ceil(tabs.length / 2);
  const leftTabs = useMemo(() => tabs.slice(0, midPoint), [tabs, midPoint]);
  const rightTabs = useMemo(() => tabs.slice(midPoint), [tabs, midPoint]);

  if (!visible) return null;

  const renderTabItem = (tab: TabBarItem) => {
    const active = tab.key === activeKey;
    const disabled = Boolean(tab.disabled);

    const iconNode = renderIcon
      ? renderIcon({ tab, active, disabled })
      : active
      ? tab.activeIcon ?? tab.icon
      : tab.icon;

    return (
      <Pressable
        key={tab.key}
        testID={tab.testID}
        disabled={disabled}
        onPress={() => !disabled && onPress(tab)}
        onLongPress={() => !disabled && onLongPress?.(tab)}
        accessibilityRole="tab"
        accessibilityState={{ selected: active, disabled }}
        accessibilityLabel={tab.accessibilityLabel ?? tab.label}
        style={({ pressed }) => [
          componentStyles.tabItem,
          pressed && { opacity: 0.7 },
          styles?.item,
          active ? styles?.activeItem : styles?.inactiveItem,
        ]}
      >
        <View style={componentStyles.iconContainer}>{"iconNode"}</View>
        {tab.label ? (
          <Text
            numberOfLines={1}
            style={[
              componentStyles.tabLabel,
              active ? componentStyles.activeTabLabel : componentStyles.inactiveTabLabel,
              styles?.label,
              active ? styles?.activeLabel : styles?.inactiveLabel,
            ]}
          >
            {tab.label}
          </Text>
        ) : null}
      </Pressable>
    );
  };

  return (
    <View testID={testID} style={[componentStyles.tabBarWrapper, styles?.container]}>
      <Svg
        width={width}
        height={TAB_BAR_HEIGHT + 20}
        style={componentStyles.tabSvgBackground}
      >
        <Path d={svgPath} fill="#FFFFFF" />
      </Svg>

      {centerFab ? (
        <Pressable
          style={({ pressed }) => [
            componentStyles.fabButton,
            pressed && { opacity: 0.85 },
            styles?.fab,
          ]}
          onPress={centerFab.onPress}
          accessibilityRole="button"
        >
          {centerFab.renderIcon ? (
            centerFab.renderIcon()
          ) : (
            <Text style={componentStyles.fabIcon}>+</Text>
          )}
        </Pressable>
      ) : null}

      <View style={componentStyles.tabItemsContainer}>
        {leftTabs.map(renderTabItem)}
        {centerFab ? <View style={componentStyles.fabSpacer} /> : null}
        {rightTabs.map(renderTabItem)}
      </View>
    </View>
  );
};

const componentStyles = StyleSheet.create({
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 95,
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
  },
  tabItemsContainer: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 24,
    minHeight: 24,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
  activeTabLabel: {
    color: '#905BF5',
    fontWeight: '700',
  },
  inactiveTabLabel: {
    color: '#A2A8BA',
    fontWeight: '500',
  },
  fabSpacer: {
    width: 58,
  },
  fabButton: {
    position: 'absolute',
    top: 0,
    left: width / 2 - 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#B172FC',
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
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '300',
    marginTop: Platform.OS === 'ios' ? -2 : -4,
  },
});