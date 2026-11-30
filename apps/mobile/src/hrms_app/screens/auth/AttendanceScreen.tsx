import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Animated,
  Easing,
  Alert,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../../../platform/shared/components/Header/Header';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

const { width } = Dimensions.get('window');

export const COLORS = {
  deepNavy: '#40537b',
  primaryBlue: '#185DF1',
  iceWhite: '#F3F7FE',
  white: '#FFFFFF',

  // Glass / Overlays
  glassDark: 'rgba(3,17,48,0.06)',
  glassBlue: 'rgba(24,93,241,0.08)',
  glassIce: 'rgba(3,17,48,0.04)',
  glassWhite: 'rgba(3,17,48,0.03)',

  // Glass borders
  glassBorder: 'rgba(3,17,48,0.12)',
  glassBorderStrong: 'rgba(3,17,48,0.20)',

  // Text
  textPrimary: '#031130',
  textSecondary: 'rgba(3,17,48,0.68)',
  textMuted: 'rgba(3,17,48,0.45)',

  // Glow / Overlays
  blueGlow: 'rgba(24,93,241,0.30)',
  blueGlowSoft: 'rgba(24,93,241,0.15)',
  iceGlow: 'rgba(3,17,48,0.08)',

  divider: 'rgba(3,17,48,0.10)',
};

interface DateItem {
  id: string;
  dayNumber: string;
  dayName: string;
  fullDate: Date;
}

const headerStaticData = {
  HeaderTitle: "ATTENDANCE",
  HeaderGoBack:"GO BACK",
  HeaderAvatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
  HeaderShowBadge:true,
  HeaderProfileButton:"NAVIGATE PROFILE",
}

