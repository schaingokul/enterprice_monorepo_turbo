import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {SafeAreaView} from 'react-native-safe-area-context';

// App Color Palette
export const COLORS = {
  primaryBlue: '#6088d2',       // Requested primary color
  primaryBlueDark: '#4a6fb3',   // Darker accent blue
  white: '#FFFFFF',             // White card / background elements
  textDark: '#1E293B',          // Contrast card text color
  textMuted: '#64748B',         // Secondary card text
  mutedGold: '#D4AF37',         // Completed status accent
  shadowColor: '#1E293B',
};

interface StepItem {
  id: number;
  title: string;
  iconName: string;
  status: 'completed' | 'begin';
}

const steps: StepItem[] = [
  { id: 1, title: 'Welcome', iconName: 'door-open', status: 'completed' },
  { id: 2, title: 'Company Credentials', iconName: 'lock-outline', status: 'completed' },
  { id: 3, title: 'Fingerprint Setup', iconName: 'fingerprint', status: 'begin' },
  { id: 4, title: 'Face Recognition', iconName: 'face-recognition', status: 'begin' },
  { id: 5, title: 'Personal Info', iconName: 'account-outline', status: 'begin' },
  { id: 6, title: 'Education', iconName: 'school-outline', status: 'begin' },
  { id: 7, title: 'Experience', iconName: 'briefcase-outline', status: 'begin' },
  { id: 8, title: 'Certifications', iconName: 'certificate-outline', status: 'begin' },
  { id: 9, title: 'References', iconName: 'account-group-outline', status: 'begin' },
  { id: 10, title: 'Pay Setup', iconName: 'card-account-details-outline', status: 'begin' },
  { id: 11, title: 'Tax Setup', iconName: 'bank-outline', status: 'begin' },
  { id: 12, title: 'Documents', iconName: 'file-document-outline', status: 'begin' },
  { id: 13, title: 'Declarations', iconName: 'file-sign', status: 'begin' },
];

const TAB_BAR_HEIGHT = 10; // Standard bottom tab navigation height

const GetStartedScreen: React.FC = () => {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Dynamic Progress Calculation
  const completedSteps = steps.filter((s) => s.status === 'completed').length;
  const progressPercent = Math.round((completedSteps / steps.length) * 100);

  // Dynamic Card Width Calculation for 2 Columns
  const cardWidth = (width - 48) / 2;

  // Fully calculated paddingBottom: TabBar height + Safe Insets + Device Height Buffer
  const dynamicPaddingBottom = insets.bottom + Math.max(height * 0.05, 10);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: dynamicPaddingBottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Title & Progress Header */}
        <View style={styles.titleRow}>
          <Text style={styles.mainTitle}>Get Started</Text>
          <Text style={styles.progressText}>Total Progress {progressPercent}%</Text>
        </View>

        {/* Cards Grid */}
        <View style={styles.gridContainer}>
          {steps.map((item) => (
            <View key={item.id} style={[styles.card, { width: cardWidth }]}>
              {/* Icon Container with #6088d2 */}
              <View style={styles.iconCircle}>
                <Icon name={item.iconName} size={32} color={COLORS.primaryBlue} />
              </View>

              {/* Step Title inside White Card */}
              <Text style={styles.cardTitle}>{item.title}</Text>

              {/* Action / Status Indicator */}
              {item.status === 'completed' ? (
                <View style={styles.completedContainer}>
                  <Icon name="check-circle" size={26} color='#3d4a61' />
                </View>
              ) : (
                <TouchableOpacity style={styles.beginButton} activeOpacity={0.8}>
                  <Text style={styles.beginButtonText}>Begin</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white, // Primary background (#6088d2)
  },
  scrollContent: {
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 8,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3d4a61',
  },
  progressText: {
    fontSize: 14,
    color: '#3d4a61',
    fontWeight: '600',
    opacity: 0.9,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: COLORS.white, // White Card Background
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: Platform.OS === 'ios' ? 0.12 : 0.2,
    shadowRadius: 8,
    elevation: 4,
    height: 190,
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primaryBlue, // Circular border using #6088d2
    backgroundColor: 'rgba(96, 136, 210, 0.1)', // Light tint of #6088d2
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  beginButton: {
    backgroundColor: COLORS.primaryBlue, // Action button with #6088d2
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 20,
  },
  beginButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  completedContainer: {
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GetStartedScreen;