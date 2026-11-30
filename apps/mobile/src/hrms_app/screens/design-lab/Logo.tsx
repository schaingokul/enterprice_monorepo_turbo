// import React, { useEffect } from 'react';
// import { StyleSheet, View, Text } from 'react-native';
// import Svg, {
//   Path,
//   Circle,
//   Defs,
//   LinearGradient,
//   Stop,
//   G,
//   SvgProps,
// } from 'react-native-svg';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
//   withDelay,
//   withSpring,
//   Easing,
// } from 'react-native-reanimated';

// interface SmartPayIntroProps extends SvgProps {
//   size?: number;
// }

// export const SmartPayIntro: React.FC<SmartPayIntroProps> = ({
//   size = 220,
//   style,
//   ...props
// }) => {
//   // Animation shared values for smooth fade-in & scale
//   const logoOpacity = useSharedValue(0);
//   const logoScale = useSharedValue(0.85);
  
//   const textOpacity = useSharedValue(0);
//   const textTranslateY = useSharedValue(15);

//   useEffect(() => {
//     // 1. Smoothly fade in and spring-scale the logo icon
//     logoOpacity.value = withTiming(1, {
//       duration: 800,
//       easing: Easing.out(Easing.cubic),
//     });
//     logoScale.value = withSpring(1, {
//       damping: 12,
//       stiffness: 90,
//     });

//     // 2. Fade in and slide up the title text seamlessly afterward
//     textOpacity.value = withDelay(
//       400,
//       withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) })
//     );
//     textTranslateY.value = withDelay(
//       400,
//       withTiming(0, { duration: 700, easing: Easing.out(Easing.cubic) })
//     );
//   }, []);

//   // Animated style for the SVG Logo container
//   const animatedLogoStyle = useAnimatedStyle(() => ({
//     opacity: logoOpacity.value,
//     transform: [{ scale: logoScale.value }],
//   }));

//   // Animated style for the Text block
//   const animatedTextStyle = useAnimatedStyle(() => ({
//     opacity: textOpacity.value,
//     transform: [{ translateY: textTranslateY.value }],
//   }));

//   return (
//     <View style={styles.container}>
//       {/* Smooth Fade-In / Scale Logo */}
//       <Animated.View style={[styles.logoWrapper, animatedLogoStyle]}>
//         <Svg
//           width={size}
//           height={size}
//           viewBox="0 0 500 500"
//           fill="none"
//           style={style}
//           {...props}
//         >
//           <Defs>
//             {/* Top Blue Gradient */}
//             <LinearGradient id="blueGradient" x1="10%" y1="0%" x2="90%" y2="100%">
//               <Stop offset="0%" stopColor="#00A2FF" />
//               <Stop offset="45%" stopColor="#0072FF" />
//               <Stop offset="100%" stopColor="#0E3A99" />
//             </LinearGradient>

//             {/* Bottom Green Gradient */}
//             <LinearGradient id="greenGradient" x1="0%" y1="100%" x2="100%" y2="0%">
//               <Stop offset="0%" stopColor="#009B66" />
//               <Stop offset="50%" stopColor="#25D366" />
//               <Stop offset="100%" stopColor="#81E043" />
//             </LinearGradient>

//             {/* Core Dot Gradient */}
//             <LinearGradient id="dotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//               <Stop offset="0%" stopColor="#006CDD" />
//               <Stop offset="100%" stopColor="#004FB2" />
//             </LinearGradient>
//           </Defs>

//           <G>
//             {/* Top Blue Flowing Shape */}
//             <Path
//               d="M 240 25 
//                  C 200 25, 120 70, 90 120 
//                  C 65 160, 65 220, 100 260 
//                  C 135 300, 200 320, 260 325 
//                  C 310 329, 340 300, 310 260 
//                  C 280 220, 210 200, 180 180 
//                  C 160 167, 160 145, 185 120 
//                  C 215 90, 320 35, 380 75 
//                  C 410 95, 370 140, 310 170 
//                  C 270 190, 370 135, 395 105 
//                  C 415 80, 360 25, 240 25 Z"
//               fill="url(#blueGradient)"
//             />