export const AttendanceScreen: React.FC = () => {

 const navigation = useNavigationEngine();
  // Real Date State
  const [currentSelectedDate, setCurrentSelectedDate] = useState<Date>(new Date());
  const [displayedDates, setDisplayedDates] = useState<DateItem[]>([]);

  // Attendance & Timer States
  const [isCheckedIn, setIsCheckedIn] = useState<boolean>(false);
  const [isCheckedOut, setIsCheckedOut] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [checkInTimeStr, setCheckInTimeStr] = useState<string>('--:--');
  const [checkOutTimeStr, setCheckOutTimeStr] = useState<string>('--:--');

  // Long Press Hold References & Animation
  const holdProgressAnim = useRef(new Animated.Value(0)).current;
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Circular progress setup
  const circleRadius = 110;
  const strokeWidth = 14;
  const center = circleRadius + strokeWidth;
  const circumference = 2 * Math.PI * circleRadius;
  const targetWorkSeconds = 8 * 3600; // 8-hour workday target

  // 1. Generate Days for selected Month
  useEffect(() => {
    const year = currentSelectedDate.getFullYear();
    const month = currentSelectedDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days: DateItem[] = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      days.push({
        id: dateObj.toISOString(),
        dayNumber: day.toString(),
        dayName: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
        fullDate: dateObj,
      });
    }
    setDisplayedDates(days);
  }, [currentSelectedDate]);

  // 2. Timer Loop
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isCheckedIn && !isCheckedOut) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCheckedIn, isCheckedOut]);

  // Handle Circle Tap
  const handleCircleTap = () => {
    if (!isCheckedIn || isCheckedOut) {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      
      setElapsedSeconds(0);
      setIsCheckedIn(true);
      setIsCheckedOut(false);
      setCheckInTimeStr(formattedTime);
      setCheckOutTimeStr('--:--');
    }
  };

  const handleForgotPassword = () => {
    console.log('Forgot password');
  };

  const navigateTo = async () => {
  try {
      const result = await navigation.navigate('AuthStack', {
  screen: 'attedanceList',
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

  // 3. 3-Second Hold Logic for Check-Out Button
  const handlePressIn = () => {
    if (!isCheckedIn || isCheckedOut) return;

    Animated.timing(holdProgressAnim, {
      toValue: 1,
      duration: 3000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    holdTimerRef.current = setTimeout(() => {
      executeCheckOut();
    }, 3000);
  };

  const handlePressOut = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    Animated.timing(holdProgressAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  // Execute Check-Out
  const executeCheckOut = () => {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

    setIsCheckedOut(true);
    setCheckOutTimeStr(formattedTime);
    holdProgressAnim.setValue(0);

    Alert.alert(
      'Session Ended',
      'You have successfully checked out. Tap the clock circle anytime to Check-In again.',
      [
        {
          text: 'OK',
          onPress: () => {
            setIsCheckedIn(false);
          },
        },
      ]
    );
  };

  // Change Month Navigation
  const changeMonth = (offset: number) => {
    const newDate = new Date(currentSelectedDate.getFullYear(), currentSelectedDate.getMonth() + offset, 1);
    setCurrentSelectedDate(newDate);
  };

  // Formatter for Digital Clock (HH:MM:SS)
  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Remaining calculation
  const remainingSecs = Math.max(targetWorkSeconds - elapsedSeconds, 0);
  const remainingHours = Math.floor(remainingSecs / 3600);
  const remainingMins = Math.floor((remainingSecs % 3600) / 60);

  // Interpolate hold progress width
  const holdWidth = holdProgressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* // <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} /> */}
      <View>
      {/* <Header
          title={headerStaticData.HeaderTitle}
          onBackPress={() => navigation.goBack()}
          avatarSource={headerStaticData.HeaderAvatar}
          showBadge={headerStaticData.HeaderShowBadge}
          onProfilePress={() => console.log(headerStaticData.HeaderProfileButton)}
          /> */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Checked In Banner */}
        <View style={styles.checkInBanner}>
          <View style={styles.locationIconContainer}>
            <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryBlue} strokeWidth="2.2">
              <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <Path d="M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
            </Svg>
          </View>
          <View style={styles.locationTextWrapper}>
            <Text style={styles.checkedInLabel}>Checked in at</Text>
            <Text style={styles.locationName}>Madurai- TN IN</Text>
          </View>
          <Text style={styles.distanceText}>100m</Text>
        </View>

        {/* Header Section */}
        {/* <View style={styles.headerRow}>
          <View style={styles.monthSelector}>
            <TouchableOpacity onPress={() => changeMonth(-1)} style={styles.navArrow}>
              <Text style={styles.navArrowText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              <Text style={styles.monthBold}>
                {currentSelectedDate.toLocaleDateString('en-US', { month: 'long' })}{' '}
              </Text>
              <Text style={styles.yearText}>{currentSelectedDate.getFullYear()}</Text>
            </Text>
            <TouchableOpacity onPress={() => changeMonth(1)} style={styles.navArrow}>
              <Text style={styles.navArrowText}>›</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.requestButton} activeOpacity={0.7}>
            <Text style={styles.requestButtonText}>Request</Text>
            <Text style={styles.plusSign}>+</Text>
          </TouchableOpacity>
        </View> */}

        {/* Dynamic Date Carousel */}
        {/* <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateListContainer}
        >
          {displayedDates.map((item) => {
            const isSelected = item.fullDate.toDateString() === currentSelectedDate.toDateString();
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setCurrentSelectedDate(item.fullDate)}
                style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                activeOpacity={0.8}
              >
                <Text style={[styles.dateNumber, isSelected && styles.dateNumberSelected]}>
                  {item.dayNumber}
                </Text>
                <Text style={[styles.dayName, isSelected && styles.dayNameSelected]}>
                  {item.dayName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView> */}

        {/* Interactive Timer Dial */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleCircleTap}
          disabled={isCheckedIn && !isCheckedOut}
          style={styles.timerContainer}
        >
          <Svg width={center * 2} height={center * 2} style={styles.svgRing}>
            <Circle
              cx={center}
              cy={center}
              r={circleRadius}
              stroke={COLORS.glassIce}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={center}
              cy={center}
              r={circleRadius}
              stroke={COLORS.primaryBlue}
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - Math.min(elapsedSeconds / targetWorkSeconds, 1))}
              strokeLinecap="round"
              transform={`rotate(-90 ${center} ${center})`}
            />
          </Svg>

          <View style={styles.timerInnerContent}>
            {!isCheckedIn ? (
              <Text style={styles.tapToCheckInText}>Tap to Check-In</Text>
            ) : (
              <>
                <Text style={styles.workDurationLabel}>Work Duration</Text>
                <Text style={styles.digitalTimer}>{formatTimer(elapsedSeconds)}</Text>
                <Text style={styles.remainingTimeLabel}>Remaining Time</Text>
                
                <View style={styles.remainingBadge}>
                  <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryBlue} strokeWidth="2.5">
                    <Circle cx="12" cy="12" r="10" />
                    <Path d="M12 6v6l4 2" />
                  </Svg>
                  <Text style={styles.remainingBadgeText}>
                    {remainingHours}h {remainingMins}m left today
                  </Text>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconBg}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryBlue} strokeWidth="2.5">
                <Circle cx="12" cy="12" r="10" />
                <Path d="M12 6v6l4 2" />
              </Svg>
            </View>
            <Text style={styles.statTime}>{checkInTimeStr}</Text>
            <Text style={styles.statLabel}>Check-In</Text>
          </View>


          <View style={styles.statCard}>
             <TouchableOpacity onPress={() => navigateTo()} activeOpacity={0.8} >
            <View style={styles.statIconBg}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.textSecondary} strokeWidth="2.5">
                <Circle cx="12" cy="12" r="10" />
                <Path d="M12 6v6l4 2" />
              </Svg>
            </View>
            <Text style={styles.statTime}>{checkOutTimeStr}</Text>
            <Text style={styles.statLabel}>Check-Out</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBg}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryBlue} strokeWidth="2.5">
                <Circle cx="12" cy="12" r="10" />
                <Path d="M12 6v6l4 2" />
              </Svg>
            </View>
            <Text style={styles.statTime}>
              {isCheckedIn || isCheckedOut ? `${(elapsedSeconds / 3600).toFixed(1)}h` : '--:--'}
            </Text>
            <Text style={styles.statLabel}>Total Hours</Text>
          </View>
        </View>


        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <TouchableOpacity onPress={() => navigateTo()} activeOpacity={0.8} >
            <View style={styles.statIconBg}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryBlue} strokeWidth="2.5">
                <Circle cx="12" cy="12" r="10" />
                <Path d="M12 6v6l4 2" />
              </Svg>
            </View>
            <Text style={styles.statTime}>{checkInTimeStr}</Text>
            <Text style={styles.statLabel}>Check-In</Text>
            </TouchableOpacity>
          </View>


          <View style={styles.statCard}>
             <TouchableOpacity onPress={() => navigateTo()} activeOpacity={0.8} >
            <View style={styles.statIconBg}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.textSecondary} strokeWidth="2.5">
                <Circle cx="12" cy="12" r="10" />
                <Path d="M12 6v6l4 2" />
              </Svg>
            </View>
            <Text style={styles.statTime}>{checkOutTimeStr}</Text>
            <Text style={styles.statLabel}>Check-Out</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statCard}>
             <TouchableOpacity onPress={() => navigateTo()} activeOpacity={0.8} >
            <View style={styles.statIconBg}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryBlue} strokeWidth="2.5">
                <Circle cx="12" cy="12" r="10" />
                <Path d="M12 6v6l4 2" />
              </Svg>
            </View>
            <Text style={styles.statTime}>
              {isCheckedIn || isCheckedOut ? `${(elapsedSeconds / 3600).toFixed(1)}h` : '--:--'}
            </Text>
            <Text style={styles.statLabel}>Total Hours</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tooltip Alert */}
        {isCheckedIn && !isCheckedOut && (
          <View style={styles.tooltipContainer}>
            <View style={styles.tooltipBox}>
              <Text style={styles.tooltipText}>Hold button for 3s to force Check-Out</Text>
            </View>
            <View style={styles.tooltipArrow} />
          </View>
        )}

        {/* Check-Out Button */}
        <TouchableOpacity
          style={[
            styles.checkOutButton,
            isCheckedIn && !isCheckedOut && styles.checkOutButtonActive,
          ]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={!isCheckedIn || isCheckedOut}
          activeOpacity={0.9}
        >
          {isCheckedIn && !isCheckedOut && (
            <Animated.View style={[styles.holdProgressOverlay, { width: holdWidth }]} />
          )}

          <Text
            style={[
              styles.checkOutButtonText,
              isCheckedIn && !isCheckedOut && styles.checkOutButtonTextActive,
            ]}
          >
            {isCheckedOut ? 'Checked Out' : isCheckedIn ? 'Check-Out' : 'Check-Out'}
          </Text>
        </TouchableOpacity>

      </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default AttendanceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navArrow: {
    paddingHorizontal: 6,
  },
  navArrowText: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.primaryBlue,
  },
  monthTitle: {
    fontSize: 18,
    marginHorizontal: 4,
    color: COLORS.textPrimary,
  },
  monthBold: {
    fontWeight: '700',
  },
  yearText: {
    fontWeight: '400',
    color: COLORS.textSecondary,
  },
  requestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glassDark,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  requestButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginRight: 4,
  },
  plusSign: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primaryBlue,
  },
  dateListContainer: {
    paddingVertical: 4,
    gap: 8,
  },
  dateCard: {
    width: 44,
    height: 58,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    backgroundColor: COLORS.glassDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 2,
  },
  dateCardSelected: {
    borderColor: COLORS.primaryBlue,
    backgroundColor: COLORS.glassBlue,
    borderWidth: 1.5,
  },
  dateNumber: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  dateNumberSelected: {
    color: COLORS.primaryBlue,
  },
  dayName: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  dayNameSelected: {
    color: COLORS.primaryBlue,
  },
  checkInBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glassBlue,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    padding: 14,
  
  },
  locationIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationTextWrapper: {
    flex: 1,
    marginLeft: 12,
  },
  checkedInLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  locationName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 1,
  },
  distanceText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryBlue,
  },
  timerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 32,
    position: 'relative',
  },
  svgRing: {
    transform: [{ rotate: '0deg' }],
  },
  timerInnerContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tapToCheckInText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryBlue,
  },
  workDurationLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  digitalTimer: {
    fontSize: 34,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 2,
    marginVertical: 4,
  },
  remainingTimeLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  remainingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glassBlue,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  remainingBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primaryBlue,
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    width: (width - 56) / 3,
    backgroundColor: COLORS.glassDark,
    borderRadius: 16,
    padding: 12,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  statIconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statTime: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  tooltipContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  tooltipBox: {
    backgroundColor: COLORS.deepNavy,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  tooltipText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '500',
  },
  tooltipArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 0,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.deepNavy,
    alignSelf: 'center',
  },
  checkOutButton: {
    backgroundColor: COLORS.glassDark,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  checkOutButtonActive: {
    backgroundColor: COLORS.deepNavy,
    borderColor: COLORS.deepNavy,
  },
  holdProgressOverlay: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: COLORS.primaryBlue,
  },
  checkOutButtonText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '600',
    zIndex: 1,
  },
  checkOutButtonTextActive: {
    color: COLORS.white,
  },
});