import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';
import { useNavigationEngine } from './src/platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import { HRMSRoute } from './src/hrms_app/navigation/routes/routeNames';
import { Screen } from './src/platform/shared/components/layouts/Screen/Screen';
import { COLORS } from './src/hrms_app/screens/MainNavigationScreen';


const WelcomeScreen = () => {
  
  const navigation = useNavigationEngine();
    
  const { width, height } = useWindowDimensions();

  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [spinValue]);

  const rotate = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const titleSize = Math.min(width * 0.105, 52);
  const spinnerSize = Math.min(width * 0.095, 54);

      const handleGetStarted = async () => {

  const result = await navigation.navigate('AuthStack', {
  screen: 'ClientLogin',
});

    console.log(
      '[IntroScreen] Navigation result:',
      result,
    );
  };

  return (
    <View style={styles.container}>
      {/* <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      /> */}

      {/* <SafeAreaView style={styles.safeArea}> */}
          <Screen style={styles.safeArea} edges={['top', 'bottom']} statusBarColor="transparent" statusBarStyle="light-content" backgroundColor={COLORS.deepNavy}>
             
        {/* Background */}
        <LinearGradient
  colors={[
    COLORS.deepNavy,
    COLORS.deepNavy,
    COLORS.primaryBlue,
    '#4A7FF5',
    COLORS.iceWhite,
    COLORS.white,
  ]}
  locations={[0, 0.43, 0.52, 0.66, 0.84, 1]}
  start={{ x: 0.5, y: 0 }}
  end={{ x: 0.5, y: 1 }}
  style={StyleSheet.absoluteFill}
/>

        {/* Welcome Content */}
        <View
          style={[
            styles.content,
            {
              paddingTop: height * 0.245,
              paddingHorizontal: width * 0.135,
            },
          ]}
        >
          <Text
            style={[
              styles.title,
              {
                fontSize: titleSize,
                lineHeight: titleSize * 1.15,
              },
            ]}
          >
            Welcome,
          </Text>

          <Text
            style={[
              styles.title,
              {
                fontSize: titleSize,
                lineHeight: titleSize * 1.15,
              },
            ]}
          >
            Smart HR
          </Text>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          {/* Get Started */}
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.getStartedButton}
            onPress={handleGetStarted}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        </View>
        </Screen>
      {/* </SafeAreaView> */}
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  safeArea: {
    flex: 1,
    overflow: 'hidden',
  },

  content: {
    flex: 1,
  },

  title: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: -1.2,
  },

  bottomSection: {
    position: 'absolute',
    bottom: '5%',
    alignSelf: 'center',
    alignItems: 'center',
  },

  spinner: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderTopColor: 'transparent',
  },

 getStartedButton: {
  marginTop: 20,
  paddingVertical: 14,
  paddingHorizontal: 32,
  borderRadius: 30,
  backgroundColor: COLORS.deepNavy,
},

getStartedText: {
  color: COLORS.white,
  fontSize: 16,
  fontWeight: '600',
},
});