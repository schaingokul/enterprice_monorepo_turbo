import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, {G, Path, Line, Text as SvgText} from 'react-native-svg';

/**
 * ARDV Development-style minimalist logo intro.
 * Dependency: yarn add react-native-svg
 * Usage: <IntroAnimation onFinish={() => navigation.replace('Home')} />
 *
 * Timing follows the supplied 5.07s reference video. The wordmark is drawn
 * as vector geometry so it remains crisp on different screen densities.
 */

type Props = {onFinish?: () => void};
const AnimatedG = Animated.createAnimatedComponent(G);

const BLACK = '#050505';
const WHITE = '#FFFFFF';

export default function IntroAnimation({onFinish}: Props) {
  const {width, height} = useWindowDimensions();
  const progress = useRef(new Animated.Value(0)).current;
  const finished = useRef(false);

  useEffect(() => {
    // 0–0.95s: fragments; 0.95–1.55s: assembly; 1.55–4.20s: hold;
    // 4.20–5.07s: reverse/disappear.
    const animation = Animated.sequence([
      Animated.delay(30),
      Animated.timing(progress, {
        toValue: 1,
        duration: 5070,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]);
    animation.start(({finished: didFinish}) => {
      if (didFinish && !finished.current) {
        finished.current = true;
        onFinish?.();
      }
    });
    return () => animation.stop();
  }, [onFinish, progress]);

  // Normalised time values are used so the motion scales consistently.
  const interpolate = (
    inputRange: number[],
    outputRange: number[],
    extrapolate: 'clamp' | 'extend' = 'clamp',
  ) => progress.interpolate({inputRange, outputRange, extrapolate});

  const logoOpacity = interpolate([0, 0.235, 0.315, 0.82, 0.91, 1], [0, 0, 1, 1, 0, 0]);
  const logoScale = interpolate([0, 0.24, 0.32, 0.86, 0.93], [0.88, 0.88, 1, 1, 0.96]);
  const logoY = interpolate([0, 0.24, 0.32, 0.88, 0.96], [-7, -7, 0, 0, 3]);
  const subtitleOpacity = interpolate([0, 0.26, 0.34, 0.83, 0.91], [0, 0, 1, 1, 0]);
  const subtitleY = interpolate([0.25, 0.34, 0.85, 0.93], [5, 0, 0, -2]);

  // Each fragment starts at a different position, converges near the wordmark,
  // and then exits in the reverse transition.
  const fragments = [
    {x: -width * 0.25, y: -height * 0.17, r: -28, delay: 0.00, endX: -width * 0.24},
    {x: -width * 0.13, y: -height * 0.07, r: 24, delay: 0.04, endX: -width * 0.12},
    {x: width * 0.02, y: -height * 0.13, r: -25, delay: 0.08, endX: width * 0.01},
    {x: width * 0.15, y: -height * 0.11, r: 27, delay: 0.12, endX: width * 0.14},
    {x: width * 0.28, y: -height * 0.04, r: -24, delay: 0.16, endX: width * 0.26},
    {x: -width * 0.28, y: height * 0.06, r: 25, delay: 0.20, endX: -width * 0.27},
    {x: width * 0.26, y: height * 0.08, r: -26, delay: 0.24, endX: width * 0.25},
  ];

  const centerX = width / 2;
  const centerY = height * 0.5;
  const logoWidth = Math.min(width * 0.57, 330);
  const logoHeight = logoWidth * 0.235;
  const logoLeft = centerX - logoWidth / 2;
  const logoTop = centerY - logoHeight * 0.60;

  return (
    <View style={styles.root}>
      <StatusBar hidden backgroundColor={WHITE} barStyle="dark-content" />

      {/* Floating line fragments in the opening and closing beats. */}
      {fragments.map((item, index) => {
        // Keep each fragment's stagger inside the opening window. The original
        // item.delay values reached 0.24, which made keyframes exceed 0.235.
        // This compressed stagger preserves the sequence while keeping every
        // interpolation inputRange strictly increasing.
        const stagger = item.delay * 0.15;

        const opacity = interpolate(
          [0, 0.035 + stagger, 0.17 + stagger, 0.235, 0.88, 0.96, 1],
          [0, 1, 1, 0, 0, 1, 0],
        );
        const tx = interpolate(
          [0, 0.19 + stagger, 0.235, 0.90, 0.98, 1],
          [item.x, item.endX, 0, 0, item.x * 0.45, item.x * 0.6],
        );
        const ty = interpolate(
          [0, 0.19 + stagger, 0.235, 0.90, 0.98, 1],
          [item.y, item.y * 0.18, 0, 0, item.y * 0.4, item.y * 0.5],
        );
        const rotate = interpolate(
          [0, 0.19 + stagger, 0.235, 0.90, 1],
          [item.r, item.r * 0.15, 0, 0, item.r * 0.7],
        );
        return (
          <Animated.View
            key={index}
            pointerEvents="none"
            style={[
              styles.fragment,
              {
                left: centerX - 8,
                top: centerY - 2,
                opacity,
                transform: [
                  {translateX: tx},
                  {translateY: ty},
                  {rotate: `${rotate}deg`},
                ],
              },
            ]}>
            <Svg width={18} height={35} viewBox="0 0 18 35">
              <Line x1="5" y1="2" x2="13" y2="33" stroke={BLACK} strokeWidth="1.8" />
            </Svg>
          </Animated.View>
        );
      })}

      {/* Main custom geometric wordmark. */}
      <Animated.View
        style={[
          styles.wordmark,
          {
            left: logoLeft,
            top: logoTop,
            width: logoWidth,
            height: logoHeight,
            opacity: logoOpacity,
            transform: [{scale: logoScale}, {translateY: logoY}],
          },
        ]}>
        <Svg width="100%" height="100%" viewBox="0 0 180 42">
          <G fill="none" stroke={BLACK} strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
            {/* A – open geometric apex */}
            <Path d="M2 36 L20 3 L38 36 M10 22 H30" />
            {/* R – narrow stem and open bowl */}
            <Path d="M47 36 V3 H66 C78 3 82 8 82 15 C82 22 77 26 66 26 H47 M65 26 L83 36" />
            {/* D – squared left edge with a soft outer curve */}
            <Path d="M92 3 H108 C126 3 135 9 135 19.5 C135 30 126 36 108 36 H92 Z" />
            {/* V – clean diagonal terminal */}
            <Path d="M145 3 L162 36 L179 3" />
          </G>
        </Svg>
      </Animated.View>

      {/* Small, tracked DEVELOPMENT caption. */}
      <Animated.View
        style={[
          styles.subtitle,
          {
            top: logoTop + logoHeight + 7,
            opacity: subtitleOpacity,
            transform: [{translateY: subtitleY}],
          },
        ]}>
        <Svg width={logoWidth * 0.66} height={12} viewBox="0 0 180 12">
          <SvgText
            x="90"
            y="9"
            fill={BLACK}
            fontSize="6.2"
            fontFamily="Arial"
            fontWeight="500"
            letterSpacing="5.1"
            textAnchor="middle">
            DEVELOPMENT
          </SvgText>
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fragment: {
    position: 'absolute',
    width: 18,
    height: 35,
  },
  wordmark: {
    position: 'absolute',
  },
  subtitle: {
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
