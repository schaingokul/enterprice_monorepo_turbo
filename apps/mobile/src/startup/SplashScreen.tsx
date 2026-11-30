import React, {useEffect, useRef} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import {
  useIsFocused,
} from '@react-navigation/native';
import { useNavigationEngine } from '../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import { COLORS } from '../hrms_app/screens/MainNavigationScreen';
import SmartPayIntro from '../hrms_app/screens/design-lab/Logo';

const SplashScreen: React.FC = () => {
  const navigation = useNavigationEngine();
  const hasNavigated = useRef(false);

  const isFocused = useIsFocused();
  
  const logoOpacity = useRef(
    new Animated.Value(0),
  ).current;

  const logoScale = useRef(
    new Animated.Value(0.75),
  ).current;

  const loadingOpacity = useRef(
    new Animated.Value(0),
  ).current;

  const loadingPosition = useRef(
    new Animated.Value(-80),
  ).current;

  useEffect(() => {
    /*
     * -----------------------------
     * LOGO ANIMATION
     * -----------------------------
     */

    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),

      Animated.spring(logoScale, {
        toValue: 1,
        friction: 7,
        tension: 40,
        useNativeDriver: true,
      }),

      Animated.timing(loadingOpacity, {
        toValue: 1,
        duration: 700,
        delay: 600,
        useNativeDriver: true,
      }),
    ]).start();

    /*
     * -----------------------------
     * LOADING BAR ANIMATION
     * -----------------------------
     */

    const loadingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(loadingPosition, {
          toValue: 80,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),

        Animated.timing(loadingPosition, {
          toValue: -80,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );

    loadingAnimation.start();

    /*
     * -----------------------------
     * SPLASH DURATION
     * -----------------------------
     */

    const timer = setTimeout(async() => {
      loadingAnimation.stop();

        if (!isFocused) {

          console.log(
            '[SplashScreen] Not focused, skipping navigation',
          );

          return;
        }

      try { console.log( '[SplashScreen] Navigating to Welcome', ); 
        await navigation.navigate( 'Welcome', ); 
        console.log( '[SplashScreen] Navigation to Welcome completed', ); 
      } catch (error) { 
        console.error( '[SplashScreen] Navigation to Welcome failed:', error, ); 
      }

    }, 3000);

    return () => {
      clearTimeout(timer);
      loadingAnimation.stop();

    };
  }, [
    logoOpacity,
    logoScale,
    loadingOpacity,
    loadingPosition,
isFocused,
  ]);

  return (
    <View style={styles.container}>

      {/* ----------------------------- */}
      {/* LOGO */}
      {/* ----------------------------- */}

      {/* <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
            transform: [
              {
                scale: logoScale,
              },
            ],
          },
        ]}
      >
        <View style={styles.logo}>
          <Text style={styles.logoText}>
            SmartHR
          </Text>
        </View>
      </Animated.View> */}
      <SmartPayIntro />

      {/* ----------------------------- */}
      {/* LOADING BAR */}
      {/* ----------------------------- */}

      <Animated.View
        style={[
          styles.loadingContainer,
          {
            opacity: loadingOpacity,
          },
        ]}
      >
        <View style={styles.loadingTrack}>

          <Animated.View
            style={[
              styles.loadingBar,
              {
                transform: [
                  {
                    translateX: loadingPosition,
                  },
                ],
              },
            ]}
          />

        </View>
      </Animated.View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  /*
   * -----------------------------
   * LOGO
   * -----------------------------
   */

  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: COLORS.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  logoText: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },

  /*
   * -----------------------------
   * LOADING
   * -----------------------------
   */

  loadingContainer: {
    position: 'absolute',
    bottom: 100,
    width: 180,
    height: 4,
    overflow: 'hidden',
  },

  loadingTrack: {
    width: '100%',
    height: 4,
    backgroundColor: COLORS.deepNavy,
    borderRadius: 4,
    overflow: 'hidden',
  },

  loadingBar: {
    width: 70,
    height: 4,
    backgroundColor: COLORS.iceWhite,
    borderRadius: 4,
  },
});

export default SplashScreen;