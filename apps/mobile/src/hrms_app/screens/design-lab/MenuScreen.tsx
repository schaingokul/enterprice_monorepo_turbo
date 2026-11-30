
import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ImageBackground,
  ImageSourcePropType,
  Animated,
  Pressable,
  Easing,
  LayoutChangeEvent,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Svg, {
  Path,
  Circle,
  Rect,
} from 'react-native-svg';

// ======================================================
// TYPES
// ======================================================

type MenuItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
};

type MenuScreenProps = {
  backgroundSource: ImageSourcePropType;
  visible?: boolean;
  onMenuPress?: (id: string) => void;
  onSearchPress?: () => void;
  onAnimationComplete?: (visible: boolean) => void;
};

type DrawerDimensions = {
  width: number;
  height: number;
};

// ======================================================
// COLORS
// ======================================================

const COLORS = {
  red:'#ED2161',
  yellow: '#FFE75B',
  photos: '#F6C64F',
  places: '#F5A34D',
  notifications: '#F17B4F',
  profile: '#EF6C5B',
  icon: '#171717',
};

// ======================================================
// SVG ICON COMPONENT
// ======================================================

type IconProps = {
  name: string;
  size?: number;
};

const Icon: React.FC<IconProps> = ({
  name,
  size = 23,
}) => {
  const common = {
    stroke: COLORS.icon,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none' as const,
  };

  switch (name) {
    case 'home':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path {...common} d="M3 10.5L12 3l9 7.5" />
          <Path {...common} d="M5 9.5V21h14V9.5" />
          <Path {...common} d="M10 21v-7h4v7" />
        </Svg>
      );

    case 'feed':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path {...common} d="M3 5h18" />
          <Path {...common} d="M3 12h13" />
          <Path {...common} d="M3 19h8" />
        </Svg>
      );

    case 'messages':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Rect
            {...common}
            x="3"
            y="5"
            width="18"
            height="14"
            rx="1"
          />
          <Path {...common} d="M3 7l9 7 9-7" />
        </Svg>
      );

    case 'photos':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Rect
            {...common}
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3"
          />
          <Circle {...common} cx="12" cy="12" r="4" />
          <Path {...common} d="M7 4V2h3" />
        </Svg>
      );

    case 'places':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path
            {...common}
            d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
          />
          <Circle {...common} cx="12" cy="10" r="2.5" />
        </Svg>
      );

    case 'notifications':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path
            {...common}
            d="M5 17h14l-1.5-2.5V10a5.5 5.5 0 0 0-11 0v4.5L5 17Z"
          />
          <Path {...common} d="M10 20h4" />
        </Svg>
      );

    case 'profile':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Circle {...common} cx="12" cy="7" r="4" />
          <Path
            {...common}
            d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2"
          />
        </Svg>
      );

    case 'search':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Circle {...common} cx="10.5" cy="10.5" r="7" />
          <Path {...common} d="m16 16 5 5" />
          <Path {...common} d="M17 3a7 7 0 0 1 4 5" />
          <Path {...common} d="M19 2v4h4" />
        </Svg>
      );

    default:
      return null;
  }
};

// ======================================================
// MENU SCREEN
// ======================================================

