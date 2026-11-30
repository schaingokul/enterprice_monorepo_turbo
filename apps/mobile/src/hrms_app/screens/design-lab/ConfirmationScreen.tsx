
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
  ScrollView,
} from 'react-native';
import Svg, {
  Path,
  Circle,
  Rect,
  Line,
  Ellipse,
} from 'react-native-svg';
import { useScrollTabBars } from '../../../platform/shared/hooks/useScrollTabBar';
import { useCustomTabBarHeight } from '../../../platform/shared/components/navigation/TabBar';

const { width: SCREEN_WIDTH } = Dimensions.get('window');


const COLORS = {
  primary: '#21AEC0',
  secondary: '#FFF7EC',
  white: '#FFFFFF',
  black: '#171717',
  inactive: '#C5C5C5',
  active: '#C5C5C5',
};


type IconProps = {
  size?: number;
  color?: string;
};

// Check icon
const CheckIcon = ({
  size = 25,
  color = COLORS.secondary,
}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Circle
      cx="12"
      cy="12"
      r="9.5"
      stroke={color}
      strokeWidth="1.8"
      fill="none"
    />
    <Path
      d="M7.5 12.2L10.5 15.2L16.8 8.8"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

// Gift illustration
const GiftIcon = ({ size = 65 }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 70 70">
    {/* Gift box */}
    <Rect
      x="12"
      y="27"
      width="46"
      height="35"
      rx="2"
      stroke="#222222"
      strokeWidth="2.2"
      fill="none"
    />

    {/* Vertical ribbon */}
    <Line
      x1="35"
      y1="27"
      x2="35"
      y2="62"
      stroke="#222222"
      strokeWidth="2.2"
    />

    {/* Horizontal ribbon */}
    <Rect
      x="9"
      y="22"
      width="52"
      height="9"
      rx="1.5"
      stroke="#222222"
      strokeWidth="2.2"
      fill="white"
    />

    {/* Left ribbon */}
    <Path
      d="M35 22 C17 21 15 5 24 6 C32 6 35 16 35 22"
      stroke="#222222"
      strokeWidth="2.2"
      strokeLinejoin="round"
      fill="none"
    />

    {/* Right ribbon */}
    <Path
      d="M35 22 C53 21 55 5 46 6 C38 6 35 16 35 22"
      stroke="#222222"
      strokeWidth="2.2"
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

// Decorative sparkles
const Sparkles = () => (
  <Svg width={SCREEN_WIDTH * 0.75} height={145} viewBox="0 0 280 145">
    <Path
      d="M53 14 L53 22 M49 18 L57 18"
      stroke={COLORS.primary}
      strokeWidth="2"
      strokeLinecap="round"
    />

    <Path
      d="M24 70 L24 78 M20 74 L28 74"
      stroke={COLORS.primary}
      strokeWidth="2"
      strokeLinecap="round"
    />

    <Path
      d="M226 65 L226 73 M222 69 L230 69"
      stroke={COLORS.primary}
      strokeWidth="2"
      strokeLinecap="round"
    />

    <Path
      d="M246 112 Q253 114 252 121"
      stroke={COLORS.primary}
      strokeWidth="1.8"
      fill="none"
    />

    <Path
      d="M242 111 L247 116"
      stroke={COLORS.primary}
      strokeWidth="1.8"
      fill="none"
    />
  </Svg>
);

// Bottom navigation icons
type TabIconProps = {
  name: string;
  color: string;
};

const TabIcon = ({ name, color }: TabIconProps) => {
  const common = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none' as const,
  };

  return (
    <Svg width={23} height={23} viewBox="0 0 24 24">
      {name === 'models' && (
        <>
          <Path d="M4 7H20V17H4Z" {...common} />
          <Path d="M7 4H17V7" {...common} />
          <Path d="M8 11H16M8 14H13" {...common} />
        </>
      )}

      {name === 'favorite' && (
        <Path
          d="M20.5 8.8C20.5 14 12 20 12 20S3.5 14 3.5 8.8C3.5 3.8 9.3 2.5 12 7C14.7 2.5 20.5 3.8 20.5 8.8Z"
          {...common}
        />
      )}

      {name === 'catalog' && (
        <>
          <Rect x="3" y="3" width="7" height="7" rx="2" {...common} />
          <Rect x="14" y="3" width="7" height="7" rx="2" {...common} />
          <Rect x="3" y="14" width="7" height="7" rx="2" {...common} />
          <Rect x="14" y="14" width="7" height="7" rx="2" {...common} />
        </>
      )}

      {name === 'cart' && (
        <>
          <Path d="M3 5H6L8.5 17H18L21 8H7" {...common} />
          <Path d="M10 5L12 3L14 5" {...common} />
          <Circle cx="10" cy="20" r="1.3" fill={color} />
          <Circle cx="18" cy="20" r="1.3" fill={color} />
        </>
      )}

      {name === 'profile' && (
        <>
          <Circle cx="12" cy="7" r="4" {...common} />
          <Path
            d="M4 21C4 16.5 7.5 13 12 13S20 16.5 20 21"
            {...common}
          />
        </>
      )}
    </Svg>
  );
};

// Progress indicator
const ProgressIndicator = () => {
  return (
    <View style={styles.progressContainer}>
      {[1, 2, 3].map((step, index) => (
        <React.Fragment key={step}>
          <View
            style={[
              styles.stepCircle,
              step === 3 && styles.activeStep,
            ]}
          >
            <Text
              style={[
                styles.stepText,
                step === 3 && styles.activeStepText,
              ]}
            >
              {step}
            </Text>
          </View>

          {index !== 2 && (
            <View style={styles.progressLine} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
};

// Bottom navigation
const BottomNavigation = () => {
  const tabs = [
    { label: 'Models', icon: 'models' },
    { label: 'Favorite', icon: 'favorite' },
    { label: 'Catalog', icon: 'catalog' },
    { label: 'Cart', icon: 'cart' },
    { label: 'Profile', icon: 'profile' },
  ];

  return (
    <View style={styles.bottomNavigation}>
      {tabs.map((tab) => {
        const active = tab.label === 'Cart';
        const color = active ? COLORS.primary : COLORS.inactive;

        return (
          <View key={tab.label} style={styles.tabItem}>
            <TabIcon name={tab.icon} color={color} />

            <Text
              style={[
                styles.tabLabel,
                active && styles.activeTabLabel,
              ]}
            >
              {tab.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

// Main confirmation screen
const ConfirmationScreen: React.FC = () => {

    const { scrollProps, isTabBarVisible } = useScrollTabBars();
    const dynamicTabBarPadding = useCustomTabBarHeight(isTabBarVisible);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

   <ScrollView
    {...scrollProps}
    style={styles.scrollView}
    contentContainerStyle={[
      styles.scrollContent,
      { paddingBottom: dynamicTabBarPadding },
    ]}
    showsVerticalScrollIndicator={false}
  >
      <View style={styles.container}>

        {/* Progress steps */}
        <ProgressIndicator />

        {/* Screen heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Confirmation</Text>
        </View>

        {/* Success message */}
        <View style={styles.successCard}>
          <View style={styles.successTitleRow}>
            <Text style={styles.successTitle}>Successfully</Text>
            <CheckIcon size={22} />
          </View>

          <Text style={styles.successMessage}>
            Your package is on the way!
          </Text>
        </View>

        {/* Gift section */}
        <View style={styles.giftSection}>
          <View style={styles.giftIllustration}>
            <Sparkles />
            <View style={styles.giftIconContainer}>
              <GiftIcon size={65} />
            </View>
          </View>

          <View style={styles.giftButton}>
            <Text style={styles.giftButtonText}>
              take a gift
            </Text>
          </View>
        </View>

        {/* Bottom navigation */}
        <BottomNavigation />

      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ConfirmationScreen;


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 18,
  },

  // Progress indicator
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 48,
  },

  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeStep: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
  },

  stepText: {
    color: '#C5C5C5',
    fontSize: 16,
    fontWeight: '600',
  },

  activeStepText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  progressLine: {
    width: 48,
    height: 1.5,
    backgroundColor: '#E5DED4',
    marginHorizontal: 3,
  },

  // Heading
  headingContainer: {
    marginTop: 10,
  },

  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: '#171717',
    letterSpacing: -0.8,
  },

  // Success card
  successCard: {
    marginTop: 76,
    backgroundColor: COLORS.primary,
    minHeight: 85,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },

  successTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginBottom: 5,
  },

  successTitle: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  successMessage: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },

  // Gift section
  giftSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 15,
  },

  giftIllustration: {
    height: 130,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  giftIconContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  giftButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: -4,
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  giftButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  // Bottom navigation
  bottomNavigation: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 0,
    paddingHorizontal: 0,
    backgroundColor: COLORS.secondary,
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  tabLabel: {
    fontSize: 9,
    color: '#C5C5C5',
    fontWeight: '500',
  },

  activeTabLabel: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});