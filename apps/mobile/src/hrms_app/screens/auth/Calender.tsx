import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
const { width } = Dimensions.get('window');

// Calendar grid data
const days = [
  { day: 1, active: false, highlighted: false },
  { day: 2, active: false, highlighted: false },
  { day: 3, active: false, highlighted: false },
  { day: 4, active: false, highlighted: false },
  { day: 5, active: false, highlighted: false },
  { day: 6, active: false, highlighted: false },
  { day: 7, active: false, highlighted: false },
  { day: 8, active: false, highlighted: false },
  { day: 9, active: false, highlighted: false },
  { day: 10, selected: true, highlighted: false },
  { day: 11, active: false, highlighted: false },
  { day: 12, active: true, highlighted: true },
  { day: 16, active: false, highlighted: false },
  { day: 14, active: true, highlighted: true },
  { day: 15, active: false, highlighted: false },
  { day: 16, active: false, highlighted: false },
  { day: 17, active: false, highlighted: false },
  { day: 18, active: true, highlighted: true },
  { day: 19, active: false, highlighted: false },
  { day: 20, active: true, highlighted: true },
  { day: 21, active: false, highlighted: false },
  { day: 23, active: false, highlighted: false },
  { day: 24, active: false, highlighted: false },
  { day: 25, active: true, highlighted: true },
  { day: 26, active: false, highlighted: false },
  { day: 27, active: false, highlighted: false },
  { day: 28, active: true, highlighted: true },
  { day: 29, active: false, highlighted: false },
  { day: 30, active: false, highlighted: false },
  { day: 1, isNextMonth: true },
  { day: 2, active: true, highlighted: true },
  { day: 3, isNextMonth: true },
  { day: 4, isNextMonth: true },
  { day: 5, isNextMonth: true },
  { day: 6, isNextMonth: true },
  { day: 7, isNextMonth: true },
];

// Lightweight Custom Icon Components using Pure React Native Views
const ChevronLeftIcon = () => (
  <View style={styles.chevronLeftShape} />
);

const ChevronRightIcon = () => (
  <View style={styles.chevronRightShape} />
);

const ClockIcon = () => (
  <View style={styles.clockCircle}>
    <View style={styles.clockHandHour} />
    <View style={styles.clockHandMinute} />
  </View>
);

const PlusIcon = () => (
  <View style={styles.plusContainer}>
    <View style={styles.plusHorizontal} />
    <View style={styles.plusVertical} />
  </View>
);

