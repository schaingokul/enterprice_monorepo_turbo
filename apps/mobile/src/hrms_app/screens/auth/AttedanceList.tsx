import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  LayoutAnimation,
  Platform,
  UIManager,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../../../platform/shared/components/Header/Header';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type AttendanceStatus = 'present' | 'late' | 'absent' | 'early_checkout';

interface AttendanceRecord {
  id: string;
  date: { month: string; day: string; dayOfWeek: string; rawDate: Date };
  checkIn: string;
  checkOut: string;
  workHours: string;
  status: AttendanceStatus;
  location: string;
}

interface CalendarDay {
  day: string;
  dateNumber: number;
  dateStr: string;
  fullDate: Date;
  isToday: boolean;
}

const headerStaticData = {
  HeaderTitle: "CHECK LIST",
  HeaderGoBack:"GO BACK",
  HeaderAvatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
  HeaderShowBadge:true,
  HeaderProfileButton:"NAVIGATE PROFILE",
}

const ATTENDANCE_LOGS: AttendanceRecord[] = [
  {
    id: '1',
    date: { month: 'Sep', day: '17', dayOfWeek: 'Thu', rawDate: new Date(2026, 8, 17) },
    checkIn: '09:02 AM',
    checkOut: '06:15 PM',
    workHours: '9h 13m',
    status: 'present',
    location: 'Headquarters Office',
  },
  {
    id: '2',
    date: { month: 'Sep', day: '16', dayOfWeek: 'Wed', rawDate: new Date(2026, 8, 16) },
    checkIn: '09:45 AM',
    checkOut: '06:00 PM',
    workHours: '8h 15m',
    status: 'late',
    location: 'Headquarters Office',
  },
  {
    id: '3',
    date: { month: 'Sep', day: '15', dayOfWeek: 'Tue', rawDate: new Date(2026, 8, 15) },
    checkIn: '08:55 AM',
    checkOut: '04:30 PM',
    workHours: '7h 35m',
    status: 'early_checkout',
    location: 'Remote / Field',
  },
  {
    id: '4',
    date: { month: 'Sep', day: '14', dayOfWeek: 'Mon', rawDate: new Date(2026, 8, 14) },
    checkIn: '08:58 AM',
    checkOut: '06:05 PM',
    workHours: '9h 07m',
    status: 'present',
    location: 'Headquarters Office',
  },
  {
    id: '5',
    date: { month: 'Sep', day: '11', dayOfWeek: 'Fri', rawDate: new Date(2026, 8, 11) },
    checkIn: '--:--',
    checkOut: '--:--',
    workHours: '0h 00m',
    status: 'absent',
    location: 'N/A',
  },
  {
    id: '6',
    date: { month: 'Sep', day: '10', dayOfWeek: 'Thu', rawDate: new Date(2026, 8, 10) },
    checkIn: '09:00 AM',
    checkOut: '06:00 PM',
    workHours: '9h 00m',
    status: 'present',
    location: 'Headquarters Office',
  },
];

