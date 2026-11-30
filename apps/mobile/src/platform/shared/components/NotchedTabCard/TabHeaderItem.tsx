import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TabHeaderItemProps } from './NotchedTabCard.types';

export const TabHeaderItem: React.FC<TabHeaderItemProps> = ({
  label,
  count,
  isActive,
  totalTabs = 3,
  styles,
  onPress,
}) => {
  if (!styles) return null;

  return (
    <View style={[styles.tabItemContainer, { width: `${100 / totalTabs}%` }]}>
      <TouchableOpacity
        style={[styles.tabItem, isActive && styles.tabItemActive]}
        onPress={onPress}
        activeOpacity={0.7}>
        <Text style={isActive ? styles.tabTextActive : styles.tabTextInactive}>
          {label}
        </Text>
        <View style={isActive ? styles.badge : styles.badgeBordered}>
          <Text style={isActive ? styles.badgeText : styles.badgeTextInactive}>
            {count}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};