//             {/* Upper Blue Ribbon Secondary Path */}
//             <Path
//               d="M 235 25
//                  C 160 25 75 105 75 180
//                  C 75 240 125 285 190 300
//                  C 240 312 285 270 240 235
//                  C 195 200 150 185 180 145
//                  C 205 110 300 55 385 80
//                  C 410 88 385 45 320 30
//                  C 290 23 260 25 235 25 Z"
//               fill="url(#blueGradient)"
//             />

//             {/* Central Dot Element */}
//             <Circle
//               cx="295"
//               cy="185"
//               r="38"
//               fill="url(#dotGradient)"
//             />

//             {/* Bottom Green Flowing Ribbon Path */}
//             <Path
//               d="M 85 400
//                  C 150 470 250 475 320 425
//                  C 380 380 405 300 405 245
//                  C 405 238 395 240 390 250
//                  C 365 310 320 360 250 385
//                  C 180 410 115 390 85 400 Z"
//               fill="url(#greenGradient)"
//             />
//           </G>
//         </Svg>
//       </Animated.View>

//       {/* Smooth Fade-In Title & Subtitle */}
//       <Animated.View style={[styles.textWrapper, animatedTextStyle]}>
//         <Text style={styles.titleText}>
//           smart<Text style={styles.payText}>pay</Text>
//         </Text>
//         <Text style={styles.subText}>C O N N E C T I O N</Text>
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#FFFFFF',
//     flex: 1,
//   },
//   logoWrapper: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   textWrapper: {
//     alignItems: 'center',
//     marginTop: 24,
//   },
//   titleText: {
//     fontSize: 28,
//     fontWeight: '300',
//     letterSpacing: 5,
//     color: '#1A1A1A',
//   },
//   payText: {
//     fontWeight: '700',
//     color: '#0072FF',
//   },
//   subText: {
//     fontSize: 9,
//     letterSpacing: 7,
//     color: '#777777',
//     marginTop: 8,
//   },
// });

// export default SmartPayIntro;
import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient,
  Stop,
  Circle,
  G,
} from 'react-native-svg';

import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

interface SmartPayIntroProps {
  size?: number;
}

/**
 * Original SmartPay logo.
 * Consists of two blue ribbons, one central dot,
 * and one green ribbon.
 */
const SmartPayLogo: React.FC = () => (
  <G>
    {/* Top blue flowing shape */}
    <Path
      d="M 240 25
         C 200 25, 120 70, 90 120
         C 65 160, 65 220, 100 260
         C 135 300, 200 320, 260 325
         C 310 329, 340 300, 310 260
         C 280 220, 210 200, 180 180
         C 160 167, 160 145, 185 120
         C 215 90, 320 35, 380 75
         C 410 95, 370 140, 310 170
         C 270 190, 370 135, 395 105
         C 415 80, 360 25, 240 25 Z"
      fill="url(#blueGradient)"
    />

    {/* Secondary blue ribbon */}
    <Path
      d="M 235 25
         C 160 25 75 105 75 180
         C 75 240 125 285 190 300
         C 240 312 285 270 240 235
         C 195 200 150 185 180 145
         C 205 110 300 55 385 80
         C 410 88 385 45 320 30
         C 290 23 260 25 235 25 Z"
      fill="url(#blueGradient)"
    />

    {/* Central dot */}
    <Circle
      cx="295"
      cy="185"
      r="38"
      fill="url(#dotGradient)"
    />

    {/* Bottom green flowing ribbon */}
    <Path
      d="M 85 400
         C 150 470 250 475 320 425
         C 380 380 405 300 405 245
         C 405 238 395 240 390 250
         C 365 310 320 360 250 385
         C 180 410 115 390 85 400 Z"
      fill="url(#greenGradient)"
    />
  </G>
);

