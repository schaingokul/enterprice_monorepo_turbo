
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Svg, {
  Circle,
  Path,
  Rect,
} from 'react-native-svg';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type CategoryType =
  | 'leave'
  | 'permission'
  | 'onduty'
  | 'shift'
  | 'attendance';

interface Category {
  id: number;
  title: string;
  tasks: number;
  progress: number;
  type: CategoryType;
  background: string;
  primary: string;
  secondary: string;
  illustration: string;
}

interface HRMSCategoryCardsProps {
  onCategoryPress?: (category: Category) => void;
}

// --------------------------------------------------
// DATA
// --------------------------------------------------

const categories: Category[] = [
  {
    id: 1,
    title: 'Apply Leave',
    tasks: 6,
    progress: 81,
    type: 'leave',
    background: '#E6F7F3',
    primary: '#20A995',
    secondary: '#A8DED3',
    illustration: '#9BCFC4',
  },
  {
    id: 2,
    title: 'Permission',
    tasks: 3,
    progress: 60,
    type: 'permission',
    background: '#EAF0FC',
    primary: '#347BC6',
    secondary: '#A9C9F0',
    illustration: '#A6BDE0',
  },
  {
    id: 3,
    title: 'On-Duty',
    tasks: 4,
    progress: 42,
    type: 'onduty',
    background: '#FCEAED',
    primary: '#D43D65',
    secondary: '#EFA8B8',
    illustration: '#E8B4C0',
  },
  {
    id: 4,
    title: 'Shift Change',
    tasks: 2,
    progress: 90,
    type: 'shift',
    background: '#FFF3DF',
    primary: '#E6A52E',
    secondary: '#F4CD77',
    illustration: '#EBD59B',
  },
  {
    id: 5,
    title: 'Attendance',
    tasks: 5,
    progress: 75,
    type: 'attendance',
    background: '#EAF5FA',
    primary: '#2998B7',
    secondary: '#A9D9E7',
    illustration: '#ADD6E1',
  },
];

// --------------------------------------------------
// RESPONSIVE GRID CONFIGURATION
// --------------------------------------------------

const GRID_COLUMNS = 3;
const CARD_GAP = 10;

// --------------------------------------------------
// CIRCULAR PROGRESS
// --------------------------------------------------

interface ProgressProps {
  progress: number;
  color: string;
  trackColor: string;
  size: number;
}

const CircularProgress = ({
  progress,
  color,
  trackColor,
  size,
}: ProgressProps) => {
  const strokeWidth = size < 50 ? 3 : 4;

  const radius = (size - strokeWidth) / 2;

  const circumference = 2 * Math.PI * radius;

  const safeProgress = Math.min(
    100,
    Math.max(0, progress),
  );

  const offset =
    circumference - (safeProgress / 100) * circumference;

  return (
    <View
      style={[
        styles.progressContainer,
        {
          width: size,
          height: size,
        },
      ]}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />

        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      <View style={styles.progressTextContainer}>
        <Text
          style={[
            styles.progressText,
            {
              color,
              fontSize: size * 0.19,
            },
          ]}
        >
          {safeProgress}%
        </Text>
      </View>
    </View>
  );
};

// --------------------------------------------------
// VECTOR ILLUSTRATIONS
// --------------------------------------------------

interface IllustrationProps {
  color: string;
  size: number;
}

// APPLY LEAVE

const LeaveIllustration = ({
  color,
  size,
}: IllustrationProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
  >
    <Rect
      x="12"
      y="25"
      width="39"
      height="48"
      rx="7"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.55}
    />

    <Path
      d="M12 39 H51 M22 18 V32 M41 18 V32"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.55}
      strokeLinecap="round"
    />

    <Path
      d="M23 51 L30 58 L42 45"
      stroke={color}
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.7}
    />

    <Rect
      x="47"
      y="13"
      width="38"
      height="49"
      rx="7"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.35}
      transform="rotate(9 66 37)"
    />

    <Path
      d="M58 28 H75 M58 37 H75"
      stroke={color}
      strokeWidth="2"
      opacity={0.4}
      strokeLinecap="round"
    />
  </Svg>
);

