import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import CalendarScreen from '.././auth/Calender';
import { PersonalInfoFormScreen } from '../../../platform/shared/components/form-engine/FormUIscreen';
import { MenuIcon, SearchIcon } from './MemoriesScreen';
import { useScrollTabBars } from '../../../platform/shared/hooks/useScrollTabBar';
import { useCustomTabBarHeight } from '../../../platform/shared/components/navigation/TabBar';


export const COLORS = {
  // Brand Core
  deepNavy: '#001F3F',       // Primary background
  midnightNavy: '#0A2A4A',   // Elevated card background
  surfaceNavy: '#052648',    // Inputs & containers
  gold: '#FFD700',           // Primary accent & CTA
  mutedGold: '#D4AF37',      // Secondary borders & icons
  white: '#FFFFFF',          // High contrast elements

  // Glassmorphism Surfaces
  glassDark: 'rgba(0, 31, 63, 0.75)',
  glassNavy: 'rgba(10, 42, 74, 0.55)',
  glassGold: 'rgba(255, 215, 0, 0.12)',
  glassWhite: 'rgba(255, 255, 255, 0.08)',

  // Glass Borders & Hairlines
  glassBorder: 'rgba(255, 215, 0, 0.20)',         // Subtle gold hairline
  glassBorderStrong: 'rgba(255, 215, 0, 0.45)',   // Active gold border
  glassBorderWhite: 'rgba(255, 255, 255, 0.15)',  // Neutral card border

  // Typography
  textPrimary: '#FFFFFF',                           // 100% Crisp White
  textSecondary: 'rgba(255, 255, 255, 0.70)',     // Muted White
  textMuted: 'rgba(255, 255, 255, 0.45)',         // Placeholders / Subtitles
  textGold: '#FFD700',                              // Accent Headings / Badges
  textOnGold: '#001F3F',                            // Text inside solid Gold buttons

  // Glows & Shadows
  goldGlow: 'rgba(255, 215, 0, 0.35)',              // Active CTA button glow
  goldGlowSoft: 'rgba(255, 215, 0, 0.15)',          // Card ambient lighting
  navyGlow: 'rgba(0, 31, 63, 0.60)',                // Card drop shadow

  // Utility
  divider: 'rgba(255, 215, 0, 0.15)',              // Subtle section separators
  dividerWhite: 'rgba(255, 255, 255, 0.10)',         // List item separators
};

const { width } = Dimensions.get('window');

// Data Types
interface AppItem {
  id: string;
  title: string;
  subtitle: string;
  gradientColors: string[];
  iconType: 'dots' | 'box' | 'trash';
  onPress?: () => void;
}