const CalendarScreen: React.FC = () => {
  const navigation = useNavigationEngine();

  
    const handleSignUp = async () => {
    console.log('========== PUSH TEST ==========');
    console.log('[LoginScreen] 1. Button clicked');
    console.log('[LoginScreen] 2. navigation object:', navigation);
    console.log('[LoginScreen] 3. push function:', navigation.push);
  
    try {
        const result = await navigation.navigate('AuthStack', {
    screen: 'inspo',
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
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle="dark-content"
        />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header Navigation */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn}>
            <ChevronLeftIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>November 2025</Text>
          <TouchableOpacity style={styles.iconBtn}>
            <ChevronRightIcon />
          </TouchableOpacity>
        </View>

        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          <View style={styles.grid}>
            {days.map((item, index) => {
              const isSelected = item.selected;
              const isHighlighted = item.highlighted;

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dayCell,
                    isHighlighted && styles.highlightedCell,
                    isSelected && styles.selectedCell,
                  ]}
                  activeOpacity={0.8}
                onPress={handleSignUp} 
                >
                  <Text
                    style={[
                      styles.dayText,
                      item.isNextMonth && styles.nextMonthText,
                      isSelected && styles.selectedDayText,
                    ]}
                  >
                    {item.day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Today's Meeting Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Today's meeting</Text>

          {/* Meeting Item 1 */}
          <View style={styles.meetingItem}>
            <View style={styles.meetingLeft}>
              <Image
                source={{ uri: 'https://avatar.iran.liara.run/public/30' }}
                style={styles.avatar}
              />
              <ClockIcon />
              <Text style={styles.meetingTime}>1.30 AM - 2.00 AM</Text>
            </View>
            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Join meet</Text>
            </TouchableOpacity>
          </View>

          {/* Meeting Item 2 */}
          <View style={styles.meetingItem}>
            <View style={styles.meetingLeft}>
              <Image
                source={{ uri: 'https://avatar.iran.liara.run/public/32' }}
                style={styles.avatar}
              />
              <ClockIcon />
              <Text style={styles.meetingTime}>2.40 AM - 3.30 AM</Text>
            </View>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Join meet</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Project Card */}
        <View style={styles.card}>
          <View style={styles.projectHeader}>
            <Text style={styles.projectTitle}>Delivery App UI Kit</Text>
            <View style={styles.boxIconContainer}>
              <Text style={{ fontSize: 16 }}>📦</Text>
            </View>
          </View>
          
          <Text style={styles.projectDesc}>
            We got a project to make a delivery ui kit called Foodnow...
          </Text>

          {/* Avatars */}
        <View style={styles.avatarRow}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
              style={[styles.stackedAvatar, { zIndex: 5 }]}
            />
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=33' }}
              style={[styles.stackedAvatar, { marginLeft: -12, zIndex: 4 }]}
            />
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=68' }}
              style={[styles.stackedAvatar, { marginLeft: -12, zIndex: 3 }]}
            />
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=47' }}
              style={[styles.stackedAvatar, { marginLeft: -12, zIndex: 2 }]}
            />
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=60' }}
              style={[styles.stackedAvatar, { marginLeft: -12, zIndex: 1 }]}
            />
            <Text style={styles.moreAvatars}>+1M</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressHeader}>
            <Text style={styles.progressPercent}>75%</Text>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: '75%' }]} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CalendarScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F9',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  calendarCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayCell: {
    width: (width - 72) / 6,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#F8F9FB',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  highlightedCell: {
    backgroundColor: '#FDEBB3',
  },
  selectedCell: {
    backgroundColor: '#1C1C1E',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  nextMonthText: {
    color: '#A0A5BA',
  },
  selectedDayText: {
    color: '#FFF',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  meetingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  meetingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  meetingTime: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    marginLeft: 6,
  },
  primaryBtn: {
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  primaryBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  secondaryBtn: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  secondaryBtnText: {
    color: '#1A1A1A',
    fontSize: 12,
    fontWeight: '600',
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  boxIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#EBF0F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  projectDesc: {
    fontSize: 13,
    color: '#666',
    marginVertical: 10,
    lineHeight: 18,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  stackedAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  moreAvatars: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  progressHeader: {
    alignItems: 'flex-end',
    marginBottom: 6,
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#EAE6F8',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#CBB2FE',
    borderRadius: 6,
  },
  bottomNavContainer: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomNav: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFF',
    height: 56,
    borderRadius: 28,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1.5,
    borderColor: '#000',
  },
  navItem: {
    padding: 8,
  },
  fabBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#000',
  },

  /* Custom Pure CSS Shapes */
  chevronLeftShape: {
    width: 8,
    height: 8,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#333',
    transform: [{ rotate: '45deg' }],
  },
  chevronRightShape: {
    width: 8,
    height: 8,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: '#333',
    transform: [{ rotate: '45deg' }],
  },
  clockCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#888',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockHandHour: {
    position: 'absolute',
    width: 1.5,
    height: 5,
    backgroundColor: '#888',
    top: 2,
  },
  clockHandMinute: {
    position: 'absolute',
    width: 4,
    height: 1.5,
    backgroundColor: '#888',
    right: 2,
  },
  plusContainer: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusHorizontal: {
    position: 'absolute',
    width: 14,
    height: 2,
    backgroundColor: '#000',
  },
  plusVertical: {
    position: 'absolute',
    width: 2,
    height: 14,
    backgroundColor: '#000',
  },
});