// PERMISSION

const PermissionIllustration = ({
  color,
  size,
}: IllustrationProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
  >
    <Path
      d="M43 78 C37 72 31 61 29 52
      L21 36 C18 30 24 26 29 31
      L39 45 L38 20 C38 13 48 13 49 20
      L51 43 L56 25 C58 18 68 21 66 28
      L61 47 L69 35 C73 29 81 35 77 41
      L68 61 C64 76 56 82 43 78 Z"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.65}
      strokeLinejoin="round"
    />

    <Path
      d="M42 57 L53 66 L73 52"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.6}
      strokeLinecap="round"
    />

    <Circle
      cx="76"
      cy="17"
      r="9"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.4}
    />

    <Path
      d="M72 17 L75 20 L81 13"
      stroke={color}
      strokeWidth="1.8"
      fill="none"
      opacity={0.5}
    />
  </Svg>
);

// ON DUTY

const OnDutyIllustration = ({
  color,
  size,
}: IllustrationProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
  >
    <Rect
      x="15"
      y="24"
      width="59"
      height="53"
      rx="7"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
    />

    <Path
      d="M15 39 H74 M33 24 V17 H56 V24"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.55}
      strokeLinecap="round"
    />

    <Circle
      cx="44"
      cy="53"
      r="12"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.65}
    />

    <Path
      d="M44 46 V53 L50 57"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.65}
      strokeLinecap="round"
    />

    <Path
      d="M68 69 L78 79 L92 60"
      stroke={color}
      strokeWidth="3"
      fill="none"
      opacity={0.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// SHIFT CHANGE

const ShiftIllustration = ({
  color,
  size,
}: IllustrationProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
  >
    <Circle
      cx="48"
      cy="45"
      r="27"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
    />

    <Path
      d="M48 29 V45 L60 53"
      stroke={color}
      strokeWidth="2.5"
      fill="none"
      opacity={0.6}
      strokeLinecap="round"
    />

    <Path
      d="M18 20 L18 10 L30 10"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
      strokeLinecap="round"
    />

    <Path
      d="M18 10 C30 -1 58 -2 73 13"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
      strokeLinecap="round"
    />

    <Path
      d="M78 70 L78 82 L66 82"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
      strokeLinecap="round"
    />

    <Path
      d="M78 82 C66 93 39 94 24 80"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
      strokeLinecap="round"
    />
  </Svg>
);

// ATTENDANCE

const AttendanceIllustration = ({
  color,
  size,
}: IllustrationProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
  >
    <Rect
      x="17"
      y="14"
      width="58"
      height="69"
      rx="8"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
    />

    <Path
      d="M17 32 H75 M30 10 V20 M62 10 V20"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.5}
      strokeLinecap="round"
    />

    <Path
      d="M31 46 L37 52 L48 41
      M31 64 L37 70 L48 59"
      stroke={color}
      strokeWidth="2"
      fill="none"
      opacity={0.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M54 48 H66 M54 66 H66"
      stroke={color}
      strokeWidth="2"
      opacity={0.5}
      strokeLinecap="round"
    />
  </Svg>
);

// --------------------------------------------------
// ILLUSTRATION SELECTOR
// --------------------------------------------------

const CategoryIllustration = ({
  type,
  color,
  size,
}: {
  type: CategoryType;
  color: string;
  size: number;
}) => {
  const props = { color, size };

  switch (type) {
    case 'leave':
      return <LeaveIllustration {...props} />;

    case 'permission':
      return <PermissionIllustration {...props} />;

    case 'onduty':
      return <OnDutyIllustration {...props} />;

    case 'shift':
      return <ShiftIllustration {...props} />;

    case 'attendance':
      return <AttendanceIllustration {...props} />;

    default:
      return null;
  }
};

// --------------------------------------------------
// ARROW BUTTON
// --------------------------------------------------

const ArrowButton = ({
  color,
  size,
}: {
  color: string;
  size: number;
}) => (
  <View
    style={[
      styles.arrowButton,
      {
        backgroundColor: color,
        width: size,
        height: size * 0.7,
      },
    ]}
  >
    <Svg
      width={size * 0.48}
      height={size * 0.4}
      viewBox="0 0 30 24"
    >
      <Path
        d="M4 12 H25 M17 4 L25 12 L17 20"
        stroke="#FFFFFF"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  </View>
);

// --------------------------------------------------
// CATEGORY CARD
// --------------------------------------------------

interface CategoryCardProps {
  item: Category;
  onPress?: () => void;
  cardWidth: number;
}

const CategoryCard = ({
  item,
  onPress,
  cardWidth,
}: CategoryCardProps) => {

  const compact = cardWidth < 115;

  const progressSize = compact ? 23 : 35;
  const illustrationSize = compact ? 38 : 45;
  const arrowSize = compact ? 24 : 32;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        {
          width: cardWidth,
          backgroundColor: item.background,
          height: compact ? 90 : 95,
          padding: compact ? 6 : 8,
        },
      ]}
    >
      {/* TOP SECTION */}

      <View
        style={[
          styles.topSection,
          {
            height: compact ? 48 : 40,
          },
        ]}
      >
        {/* <CircularProgress
          progress={item.progress}
          color={item.primary}
          trackColor={item.secondary}
          size={progressSize}
        /> */}

        <View
          style={[
            styles.illustrationContainer,
            {
              width: illustrationSize,
              height: illustrationSize,
            },
          ]}
        >
          <CategoryIllustration
            type={item.type}
            color={item.illustration}
            size={illustrationSize}
          />
        </View>
      </View>

      {/* CATEGORY TITLE */}

      <View style={styles.contentSection}>
        <Text
          style={[
            styles.categoryTitle,
            {
              color: item.primary,
              fontSize: compact ? 10 : 12,
            },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {item.title}
        </Text>

        <Text
          style={[
            styles.taskText,
            {
              color: item.primary,
              fontSize: compact ? 9 : 10,
            },
          ]}
        >
          {item.tasks} Tasks
        </Text>
      </View>

      {/* ARROW */}

      <View style={styles.arrowPosition}>
        <ArrowButton
          color={item.primary}
          size={arrowSize}
        />
      </View>
    </TouchableOpacity>
  );
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const HRMSCategoryCards = ({
  onCategoryPress,
}: HRMSCategoryCardsProps) => {
  const [containerWidth, setContainerWidth] = useState(0);

  // Measure the actual width available inside the parent container.
  // This avoids using the full device width when the parent has padding.
  const cardWidth =
    containerWidth > 0
      ? (containerWidth - CARD_GAP * (GRID_COLUMNS - 1)) / GRID_COLUMNS
      : 0;

  return (
    <View
      style={styles.container}
      onLayout={(event) => {
        const measuredWidth = event.nativeEvent.layout.width;
        setContainerWidth((previousWidth) =>
          previousWidth === measuredWidth ? previousWidth : measuredWidth,
        );
      }}
    >
      {containerWidth > 0 && cardWidth > 0 && (
        <View
          style={[
            styles.grid,
            {
              columnGap: CARD_GAP,
              rowGap: CARD_GAP,
            },
          ]}
        >
          {categories.map((item) => (
            <View
              key={item.id}
              style={{ width: cardWidth }}
            >
              <CategoryCard
                item={item}
                cardWidth={cardWidth}
                onPress={() => onCategoryPress?.(item)}
              />
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default HRMSCategoryCards;

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  container: {
    width: '100%',
    alignSelf: 'stretch',
  },

  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },

  card: {
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.045,
    shadowRadius: 8,

    elevation: 2,
  },

  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressText: {
    fontWeight: '700',
    letterSpacing: -0.3,
  },

  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentSection: {
    marginTop: 5,
    paddingRight: 2,
  },

  categoryTitle: {
    fontWeight: '700',
    letterSpacing: -0.3,
  },

  taskText: {
    fontWeight: '500',
    marginTop: 4,
    opacity: 0.8,
  },

  arrowPosition: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },

  arrowButton: {
    borderTopLeftRadius: 16,
    borderBottomRightRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
