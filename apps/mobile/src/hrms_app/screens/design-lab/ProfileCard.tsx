import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,

  Dimensions,
  Platform,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import {  SafeAreaView,} from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Reusable Glass Layer for cross-platform support
const GlassBackground: React.FC<{
  blurAmount?: number;
  gradientColors?: string[];
}> = ({
  blurAmount = 25,
  gradientColors = ['rgba(255, 255, 255, 0.22)', 'rgba(255, 255, 255, 0.08)'],
}) => {
  if (Platform.OS === 'ios') {
    return (
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.3)"
      />
    );
  }

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={StyleSheet.absoluteFill}
    />
  );
};

const ProfileCardScreen = () => {
  return (
    <SafeAreaView style={styles.Safecontainer} edges={['bottom']}>
    <View style={styles.container}>
      {/* Background Gradient & Light Refraction Orbs */}
      <View style={styles.backgroundContainer}>
        {/* <LinearGradient
          colors={['#185DF1', '#031130']}
          style={StyleSheet.absoluteFill}
        /> */}
        <View style={styles.topLightGlow} />
        <View style={styles.bottomDarkGlow} />
        <View style={styles.accentGlow} />
      </View>

      <View style={styles.safeArea}>
        {/* Main Card Container[cite: 1] */}
        <View style={styles.cardContainer}>
          <GlassBackground blurAmount={20} />

          <View style={styles.cardContent}>
            {/* Avatar Section[cite: 1] */}
            <View style={styles.avatarWrapper}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
                }}
                style={styles.avatar}
              />
            </View>

            {/* Profile Information[cite: 1] */}
            <Text style={styles.name}>Kasun Dilanka</Text>
            <Text style={styles.tagline}>
              "Designer who creates delightful experiences"
            </Text>

            {/* Stats Row[cite: 1] */}
            <View style={styles.statsRow}>
              <View style={styles.statBoxContainer}>
                <GlassBackground blurAmount={12} />
                <View style={styles.innerStatBox}>
                  <Text style={styles.statNumber}>144</Text>
                  <Text style={styles.statLabel}>Projects</Text>
                </View>
              </View>

              <View style={styles.statBoxContainer}>
                <GlassBackground blurAmount={12} />
                <View style={styles.innerStatBox}>
                  <Text style={styles.statNumber}>604</Text>
                  <Text style={styles.statLabel}>Likes</Text>
                </View>
              </View>

              <View style={styles.statBoxContainer}>
                <GlassBackground blurAmount={12} />
                <View style={styles.innerStatBox}>
                  <Text style={styles.statNumber}>44</Text>
                  <Text style={styles.statLabel}>Comments</Text>
                </View>
              </View>
            </View>

            {/* Social Row[cite: 1] */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialBoxContainer}
                activeOpacity={0.8}>
                <GlassBackground blurAmount={15} />
                <View style={styles.innerSocialBox}>
                  <Text style={styles.socialButtonText}>in  LinkedIn</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialBoxContainer}
                activeOpacity={0.8}>
                <GlassBackground blurAmount={15} />
                <View style={styles.innerSocialBox}>
                  <Text style={styles.socialButtonText}>Bē  Behance</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Contact Button[cite: 1] */}
            <TouchableOpacity style={styles.contactButton} activeOpacity={0.9}>
              <Text style={styles.contactButtonText}>✈  Contact me</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Safecontainer: {
    flex: 1,
   
  },
container: {
    flex: 1,
    backgroundColor: '#031130',
  },
  // Abstract Background Refractions
  backgroundContainer: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  topLightGlow: {
    position: 'absolute',
    top: -40,
    left: -20,
    width: width * 0.85,
    height: width * 0.85,
    borderRadius: (width * 0.85) / 2,
    backgroundColor: '#6ec2fb',
    opacity: 0.65,
  },
  bottomDarkGlow: {
    position: 'absolute',
    bottom: -60,
    right: -40,
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: (width * 0.9) / 2,
    backgroundColor: '#05318a',
    opacity: 0.85,
  },
  accentGlow: {
    position: 'absolute',
    top: '40%',
    right: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#2b82f6',
    opacity: 0.6,
  },

  safeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  // Main Card Wrapper
  cardContainer: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 36,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)', // Highlights the glass rim
    ...Platform.select({
      ios: {
        shadowColor: '#001c52',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.4,
        shadowRadius: 30,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  cardContent: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },

  // Avatar
  avatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    overflow: 'hidden',
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },

  // Text Styling
  name: {
    fontSize: 23,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.88)',
    textAlign: 'center',
    marginBottom: 24,
    fontStyle: 'italic',
    paddingHorizontal: 8,
  },

  // Stats Grid
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 14,
  },
  statBoxContainer: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  innerStatBox: {
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '500',
  },

  // Social Row
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  socialBoxContainer: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  innerSocialBox: {
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },

  // Contact Me Button
  contactButton: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#185DF1',
  },
});

export default ProfileCardScreen;