// Animated Attendance Record Component
const AnimatedAttendanceCard = ({
  item,
  index,
  renderStatusBadge,
}: {
  item: AttendanceRecord;
  index: number;
  renderStatusBadge: (status: AttendanceStatus) => React.ReactNode;
}) => {
  const translateY = useRef(new Animated.Value(30)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 350,
        delay: index * 60,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        tension: 50,
        friction: 7,
        delay: index * 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, opacity, translateY]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    
    <Animated.View style={{ opacity, transform: [{ translateY }, { scale }] }}>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View style={styles.dateContainer}>
          <Text style={styles.dateMonth}>{item.date.month}</Text>
          <Text style={styles.dateDay}>{item.date.day}</Text>
          <Text style={styles.dateDayOfWeek}>{item.date.dayOfWeek}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoContainer}>
          <View style={styles.timeLogRow}>
            <View style={styles.timeBlock}>
              <Text style={styles.timeLabel}>CHECK IN</Text>
              <Text style={styles.timeValue}>{item.checkIn}</Text>
            </View>

            <Text style={styles.timeSeparator}>→</Text>

            <View style={styles.timeBlock}>
              <Text style={styles.timeLabel}>CHECK OUT</Text>
              <Text style={styles.timeValue}>{item.checkOut}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.locationText}>{item.location}</Text>
            <Text style={styles.workHoursText}>•  {item.workHours}</Text>
          </View>
        </View>

        <View style={styles.statusContainer}>{renderStatusBadge(item.status)}</View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const AttedanceList = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const navigation = useNavigationEngine();

  const calendarData = useMemo(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const currentDate = today.getDate();

    const monthName = today.toLocaleString('default', { month: 'short' });
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

    const days: CalendarDay[] = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let d = 1; d <= totalDaysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      days.push({
        day: dayNames[dateObj.getDay()],
        dateNumber: d,
        dateStr: d < 10 ? `0${d}` : `${d}`,
        fullDate: dateObj,
        isToday: d === currentDate,
      });
    }

    return { monthName, todayDate: currentDate, days };
  }, []);

  // Handle Date Selection: First click = Start Date, Second click = End Date
  const handleDatePress = (selectedDate: Date) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    if (!startDate || (startDate && endDate)) {
      setStartDate(selectedDate);
      setEndDate(null);
    } else {
      if (selectedDate.getTime() < startDate.getTime()) {
        setStartDate(selectedDate);
        setEndDate(startDate);
      } else if (selectedDate.getTime() === startDate.getTime()) {
        setStartDate(selectedDate);
        setEndDate(null);
      } else {
        setEndDate(selectedDate);
      }
    }
  };

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded((prev) => !prev);
  };

  // Helper check for date positioning inside range
  const getDateState = (date: Date) => {
    if (!startDate) return { isStart: false, isEnd: false, isInRange: false };

    const time = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    const startTime = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime();
    const endTime = endDate
      ? new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime()
      : null;

    const isStart = time === startTime;
    const isEnd = endTime ? time === endTime : isStart;
    const isInRange = endTime ? time >= startTime && time <= endTime : isStart;

    return { isStart, isEnd, isInRange };
  };

  // Filter logs according to range
  const filteredLogs = useMemo(() => {
    if (!startDate) return ATTENDANCE_LOGS;

    const startTime = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime();
    const endTime = endDate
      ? new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime()
      : startTime;

    return ATTENDANCE_LOGS.filter((log) => {
      const logTime = new Date(
        log.date.rawDate.getFullYear(),
        log.date.rawDate.getMonth(),
        log.date.rawDate.getDate()
      ).getTime();
      return logTime >= startTime && logTime <= endTime;
    });
  }, [startDate, endDate]);

  const renderStatusBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'present':
        return (
          <View style={[styles.badge, styles.presentBadge]}>
            <Text style={[styles.badgeText, styles.presentText]}>On Time</Text>
          </View>
        );
      case 'late':
        return (
          <View style={[styles.badge, styles.lateBadge]}>
            <Text style={[styles.badgeText, styles.lateText]}>Late</Text>
          </View>
        );
      case 'early_checkout':
        return (
          <View style={[styles.badge, styles.earlyBadge]}>
            <Text style={[styles.badgeText, styles.earlyText]}>Early Left</Text>
          </View>
        );
      case 'absent':
        return (
          <View style={[styles.badge, styles.absentBadge]}>
            <Text style={[styles.badgeText, styles.absentText]}>Absent</Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.Safecontainer} edges={['bottom']}>
    {/* //   <StatusBar barStyle="dark-content" backgroundColor="#F6F6F6" /> */}
