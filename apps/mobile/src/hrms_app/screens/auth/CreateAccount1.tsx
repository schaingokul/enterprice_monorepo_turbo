import React, { useState } from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import { COLORS } from '../MainNavigationScreen';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const DESIGN_WIDTH = 410;
const DESIGN_HEIGHT = 892;

const scale = (size: number) => (SCREEN_WIDTH / DESIGN_WIDTH) * size;

const verticalScale = (size: number) => (SCREEN_HEIGHT / DESIGN_HEIGHT) * size;

const LoginScreen: React.FC = () => {

  const navigation = useNavigationEngine();
   
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = () => {
    console.log('Email:', email);
    console.log('Password:', password);
    
  };

  const handleForgotPassword = () => {
    console.log('Forgot password');
  };

  const handleSignUp = async () => {
  console.log('========== PUSH TEST ==========');
  console.log('[LoginScreen] 1. Button clicked');
  console.log('[LoginScreen] 2. navigation object:', navigation);
  console.log('[LoginScreen] 3. push function:', navigation.push);

  try {
    const result = await navigation.navigate('HRMSDrawer', {
      screen: 'MainTabs',
      params: { screen: 'Home' },
    });

    console.log(
      '[LoginScreen] 4. PUSH RESULT:',
      result,
    );
  } catch (error) {
    console.error(
      '[LoginScreen] 4. PUSH ERROR:',
      error,
    );
  }

  console.log('========== PUSH TEST END ==========');
};

  return (
    <SafeAreaView style={styles.safeArea}
    edges={['top', 'bottom']}>
       <StatusBar
    translucent
    backgroundColor="transparent"
    barStyle="light-content"
  />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* =========================
              Header / Abstract Design
          ========================== */}
          <View style={[styles.headerContainer, styles.borderLayout]}>
            <Svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${DESIGN_WIDTH} 350`}
              preserveAspectRatio="none"
              style={StyleSheet.absoluteFill}
            >
              {/* Main dark background */}

              {/* Coral / Orange shape */}
              <Path
                d="
                  M 0 0
                  L 220 0
                  C 210 18 195 31 175 38
                  C 150 47 125 43 102 51
                  C 72 61 55 79 43 104
                  C 30 130 16 145 0 150
                  Z
                "
                fill="#F98D72"
              />

              {/* Blue shape */}
            </Svg>

             <View style={styles.welcomeContainer}>
                <Text style={styles.welcomeText}>Welcome To</Text>
                <Text style={styles.welcomeText}>Users Login</Text>
                <Text style={styles.welcomeText}></Text>
              </View>
          </View>

          {/* =========================
              Login Form
          ========================== */}
          <View style={styles.formContainer}>
            {/* Email */}
            <View style={styles.inputContainer}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your Email"
                placeholderTextColor="#C9C9C9"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                style={styles.input}
              />
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor="#C9C9C9"
                secureTextEntry
                style={styles.input}
              />
            </View>

            {/* Sign In */}
            <View style={styles.signInRow}>
              <Text style={styles.signInText}>Sign in</Text>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleSignUp}
                style={styles.arrowButton}
              >
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleForgotPassword}
              style={styles.forgotButton}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* =========================
              Sign Up
          ========================== */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don't have an account? </Text>

            <TouchableOpacity activeOpacity={0.7} onPress={handleSignUp}>
              <Text style={styles.signupLink}>Sign up.</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

/* =========================================
   Styles
========================================= */

/* =========================================
   Styles
========================================= */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.deepNavy,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.deepNavy,
  },

  scrollContent: {
    flexGrow: 1,
    backgroundColor: COLORS.deepNavy,
    paddingBottom: verticalScale(20),
  },

  /* =========================
     Header
  ========================== */

  headerContainer: {
    width: '100%',
    height: verticalScale(350),
    overflow: 'hidden',
    position: 'relative',
  },

  borderLayout: {
    // borderWidth: 5,
    // borderColor: COLORS.primaryBlue,
    // borderStyle: 'solid',
  },

  welcomeContainer: {
    position: 'absolute',
    left: scale(45),
    top: verticalScale(145),
  },

  welcomeText: {
    color: COLORS.iceWhite,
    fontSize: scale(38),
    lineHeight: scale(47),
    fontWeight: '500',
    letterSpacing: -0.5,
  },

  /* =========================
     Form
  ========================== */

  formContainer: {
    marginTop: verticalScale(48),
    paddingHorizontal: scale(55),
  },

  inputContainer: {
    height: verticalScale(58),
    justifyContent: 'flex-end',
    marginBottom: verticalScale(10),
  },

  input: {
    height: verticalScale(48),
    paddingHorizontal: 0,
    paddingVertical: 0,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,

    color: COLORS.textPrimary,
    fontSize: scale(16),
    fontWeight: '400',
  },

  /* =========================
     Sign In
  ========================== */

  signInRow: {
    marginTop: verticalScale(25),

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  signInText: {
    fontSize: scale(34),
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: -0.5,
  },

  arrowButton: {
    width: scale(68),
    height: scale(68),
    borderRadius: scale(34),

    backgroundColor: COLORS.primaryBlue,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: scale(0),
  },

  arrow: {
    color: COLORS.white,
    fontSize: scale(46),
    lineHeight: scale(50),
    fontWeight: '300',

    marginTop: -scale(5),
    marginLeft: scale(3),
  },

  /* =========================
     Forgot Password
  ========================== */

  forgotButton: {
    alignSelf: 'flex-start',
    marginTop: verticalScale(20),
  },

  forgotText: {
    color: COLORS.textSecondary,
    fontSize: scale(13),
    textDecorationLine: 'underline',
    fontWeight: '500',
  },

  /* =========================
     Sign Up
  ========================== */

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 'auto',
    paddingTop: verticalScale(100),
    paddingBottom: verticalScale(5),
  },

  signupText: {
    color: COLORS.textSecondary,
    fontSize: scale(12),
  },

  signupLink: {
    color: COLORS.iceWhite,
    fontSize: scale(12),
    fontWeight: '500',
  },
});