interface FileItem {
  id: string;
  title: string;
  size: string;
  gradientColors: string[];
  iconType: 'image' | 'file';
  backgroundColor?: string;
  onPress?: () => void;
}
// Updated HR App Management Data with frosted glass gradients and translucent color overlays
const APP_MANAGEMENT_DATA: AppItem[] = [
  {
    id: '1',
    title: 'Onboarding',
    subtitle: '4 Pending',
    gradientColors: ['rgba(255, 215, 0, 0.18)', 'rgba(212, 175, 55, 0.85)'], // Glassy Indigo
    iconType: 'dots',
  },
  {
    id: '2',
    title: 'Leave Apps',
    subtitle: '12 Reviews',
    gradientColors:['rgba(30, 100, 248, 0.22)', 'rgba(2, 11, 30, 0.70)'],// Glassy Royal Blue
    iconType: 'box',
  },
  {
    id: '3',
    title: 'Offboarding',
    subtitle: '2 Exit Tasks',
    gradientColors: ['rgba(124, 58, 237, 0.75)', 'rgba(10, 25, 47, 0.85)'], // Glassy Neon Magenta
    iconType: 'trash',
  },
  {
    id: '4',
    title: 'Attendance',
    subtitle: '98% On-time',
    gradientColors: ['rgba(30, 100, 248, 0.50)', 'rgba(240, 244, 252, 0.12)'],// Glassy Emerald
    iconType: 'dots',
  },
  {
    id: '5',
    title: 'Payroll',
    subtitle: 'Processing',
    gradientColors: ['rgba(6, 182, 212, 0.85)', 'rgba(59, 130, 246, 0.45)'], // Glassy Cyan
    iconType: 'box',
  },
  {
    id: '6',
    title: 'Claims',
    subtitle: '5 Unclaimed',
    gradientColors: ['rgba(245, 158, 11, 0.85)', 'rgba(217, 119, 6, 0.45)'], // Glassy Amber
    iconType: 'trash',
  },
];
// Frosted Glass Effect Styles
const glassyStyles = StyleSheet.create({
  glassyIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.45)', // Translucent frosted rim
    shadowColor: COLORS.glassGold,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
});
// Updated HR File Management Data with translucent glassy gradient overlays
const FILE_MANAGEMENT_DATA: FileItem[] = [
  {
    id: '1',
    title: 'Contracts',
    size: '142 Files',
    gradientColors: ['rgba(99, 102, 241, 0.85)', 'rgba(79, 70, 229, 0.45)'], // Glassy Indigo
    iconType: 'image',
    backgroundColor: COLORS.glassWhite,
  },
  {
    id: '2',
    title: 'Policies',
    size: '18 Docs',
    gradientColors: ['rgba(59, 130, 246, 0.85)', 'rgba(29, 78, 216, 0.45)'], // Glassy Royal Blue
    iconType: 'file',
    backgroundColor: COLORS.glassWhite,
  },
  {
    id: '3',
    title: 'Tax Forms',
    size: '85 Docs',
    gradientColors: ['rgba(16, 185, 129, 0.85)', 'rgba(5, 150, 105, 0.45)'], // Glassy Emerald
    iconType: 'image',
    backgroundColor: COLORS.glassWhite,
  },
  {
    id: '4',
    title: 'Reports',
    size: '24 Sheets',
    gradientColors: ['rgba(6, 182, 212, 0.85)', 'rgba(59, 130, 246, 0.45)'], // Glassy Cyan
    iconType: 'file',
    backgroundColor: COLORS.glassWhite,
  },
];

// Helper Icon Renderer
const RenderIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'dots':
      return (
        <>
          <View style={styles.dotsRow}>
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
          <View style={styles.dotsRow}>
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </>
      );
    case 'box':
      return <View style={styles.boxIconInner} />;
    case 'trash':
      return (
        <>
          <View style={styles.trashCanTop} />
          <View style={styles.trashCanBody} />
        </>
      );
    case 'image':
      return (
        <>
          <View style={styles.sunCircle} />
          <View style={styles.mountainShape} />
        </>
      );
    case 'file':
      return (
        <>
          <View style={styles.docLine} />
          <View style={styles.docLineShort} />
        </>
      );
    default:
      return null;
  }
};

// Reusable Section: App Management List
// Component with frosted glass styling applied to the icon container
const AppManagementSection = ({ data }: { data: AppItem[] }) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>Employee Management</Text>
    <View style={styles.appGrid}>
      {data.map((item) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.7}
          style={styles.appCardItem}
          onPress={item.onPress}
        >
          <LinearGradient 
            colors={item.gradientColors} 
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={glassyStyles.glassyIconBox}
          >
            <RenderIcon type={item.iconType} />
          </LinearGradient>
          <Text style={styles.appItemTitle}>{item.title}</Text>
          <Text style={styles.appItemSub}>{item.subtitle}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

// Glassy styling specific to the file management icon containers
const glassyFileStyles = StyleSheet.create({
  glassyFileIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.5)', // Translucent frosted rim
    shadowColor: COLORS.mutedGold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
});

