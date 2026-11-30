import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { NotchedTabCardBackgroundProps } from './NotchedTabCard.types';
import { COLORS } from '../../../../hrms_app/screens/MainNavigationScreen';

// ==========================================
// 3-TAB SVG PATHS (Width divided by 3)
// ==========================================
const PATHS_3_TAB = [
  // Left Tab Active (Index 0)
  `M 24,0 H 70 A 24,24 0 0,1 94,24 V 36 A 16,16 0 0,0 110,52 H 316 A 24,24 0 0,1 340,76 V 166 A 24,24 0 0,1 316,190 H 24 A 24,24 0 0,1 0,166 V 24 A 24,24 0 0,1 24,0 Z`,
  // Center Tab Active (Index 1)
  `M 24,52 H 90 A 16,16 0 0,0 106,36 V 24 A 24,24 0 0,1 130,0 H 210 A 24,24 0 0,1 234,24 V 36 A 16,16 0 0,0 250,52 H 316 A 24,24 0 0,1 340,76 V 166 A 24,24 0 0,1 316,190 H 24 A 24,24 0 0,1 0,166 V 76 A 24,24 0 0,1 24,52 Z`,
  // Right Tab Active (Index 2)
  `M 316,0 H 270 A 24,24 0 0,0 246,24 V 36 A 16,16 0 0,1 230,52 H 24 A 24,24 0 0,0 0,76 V 166 A 24,24 0 0,0 24,190 H 316 A 24,24 0 0,0 340,166 V 24 A 24,24 0 0,0 316,0 Z`,
];

// ==========================================
// 2-TAB SVG PATHS (Width divided by 2 - Center at X=170)
// ==========================================
const PATHS_2_TAB = [
  // Tab 1 Active (Left: 0% - 50%)
  `M 24,0 H 126 A 24,24 0 0,1 150,24 V 36 A 16,16 0 0,0 166,52 H 316 A 24,24 0 0,1 340,76 V 166 A 24,24 0 0,1 316,190 H 24 A 24,24 0 0,1 0,166 V 24 A 24,24 0 0,1 24,0 Z`,
  // Tab 2 Active (Right: 50% - 100%)
  `M 24,52 H 174 A 16,16 0 0,0 190,36 V 24 A 24,24 0 0,1 214,0 H 316 A 24,24 0 0,1 340,24 V 166 A 24,24 0 0,1 316,190 H 24 A 24,24 0 0,1 0,166 V 76 A 24,24 0 0,1 24,52 Z`,
];

// 1-TAB PATH (Full top tab active)
const PATH_1_TAB = `M 24,0 H 316 A 24,24 0 0,1 340,24 V 166 A 24,24 0 0,1 316,190 H 24 A 24,24 0 0,1 0,166 V 24 A 24,24 0 0,1 24,0 Z`;

export const NotchedTabCardBackground: React.FC<NotchedTabCardBackgroundProps> = ({
  activeIndex,
  totalTabs,
  color = '#F7F3EE',
}) => {
  const getPath = () => {
    if (totalTabs === 1) return PATH_1_TAB;
    if (totalTabs === 2) return PATHS_2_TAB[activeIndex] || PATHS_2_TAB[0];
    return PATHS_3_TAB[activeIndex] || PATHS_3_TAB[0];
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 340 190"
        preserveAspectRatio="none">
        <Path d={getPath()} fill={color} />
      </Svg>
    </View>
  );
};