<View style={styles.container}>
         {/* <Header
            title={headerStaticData.HeaderTitle}
            onBackPress={() => navigation.goBack()}
            avatarSource={headerStaticData.HeaderAvatar}
            showBadge={headerStaticData.HeaderShowBadge}
            onProfilePress={() => console.log(headerStaticData.HeaderProfileButton)}
          /> */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.dynamicIslandSpacer} />

        {/* Expandable Calendar Banner */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={toggleExpand}
          style={styles.banner}
        >
          <View style={styles.bannerHeader}>
            <View style={styles.liveIndicator}>
              <View style={styles.livePulse} />
            </View>
            <View style={styles.bannerTextContainer}>
              <Text style={styles.bannerSubtext}>
                {startDate
                  ? endDate
                    ? `${calendarData.monthName} ${startDate.getDate()} - ${calendarData.monthName} ${endDate.getDate()}`
                    : `Selected Date: ${calendarData.monthName} ${startDate.getDate()}`
                  : `Shift Active • ${calendarData.monthName} ${calendarData.todayDate}`}
              </Text>
              <Text style={styles.bannerTitle}>
                {startDate ? 'Custom Range View' : 'Checked In: 09:02 AM'}
              </Text>
            </View>
            {startDate && (
              <TouchableOpacity
                style={styles.resetButton}
                onPress={(e) => {
                  e.stopPropagation();
                  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                  setStartDate(null);
                  setEndDate(null);
                }}
              >
                <Text style={styles.resetButtonText}>Reset</Text>
              </TouchableOpacity>
            )}
          </View>

          {isExpanded && (
            <View style={styles.calendarWrapper}>
              <View style={styles.calendarDivider} />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.calendarScrollContainer}
              >
                {calendarData.days.map((item, index) => {
                  const { isStart, isEnd, isInRange } = getDateState(item.fullDate);

                  return (
                    <TouchableOpacity
                      key={index}
                      activeOpacity={0.8}
                      onPress={() => handleDatePress(item.fullDate)}
                      style={[
                        styles.dayBadge,
                        isInRange && styles.rangeHighlight,
                        (isStart || isEnd) && styles.activeDayBadge,
                        item.isToday && !startDate && styles.todayDefaultBadge,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayLabel,
                          (isInRange || (item.isToday && !startDate)) && styles.activeText,
                        ]}
                      >
                        {item.day}
                      </Text>
                      <Text
                        style={[
                          styles.dateLabel,
                          (isInRange || (item.isToday && !startDate)) && styles.activeText,
                        ]}
                      >
                        {item.dateStr}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          )}
        </TouchableOpacity>

        {/* Section Header */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Attendance History</Text>
          <Text style={styles.sectionHeaderCount}>{filteredLogs.length} Records</Text>
        </View>

        {/* Attendance Log List */}
        {filteredLogs.length > 0 ? (
          filteredLogs.map((item, index) => (
            <AnimatedAttendanceCard
              key={item.id}
              item={item}
              index={index}
              renderStatusBadge={renderStatusBadge}
            />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No attendance records found for this range.</Text>
          </View>
        )}
      </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Safecontainer:{
    flex:1
  },
  container: {
    flex: 1,
    
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  dynamicIslandSpacer: {
    height: 35,
  },
  banner: {
    backgroundColor: '#1C1C1E',
    borderRadius: 24,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
  },
  bannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveIndicator: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  livePulse: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#34C759',
  },
  bannerTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  bannerSubtext: {
    color: '#8E8E93',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  resetButton: {
    backgroundColor: '#2C2C2E',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  resetButtonText: {
    color: '#34C759',
    fontSize: 12,
    fontWeight: '600',
  },
  calendarWrapper: {
    marginTop: 16,
  },
  calendarDivider: {
    height: 1,
    backgroundColor: '#2C2C2E',
    marginBottom: 14,
  },
  calendarScrollContainer: {
    paddingRight: 10,
  },
  dayBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    minWidth: 42,
    marginRight: 8,
    backgroundColor: 'transparent',
  },
  rangeHighlight: {
    backgroundColor: 'rgba(52, 199, 89, 0.25)',
  },
  activeDayBadge: {
    backgroundColor: '#34C759',
  },
  todayDefaultBadge: {
    backgroundColor: '#34C759',
  },
  dayLabel: {
    color: '#8E8E93',
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 2,
  },
  dateLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  activeText: {
    color: '#FFFFFF',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sectionHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  sectionHeaderCount: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  dateContainer: {
    alignItems: 'center',
    width: 36,
  },
  dateMonth: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  dateDay: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
    lineHeight: 20,
    marginVertical: 1,
  },
  dateDayOfWeek: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 38,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 12,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  timeLogRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  timeBlock: {
    flexDirection: 'column',
  },
  timeLabel: {
    fontSize: 9,
    color: '#8E8E93',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  timeValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  timeSeparator: {
    fontSize: 12,
    color: '#C7C7CC',
    marginHorizontal: 8,
    alignSelf: 'flex-end',
    marginBottom: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '400',
  },
  workHoursText: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
    marginLeft: 4,
  },
  statusContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  badge: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  presentBadge: {
    backgroundColor: '#E8F9ED',
  },
  presentText: {
    color: '#34C759',
  },
  lateBadge: {
    backgroundColor: '#FFF2E2',
  },
  lateText: {
    color: '#FF9500',
  },
  earlyBadge: {
    backgroundColor: '#F0F4FF',
  },
  earlyText: {
    color: '#007AFF',
  },
  absentBadge: {
    backgroundColor: '#FFEBEA',
  },
  absentText: {
    color: '#FF3B30',
  },
  emptyContainer: {
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    color: '#8E8E93',
    fontSize: 13,
  },
});

export default AttedanceList;