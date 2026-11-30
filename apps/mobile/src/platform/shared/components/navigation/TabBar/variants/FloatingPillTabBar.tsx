import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TabBarItem, TabBarProps } from '../TabBar.types';

export const FloatingPillTabBar: React.FC<TabBarProps> = ({
  tabs,
  activeKey,
  onPress,
  onLongPress,
  visible = true,
  renderIcon,
  styles,
  testID,
}) => {
  if (!visible) return null;

  return (
    <View testID={testID} style={componentStyles.wrapper}>
      <View style={[componentStyles.pillContainer, styles?.container]}>
        {tabs.map((tab: TabBarItem) => {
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
              style={({ pressed }) => [
                componentStyles.tabItem,
                active && componentStyles.activeTabItem,
                pressed && { opacity: 0.7 },
                styles?.item,
                active && styles?.activeItem,
              ]}
            >
              <View style={componentStyles.iconContainer}>{"iconNode"}</View>
              {active && tab.label ? (
                <Text
                  numberOfLines={1}
                  style={[componentStyles.activeLabel, styles?.activeLabel]}
                >
                  {tab.label}
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const componentStyles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
  pillContainer: {
    flexDirection: 'row',
    backgroundColor: '#1E1E2C',
    borderRadius: 32,
    paddingHorizontal: 8,
    paddingVertical: 6,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
  },
  activeTabItem: {
    backgroundColor: '#905BF5',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 8,
  },
});