// Reusable Section: File Management List
// Reusable Section: File Management List with Frosted Glass Icons
const FileManagementSection = ({ data }: { data: FileItem[] }) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>HR Documents</Text>
    <View style={styles.fileRow}>
      {data.map((item) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.7}
          style={[styles.fileCard, { backgroundColor: item.backgroundColor || COLORS.glassWhite }]}
          onPress={item.onPress}
        >
          <LinearGradient
            colors={item.gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={glassyFileStyles.glassyFileIconBox}
          >
            <RenderIcon type={item.iconType} />
          </LinearGradient>
          <View style={styles.fileTextContainer}>
            <Text style={styles.fileTitle}>{item.title}</Text>
            <Text style={styles.fileSize}>{item.size}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);
const MasterCleanScreen: React.FC = () => {

    const { scrollProps, isTabBarVisible } = useScrollTabBars();
    
    // 🛡️ Always use static padding offset (e.g., 86px for Gesture / 110px for 3-Button)
    const dynamicTabBarPadding = useCustomTabBarHeight(isTabBarVisible);
    
  return (
    <>
   
    <View style={styles.container}>
    {/* <ScrollView 
      contentContainerStyle={[
       
        { paddingBottom: dynamicTabBarPadding } // 🎯 Dynamic static padding offset
      ]} 
      showsVerticalScrollIndicator={false}
    > */}

        {/* Performance & Appraisal Section */}

             
        
        {/* <View style={styles.garbageSection}>
          <View style={styles.circularContainer}>
            <Svg width="120" height="120" viewBox="0 0 120 120">
              <Defs>
                <SvgGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <Stop offset="0%" stopColor={COLORS.mutedGold} />
                  <Stop offset="100%" stopColor="#00C6FF" />
                </SvgGradient>
              </Defs>
              <Circle cx="60" cy="60" r="48" stroke={COLORS.glassWhite} strokeWidth="12" fill="none" />
              <Circle
                cx="60"
                cy="60"
                r="48"
                stroke="url(#grad)"
                strokeWidth="12"
                strokeDasharray="301"
                strokeDashoffset="75"
                strokeLinecap="round"
                fill="none"
                transform="rotate(-90 60 60)"
              />
            </Svg>
            <View style={styles.circularTextOverlay}>
              <Text style={styles.garbageValueText}>88%</Text>
            </View>
          </View>

          <View style={styles.garbageDetails}>
            <Text style={styles.garbageTitle}>Q3 Appraisals</Text>
            <Text style={styles.garbageSubtitle}>
              32 Reviews remaining{'\n'}Deadline in 5 days
            </Text>
          </View>
        </View> */}

       

        {/* Reusable App Management Section */}
        {/* <AppManagementSection data={APP_MANAGEMENT_DATA} /> */}

        {/* Reusable File Management Section */}
        {/* <FileManagementSection data={FILE_MANAGEMENT_DATA} /> */}

      {/* </ScrollView> */}
       <PersonalInfoFormScreen />
    </View>
  
    </>
  );
};

export default MasterCleanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  
  /* Garbage Section */
  garbageSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 28,
  },
  circularContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circularTextOverlay: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  garbageValueText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.goldGlow,
  },
  garbageDetails: {
    flex: 1,
    marginLeft: 16,
  },
  garbageTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.goldGlow,
    marginBottom: 6,
  },
  garbageSubtitle: {
    fontSize: 12,
    color: COLORS.goldGlow,
    lineHeight: 18,
  },

  /* Clear Button */
  clearBtnWrapper: {
    marginHorizontal: 24,
    marginTop: 24,
    shadowColor: COLORS.goldGlow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  clearBtnGradient: {
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  clearBtnText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },

  /* Reusable Section Styles */
  sectionContainer: {
    marginTop: 28,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.deepNavy,
    marginBottom: 16,
  },

  /* Grid Layout Adjustments */
  appGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  appCardItem: {
    alignItems: 'center',
    width: (width - 48 - 32) / 3,
    marginBottom: 16,
  },
  appIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: COLORS.deepNavy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  appItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.deepNavy,
    textAlign: 'center',
  },
  appItemSub: {
    fontSize: 11,
    color: 'rgba(3,17,48,0.45)',
    marginTop: 2,
    textAlign: 'center',
  },

  /* File Management Styles */
  fileRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  fileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: (width - 48 - 12) / 2,
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  fileIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  fileTextContainer: {
    marginLeft: 10,
  },
  fileTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.deepNavy,
  },
  fileSize: {
    fontSize: 11,
    color: 'rgba(3,17,48,0.45)',
    marginTop: 2,
  },

  /* Icon Helpers */
  dotsRow: {
    flexDirection: 'row',
    marginVertical: 2,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.white,
    marginHorizontal: 2,
  },
  boxIconInner: {
    width: 24,
    height: 18,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderRadius: 4,
  },
  trashCanTop: {
    width: 20,
    height: 3,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    marginBottom: 2,
  },
  trashCanBody: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  sunCircle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.white,
    position: 'absolute',
    top: 8,
    left: 8,
  },
  mountainShape: {
    width: 20,
    height: 20,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.white,
    position: 'absolute',
    bottom: 4,
  },
  docLine: {
    width: 18,
    height: 2.5,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    marginBottom: 4,
  },
  docLineShort: {
    width: 12,
    height: 2.5,
    backgroundColor: COLORS.white,
    borderRadius: 2,
  },


});