export const SmartPayIntro: React.FC<SmartPayIntroProps> = ({
  size = 220,
}) => {
  // Logo entrance animation
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.78);
  const logoRotate = useSharedValue(-5);

  // Continuous floating animation
  const floatY = useSharedValue(0);

  // Glossy highlight animation
  const glowOpacity = useSharedValue(0.18);

  // Bitcoin-style 3D rotation
  const coinRotation = useSharedValue(0);

  // Wordmark entrance animation
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(18);

  useEffect(() => {
    // Logo fade-in
    logoOpacity.value = withTiming(1, {
      duration: 500,
      easing: Easing.out(Easing.cubic),
    });

    // Logo scale entrance
    logoScale.value = withSpring(1, {
      damping: 13,
      stiffness: 85,
    });

    // Logo slight rotation entrance
    logoRotate.value = withSpring(0, {
      damping: 14,
      stiffness: 70,
    });

    // Gentle floating effect
    floatY.value = withDelay(
      1700,
      withRepeat(
        withTiming(-4, {
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true,
      ),
    );

    // Glossy highlight pulse
    glowOpacity.value = withDelay(
      1200,
      withRepeat(
        withTiming(0.45, {
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true,
      ),
    );

    // Continuous 3D coin rotation
    coinRotation.value = withDelay(
      1800,
      withRepeat(
        withTiming(360, {
          duration: 1800,
          easing: Easing.linear,
        }),
        -1,
        false,
      ),
    );

    // SmartPay wordmark fade-in
    textOpacity.value = withDelay(
      850,
      withTiming(1, {
        duration: 700,
        easing: Easing.out(Easing.cubic),
      }),
    );

    // SmartPay wordmark slide-up
    textTranslateY.value = withDelay(
      850,
      withSpring(0, {
        damping: 16,
        stiffness: 100,
      }),
    );

    return () => {
      cancelAnimation(logoOpacity);
      cancelAnimation(logoScale);
      cancelAnimation(logoRotate);
      cancelAnimation(floatY);
      cancelAnimation(glowOpacity);
      cancelAnimation(coinRotation);
      cancelAnimation(textOpacity);
      cancelAnimation(textTranslateY);
    };
  }, [
    coinRotation,
    floatY,
    glowOpacity,
    logoOpacity,
    logoRotate,
    logoScale,
    textOpacity,
    textTranslateY,
  ]);

  // Entrance and floating styles
  const animatedLogoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { translateY: floatY.value },
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
  }));

  // 3D rotation style
  const animatedCoinStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 800 },
      { rotateY: `${coinRotation.value}deg` },
    ],
  }));

  // Wordmark animation
  const animatedTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  // Glossy highlight opacity
  const animatedHighlightStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <View style={styles.container}>
      {/* 3D rotation wrapper */}
      <Animated.View style={animatedCoinStyle}>
        {/* Entrance and floating wrapper */}
        <Animated.View
          style={[styles.logoWrapper, animatedLogoStyle]}
        >
          <Svg
            width={size}
            height={size}
            viewBox="35 0 410 480"
            fill="none"
          >
            <Defs>
              {/* Blue gradient */}
              <LinearGradient
                id="blueGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <Stop offset="0%" stopColor="#F3F4E6" />
                <Stop offset="24%" stopColor="#D8F0E5" />
                <Stop offset="48%" stopColor="#76DED2" />
                <Stop offset="68%" stopColor="#00B8B9" />
                <Stop offset="100%" stopColor="#00999F" />
              </LinearGradient>

              {/* Green gradient */}
              <LinearGradient
                id="greenGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <Stop offset="0%" stopColor="#D8F0E5" />
                <Stop offset="45%" stopColor="#49CBAF" />
                <Stop offset="100%" stopColor="#008C79" />
              </LinearGradient>

              {/* Central dot gradient */}
              <LinearGradient
                id="dotGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <Stop offset="0%" stopColor="#FFFFFF" />
                <Stop offset="40%" stopColor="#76DED2" />
                <Stop offset="100%" stopColor="#00999F" />
              </LinearGradient>

              {/* Glossy highlight gradient */}
              <LinearGradient
                id="shineGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <Stop
                  offset="0%"
                  stopColor="#FFFFFF"
                  stopOpacity={0.55}
                />
                <Stop
                  offset="50%"
                  stopColor="#FFFFFF"
                  stopOpacity={0.18}
                />
                <Stop
                  offset="100%"
                  stopColor="#FFFFFF"
                  stopOpacity={0}
                />
              </LinearGradient>
            </Defs>

            {/* Original four-part logo */}
            <SmartPayLogo />

            {/* Animated glossy highlight */}
            <Animated.View
              pointerEvents="none"
              style={styles.highlightOverlay}
            >
              <Svg
                width={size}
                height={size}
                viewBox="35 0 410 480"
                fill="none"
              >
                <Path
                  d="M 153 145
                     C 163 118, 184 98, 210 88"
                  stroke="url(#shineGradient)"
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              </Svg>
            </Animated.View>
          </Svg>
        </Animated.View>
      </Animated.View>

      {/* SmartPay wordmark */}
      <Animated.View
        style={[styles.textWrapper, animatedTextStyle]}
      >
        <Text style={styles.titleText}>
          smart<Text style={styles.payText}>pay</Text>
        </Text>

        <Text style={styles.subText}>
          C O N N E C T I O N
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  highlightOverlay: {
    position: 'absolute',
    opacity: 1,
  },

  textWrapper: {
    alignItems: 'center',
    marginTop: 24,
  },

  titleText: {
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 5,
    color: '#1A1A1A',
  },

  payText: {
    fontWeight: '700',
    color: '#009FA5',
  },

  subText: {
    fontSize: 9,
    letterSpacing: 7,
    color: '#777777',
    marginTop: 8,
  },
});

