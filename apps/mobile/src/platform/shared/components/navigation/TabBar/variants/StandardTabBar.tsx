import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TabBarItem, TabBarProps } from '../TabBar.types';
import { DEFAULT_TAB_BAR_SIZE, DEFAULT_TAB_BAR_VARIANT } from '../TabBar.constants';

export const StandardTabBar: React.FC<TabBarProps> = ({
  tabs,
  activeKey,
  onPress,
  onLongPress,
  visible = true,
  overlay = false,
  maxTabs,
  variant = DEFAULT_TAB_BAR_VARIANT,
  size = DEFAULT_TAB_BAR_SIZE,
  renderIcon,
  styles,
  testID,
}) => {
  const visibleTabs = useMemo(() => {
    if (!maxTabs || maxTabs <= 0) return tabs;
    return tabs.slice(0, maxTabs);
  }, [tabs, maxTabs]);

  if (!visible) return null;

  const renderTabIcon = (tab: TabBarItem, active: boolean) => {
    if (renderIcon) {
      return renderIcon({ tab, active, disabled: Boolean(tab.disabled) });
    }

    if (active && tab.activeIcon) {
      return tab.activeIcon;
    }

    if (typeof tab.icon === 'function') {
      return tab.icon({
        focused: active,
        color: active ? '#905BF5' : '#A2A8BA',
        size: 22,
      });
    }

    return tab.icon;
  };

  const containerStyles = [
    componentStyles.container,
    variant === 'transparent' && componentStyles.transparent,
    variant === 'glass' && componentStyles.glass,
    size === 'small' && componentStyles.small,
    size === 'large' && componentStyles.large,
    overlay && componentStyles.overlay,
    styles?.container,
  ];

  return (
    <View testID={testID} style={containerStyles}>
      <View style={componentStyles.itemsContainer}>
        {visibleTabs.map((tab) => {
          const active = tab.key === activeKey;
          const disabled = Boolean(tab.disabled);
          const showBadge = tab.badge !== undefined && tab.badge !== false && tab.badge !== null;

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
                componentStyles.item,
                size === 'small' && componentStyles.itemSmall,
                size === 'large' && componentStyles.itemLarge,
                active ? componentStyles.activeItem : componentStyles.inactiveItem,
                disabled && componentStyles.disabledItem,
                pressed && { opacity: 0.7 },
                styles?.item,
                active ? styles?.activeItem : styles?.inactiveItem,
              ]}
            >
             <View style={componentStyles.content}>
                <View style={componentStyles.iconContainer}>
                  {renderTabIcon(tab, active)}
                  {showBadge ? (
                    <View style={[componentStyles.badge, styles?.badge]}>
                      {tab.badge !== true ? (
                        <Text style={componentStyles.badgeText} numberOfLines={1}>
                          {String(tab.badge)}
                        </Text>
                      ) : null}
                    </View>
                  ) : null}
                </View>

                {tab.label ? (
                    <View>
                    <Text
                        numberOfLines={1}
                        style={[
                        componentStyles.label,
                        active ? componentStyles.activeLabel : componentStyles.inactiveLabel,
                        styles?.label,
                        active ? styles?.activeLabel : styles?.inactiveLabel,
                        ]}
                    >
                        {tab.label}
                    </Text>
                  </View>
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const componentStyles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 64,
    paddingHorizontal: 8,
    paddingVertical: 6,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
    backgroundColor: '#FFFFFF',
  },
  overlay: { zIndex: 100 },
  transparent: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },
  glass: { backgroundColor: 'rgba(255,255,255,0.85)' },
  small: { minHeight: 52, paddingVertical: 4 },
  large: { minHeight: 76, paddingVertical: 10 },
  itemsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  item: {
    flex: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 4,
    borderRadius: 10,
  },
  itemSmall: { minHeight: 40 },
  itemLarge: { minHeight: 60 },
  content: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeItem: { opacity: 1 },
  inactiveItem: { opacity: 0.7 },
  disabledItem: { opacity: 0.35 },
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 24,
    minHeight: 24,
  },
  label: {
    width: '100%',
    marginTop: 4,
    fontSize: 12,
    textAlign: 'center',
  },
  activeLabel: { fontWeight: '600', color: '#1A1A1A' },
  inactiveLabel: { fontWeight: '400', color: '#737373' },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 8,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
  },
});