const MenuScreen: React.FC<MenuScreenProps> = ({
  backgroundSource,
  visible = true,
  onMenuPress,
  onSearchPress,
  onAnimationComplete,
}) => {

  // ----------------------------------------------------
  // DRAWER DIMENSIONS
  // ----------------------------------------------------

  const [dimensions, setDimensions] = useState<DrawerDimensions>({
    width: 0,
    height: 0,
  });

  const handleLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;

    setDimensions(previous => {
      if (
        previous.width === width &&
        previous.height === height
      ) {
        return previous;
      }

      return { width, height };
    });
  };

  const { width, height } = dimensions;

  const scale = width > 0 ? width / 411 : 1;

  // ----------------------------------------------------
  // MENU CONFIGURATION
  // ----------------------------------------------------

  const menuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'HOME',
      icon: <Icon name="home" />,
      color: COLORS.yellow,
    },
    {
      id: 'feed',
      label: 'FEED',
      icon: <Icon name="feed" />,
      color: COLORS.yellow,
    },
    {
      id: 'messages',
      label: 'MESSAGES',
      icon: <Icon name="messages" />,
      color: COLORS.yellow,
    },
    {
      id: 'photos',
      label: 'PHOTOS',
      icon: <Icon name="photos" />,
      color: COLORS.photos,
    },
    {
      id: 'places',
      label: 'PLACES',
      icon: <Icon name="places" />,
      color: COLORS.places,
    },
    {
      id: 'notifications',
      label: 'NOTIFICATIONS',
      icon: <Icon name="notifications" />,
      color: COLORS.notifications,
    },
    {
      id: 'profile',
      label: 'PROFILE',
      icon: <Icon name="profile" />,
      color: COLORS.profile,
    },
  ];

  // ----------------------------------------------------
  // RESPONSIVE LAYOUT
  // ----------------------------------------------------

  const HEADER_HEIGHT = height * 0.18;

  const rowHeight = Math.min(
    height * 0.095,
    74
  );

  const panelWidths = [
    width,
    width,
    width,
    width * 0.797,
    width * 0.690,
    width * 0.581,
    width * 0.474,
  ];

  const MENU_TOP = HEADER_HEIGHT;

  // ----------------------------------------------------
  // ANIMATION VALUES
  // ----------------------------------------------------

  const containerAnimations = useRef(
    menuItems.map(() => new Animated.Value(0))
  ).current;

  const titleAnimations = useRef(
    menuItems.map(() => new Animated.Value(0))
  ).current;

  const searchAnimation = useRef(
    new Animated.Value(0)
  ).current;

  const currentAnimation =
    useRef<Animated.CompositeAnimation | null>(null);

  const animationCallback = useRef(onAnimationComplete);

  useEffect(() => {
    animationCallback.current = onAnimationComplete;
  }, [onAnimationComplete]);

  // ----------------------------------------------------
  // ANIMATION HELPERS
  // ----------------------------------------------------

  const expandContainer = (index: number) => {
    return Animated.timing(containerAnimations[index], {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
  };

  const revealTitle = (index: number) => {
    return Animated.timing(titleAnimations[index], {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    });
  };

  const hideTitle = (index: number) => {
    return Animated.timing(titleAnimations[index], {
      toValue: 0,
      duration: 150,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    });
  };

  const shrinkContainer = (index: number) => {
    return Animated.timing(containerAnimations[index], {
      toValue: 0,
      duration: 350,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    });
  };

  // ----------------------------------------------------
  // OPEN / CLOSE ANIMATION
  // ----------------------------------------------------

  useEffect(() => {
    if (width === 0 || height === 0) {
      return;
    }

    currentAnimation.current?.stop();

    const sequence: Animated.CompositeAnimation[] = [];

    if (visible) {

      // OPEN: TOP TO BOTTOM

      menuItems.forEach((_, index) => {
        sequence.push(
          expandContainer(index),
          revealTitle(index)
        );
      });

      sequence.push(
        Animated.timing(searchAnimation, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        })
      );

    } else {

      // CLOSE: BOTTOM TO TOP

      sequence.push(
        Animated.timing(searchAnimation, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        })
      );

      for (
        let index = menuItems.length - 1;
        index >= 0;
        index--
      ) {
        sequence.push(
          hideTitle(index),
          shrinkContainer(index)
        );
      }
    }

    const animation = Animated.sequence(sequence);

    currentAnimation.current = animation;

    animation.start(({ finished }) => {
      if (finished) {
        animationCallback.current?.(visible);
      }
    });

    return () => {
      animation.stop();
    };

  }, [visible, width, height]);

  // ----------------------------------------------------
  // RENDER
  // ----------------------------------------------------

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'bottom']}
    >
      <StatusBar hidden />


        {/* ============================================
            HEADER
        ============================================ */}

        <View
          style={[
            styles.header,
            {
              height: HEADER_HEIGHT,
            },
          ]}
        >
          <Text
            style={[
              styles.logo,
              {
                left: width * 0.128,
                top: HEADER_HEIGHT * 0.15,
                fontSize: 51 * scale,
              },
            ]}
          >
            ni
          </Text>
        </View>

        {/* ============================================
            NAVIGATION MENU
        ============================================ */}

        <View
          style={[
            styles.navigation,
            {
              top: MENU_TOP,
            },
          ]}
        >
          {menuItems.map((item, index) => {

            const animatedWidth =
              containerAnimations[index].interpolate({
                inputRange: [0, 1],
                outputRange: [0, panelWidths[index]],
              });

            const animatedTranslate =
              titleAnimations[index].interpolate({
                inputRange: [0, 1],
                outputRange: [12, 0],
              });

            return (
              <Pressable
                key={item.id}
                onPress={() => onMenuPress?.(item.id)}
                disabled={!visible}
              >
                <Animated.View
                  style={[
                    styles.menuRow,
                    {
                      width: animatedWidth,
                      height: rowHeight,
                      backgroundColor: item.color,
                    },
                  ]}
                >

                  <View style={styles.menuContent}>

                    {/* ICON */}

                    <View style={styles.iconContainer}>
                      {item.icon}
                    </View>

                    {/* TITLE */}

                    <Animated.Text
                      numberOfLines={1}
                      style={[
                        styles.menuText,
                        {
                          opacity: titleAnimations[index],
                          transform: [
                            {
                              translateX: animatedTranslate,
                            },
                          ],
                        },
                      ]}
                    >
                      {item.label}
                    </Animated.Text>

                  </View>

                </Animated.View>
              </Pressable>
            );
          })}
        </View>

        {/* ============================================
            FLOATING SEARCH BUTTON
        ============================================ */}

        <Animated.View
          style={[
            styles.searchButton,
            {
              right: width * 0.025,
              bottom: 16 * scale,
              width: 49 * scale,
              height: 49 * scale,
              borderRadius: 15 * scale,
              opacity: searchAnimation,
              transform: [
                {
                  scale: searchAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <Pressable
            onPress={onSearchPress}
            style={styles.searchPressable}
          >
            <Icon
              name="search"
              size={26 * scale}
            />
          </Pressable>
        </Animated.View>

    </SafeAreaView>
  );
};

// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.yellow,
  },

  background: {
    flex: 1,
    width: '100%',
    overflow: 'hidden',
  },

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.yellow,
    zIndex: 1,
  },

  logo: {
    position: 'absolute',
    color: COLORS.icon,
    fontWeight: '900',
    letterSpacing: -5,
  },

  navigation: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 2,
  },

  menuRow: {
    justifyContent: 'center',
    paddingLeft: '7.3%',
    overflow: 'hidden',
  },

  menuContent: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 260,
  },

  iconContainer: {
    width: 45,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  menuText: {
    color: COLORS.icon,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.65,
  },

  searchButton: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
    overflow: 'hidden',
  },

  searchPressable: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

});

export default MenuScreen;