export default SmartPayIntro;



// import React, { useEffect } from 'react';
// import { StyleSheet, View, Text } from 'react-native';
// import Svg, {
//   Path,
//   Defs,
//   LinearGradient,
//   Stop,
// } from 'react-native-svg';

// import Animated, {
//   Easing,
//   cancelAnimation,
//   useAnimatedProps,
//   useAnimatedStyle,
//   useSharedValue,
//   withDelay,
//   withRepeat,
//   withSpring,
//   withTiming,
// } from 'react-native-reanimated';

// interface SmartPayIntroProps {
//   size?: number;
// }

// const AnimatedPath = Animated.createAnimatedComponent(Path);

// const LOGO_PATH = `
//   M 365 105
//   C 330 60, 260 48, 200 76
//   C 135 105, 105 163, 115 220
//   C 125 275, 173 300, 240 300
//   C 300 300, 355 320, 340 365
//   C 325 410, 245 430, 180 400
//   C 150 386, 130 368, 112 345
// `;

// const DRAW_LENGTH = 1600;

// export const SmartPayIntro: React.FC<SmartPayIntroProps> = ({
//   size = 220,
// }) => {
//   // Logo entrance
//   const logoOpacity = useSharedValue(0);
//   const logoScale = useSharedValue(0.78);
//   const logoRotate = useSharedValue(-5);

//   // SVG drawing animation
//   const drawProgress = useSharedValue(0);

//   // Continuous, subtle breathing effect
//   const floatY = useSharedValue(0);
//   const glowOpacity = useSharedValue(0.18);

//   // Wordmark animation
//   const textOpacity = useSharedValue(0);
//   const textTranslateY = useSharedValue(18);

//   useEffect(() => {
//     logoOpacity.value = withTiming(1, {
//       duration: 500,
//       easing: Easing.out(Easing.cubic),
//     });

//     logoScale.value = withSpring(1, {
//       damping: 13,
//       stiffness: 85,
//     });

//     logoRotate.value = withSpring(0, {
//       damping: 14,
//       stiffness: 70,
//     });

//     drawProgress.value = withDelay(
//       150,
//       withTiming(1, {
//         duration: 1600,
//         easing: Easing.inOut(Easing.cubic),
//       }),
//     );

//     // Gentle floating motion after the logo appears
//     floatY.value = withDelay(
//       1700,
//       withRepeat(
//         withTiming(-4, {
//           duration: 1600,
//           easing: Easing.inOut(Easing.ease),
//         }),
//         -1,
//         true,
//       ),
//     );

//     // Subtle highlight breathing
//     glowOpacity.value = withDelay(
//       1200,
//       withRepeat(
//         withTiming(0.45, {
//           duration: 1400,
//           easing: Easing.inOut(Easing.ease),
//         }),
//         -1,
//         true,
//       ),
//     );

//     textOpacity.value = withDelay(
//       850,
//       withTiming(1, {
//         duration: 700,
//         easing: Easing.out(Easing.cubic),
//       }),
//     );

//     textTranslateY.value = withDelay(
//       850,
//       withSpring(0, {
//         damping: 16,
//         stiffness: 100,
//       }),
//     );

//     return () => {
//       cancelAnimation(floatY);
//       cancelAnimation(glowOpacity);
//     };
//   }, []);

