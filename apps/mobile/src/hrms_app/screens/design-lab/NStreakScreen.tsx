import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
const { width } = Dimensions.get('window');

// ==========================================
// CUSTOM PALETTE THEME CONFIGURATION
// ==========================================
const PALETTE = {
  aliceBlue: '#E2EFF6',      // Main text & highlights
  paleSky: '#87D7EA',        // Bright border highlights & primary glows
  skyReflection: '#8DBEDC',  // Glass card tint & secondary text
  steelBlue: '#64A4CE',      // Element backgrounds & accent glows
  blueBell: '#4893C6',       // Primary action button fill
};

const COLORS = {
  // Screen background & ambient glowing spots
  screenBackground: '#0B1322', 
  glowSpot1: PALETTE.paleSky,       
  glowSpot2: PALETTE.steelBlue,     

  // Glass Card Colors
  cardBackground: 'rgba(141, 190, 220, 0.1)', 
  cardBorder: 'rgba(135, 215, 234, 0.45)',     
  cardOverlayBg: 'rgba(226, 239, 246, 0.02)',  

  // Interactive Elements & Buttons
  elementBackground: 'rgba(100, 164, 206, 0.18)', 
  elementBorder: 'rgba(141, 190, 220, 0.35)',      

  // Primary Action Button ("START JOURNEY")
  primaryButtonBg: 'rgba(72, 147, 198, 0.4)',     
  primaryButtonBorder: PALETTE.paleSky,            

  // Text & Accents
  textPrimary: PALETTE.aliceBlue,    
  textSecondary: PALETTE.skyReflection, 
  glowAccent: PALETTE.paleSky,      
};

const NStreakScreen = () => {
  return (
     <SafeAreaView style={styles.Safecontainer} edges={['bottom']}>
    <View style={styles.container}>
      {/* Background ambient lighting */}
      <View style={styles.backgroundGlow1} />
      <View style={styles.backgroundGlow2} />

      {/* Main Glassmorphism Card */}
      <View style={styles.glassCard}>

        {/* Inner Overlay Card */}
        <View style={styles.glassCardOverlay}>

          {/* Top Navigation Row */}
          <View style={styles.topRow}>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Text style={styles.backArrow}>{'<'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.followButton} activeOpacity={0.7}>
              <Text style={styles.followText}>Follow</Text>
            </TouchableOpacity>
          </View>

          {/* Center Title Content */}
          <View style={styles.centerContent}>
            <Text style={styles.title}>NStreak</Text>
          </View>

          {/* Bottom Actions Section */}
          <View style={styles.bottomSection}>
            <View style={styles.pillRow}>
              <TouchableOpacity style={styles.pillButton} activeOpacity={0.7}>
                <Text style={styles.pillIcon}>🌐</Text>
                <Text style={styles.pillText}>Destinations</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.pillButtonIconOnly} activeOpacity={0.7}>
                <Text style={styles.pillIcon}>☁️</Text>
              </TouchableOpacity>
            </View>

            {/* Primary Action Button */}
            <TouchableOpacity style={styles.startButton} activeOpacity={0.8}>
              <Text style={styles.startButtonText}>START JOURNEY</Text>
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
    backgroundColor: COLORS.screenBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundGlow1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: COLORS.glowSpot1,
    top: '18%',
    left: '6%',
    opacity: 0.4,
  },
  backgroundGlow2: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: COLORS.glowSpot2,
    bottom: '18%',
    right: '6%',
    opacity: 0.3,
  },
  glassCard: {
    width: width * 0.86,
    height: width * 1.05,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: COLORS.cardBorder,
    backgroundColor: COLORS.cardBackground,
    justifyContent: 'space-between',
    overflow: 'hidden',
    // iOS Soft Glow Shadow
    ...Platform.select({
      ios: {
        shadowColor: COLORS.glowAccent,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.45,
        shadowRadius: 22,
      },
    }),
  },
  glassCardOverlay: {
    ...StyleSheet.absoluteFill,
    padding: 24,
    justifyContent: 'space-between',
    backgroundColor: COLORS.cardOverlayBg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.elementBackground,
    borderWidth: 1,
    borderColor: COLORS.elementBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.elementBackground,
    borderWidth: 1,
    borderColor: COLORS.elementBorder,
  },
  followText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '500',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '400',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-light',
  },
  bottomSection: {
    gap: 12,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 10,
  },
  pillButton: {
    flex: 1,
    flexDirection: 'row',
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.elementBackground,
    borderWidth: 1,
    borderColor: COLORS.elementBorder,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pillButtonIconOnly: {
    width: 50,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.elementBackground,
    borderWidth: 1,
    borderColor: COLORS.elementBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillIcon: {
    fontSize: 14,
  },
  pillText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '400',
  },
  startButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primaryButtonBg,
    borderWidth: 1.5,
    borderColor: COLORS.primaryButtonBorder,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: PALETTE.paleSky,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
      },
    }),
  },
  startButtonText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 1,
  },
});

export default NStreakScreen;