//   const animatedLogoStyle = useAnimatedStyle(() => ({
//     opacity: logoOpacity.value,
//     transform: [
//       { translateY: floatY.value },
//       { scale: logoScale.value },
//       { rotate: `${logoRotate.value}deg` },
//     ],
//   }));

//   const animatedTextStyle = useAnimatedStyle(() => ({
//     opacity: textOpacity.value,
//     transform: [{ translateY: textTranslateY.value }],
//   }));

//   const animatedDrawProps = useAnimatedProps(() => ({
//     strokeDashoffset: DRAW_LENGTH * (1 - drawProgress.value),
//   }));

//   const animatedHighlightProps = useAnimatedProps(() => ({
//     opacity: glowOpacity.value,
//   }));

//   return (
//     <View style={styles.container}>
//       <Animated.View style={[styles.logoWrapper, animatedLogoStyle]}>
//         <Svg
//           width={size}
//           height={size}
//           viewBox="35 0 410 480"
//           fill="none"
//         >
//           <Defs>
//             <LinearGradient
//               id="smartPayGradient"
//               x1="0%"
//               y1="0%"
//               x2="80%"
//               y2="100%"
//             >
//               <Stop offset="0%" stopColor="#F3F4E6" />
//               <Stop offset="24%" stopColor="#D8F0E5" />
//               <Stop offset="48%" stopColor="#76DED2" />
//               <Stop offset="68%" stopColor="#00B8B9" />
//               <Stop offset="100%" stopColor="#00999F" />
//             </LinearGradient>

//             <LinearGradient
//               id="smartPayShine"
//               x1="0%"
//               y1="0%"
//               x2="100%"
//               y2="100%"
//             >
//               <Stop
//                 offset="0%"
//                 stopColor="#FFFFFF"
//                 stopOpacity={0.38}
//               />
//               <Stop
//                 offset="45%"
//                 stopColor="#FFFFFF"
//                 stopOpacity={0.10}
//               />
//               <Stop
//                 offset="100%"
//                 stopColor="#FFFFFF"
//                 stopOpacity={0}
//               />
//             </LinearGradient>
//           </Defs>

//           {/* Soft shadow */}
//           <Path
//             d={LOGO_PATH}
//             transform="translate(5 12)"
//             stroke="#006D70"
//             strokeWidth={100}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             opacity={0.13}
//           />

//           {/* Main S drawing animation */}
//           <AnimatedPath
//             d={LOGO_PATH}
//             stroke="url(#smartPayGradient)"
//             strokeWidth={100}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeDasharray={`${DRAW_LENGTH} ${DRAW_LENGTH}`}
//             animatedProps={animatedDrawProps}
//           />

//           {/* Glossy highlight */}
//           <AnimatedPath
//             d={LOGO_PATH}
//             stroke="url(#smartPayShine)"
//             strokeWidth={94}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeDasharray={`${DRAW_LENGTH} ${DRAW_LENGTH}`}
//             animatedProps={animatedDrawProps}
//           />

//           {/* Animated specular highlight */}
//           <AnimatedPath
//             d="M 153 145 C 163 118, 184 98, 210 88"
//             stroke="#FFFFFF"
//             strokeWidth={9}
//             strokeLinecap="round"
//             animatedProps={animatedHighlightProps}
//           />
//         </Svg>
//       </Animated.View>

//       {/* SmartPay text reveal */}
//       <Animated.View style={[styles.textWrapper, animatedTextStyle]}>
//         <Text style={styles.titleText}>
//           smart<Text style={styles.payText}>pay</Text>
//         </Text>

//         <Text style={styles.subText}>
//           C O N N E C T I O N
//         </Text>
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoWrapper: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   textWrapper: {
//     alignItems: 'center',
//     marginTop: 24,
//   },

//   titleText: {
//     fontSize: 28,
//     fontWeight: '300',
//     letterSpacing: 5,
//     color: '#1A1A1A',
//   },

//   payText: {
//     fontWeight: '700',
//     color: '#009FA5',
//   },

//   subText: {
//     fontSize: 9,
//     letterSpacing: 7,
//     color: '#777777',
//     marginTop: 8,
//   },
// });

// export default SmartPayIntro;

