import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  LayoutAnimation,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type AttendanceStatus = 'present' | 'late' | 'absent' | 'early_checkout' | 'leave';
type StatusFilter = 'present' | 'absent' | 'leave' | 'late';
type DateMode = 'range' | 'months';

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
  date: Date;
  dayName: string;
  dayNumber: number;
  isToday: boolean;
}

interface AttendanceFilters {
  dateMode: DateMode;
  startDate: Date | null;
  endDate: Date | null;
  selectedMonths: string[]; // YYYY-MM keeps the year attached to each month.
  selectedStatuses: StatusFilter[];
}

const ATTENDANCE_LOGS: AttendanceRecord[] = [
  { id: '1', date: { month: 'Sep', day: '17', dayOfWeek: 'Thu', rawDate: new Date(2026, 8, 17) }, checkIn: '09:02 AM', checkOut: '06:15 PM', workHours: '9h 13m', status: 'present', location: 'Headquarters Office' },
  { id: '2', date: { month: 'Sep', day: '16', dayOfWeek: 'Wed', rawDate: new Date(2026, 8, 16) }, checkIn: '09:45 AM', checkOut: '06:00 PM', workHours: '8h 15m', status: 'late', location: 'Headquarters Office' },
  { id: '3', date: { month: 'Sep', day: '15', dayOfWeek: 'Tue', rawDate: new Date(2026, 8, 15) }, checkIn: '08:55 AM', checkOut: '04:30 PM', workHours: '7h 35m', status: 'early_checkout', location: 'Remote / Field' },
  { id: '4', date: { month: 'Sep', day: '14', dayOfWeek: 'Mon', rawDate: new Date(2026, 8, 14) }, checkIn: '08:58 AM', checkOut: '06:05 PM', workHours: '9h 07m', status: 'present', location: 'Headquarters Office' },
  { id: '5', date: { month: 'Sep', day: '11', dayOfWeek: 'Fri', rawDate: new Date(2026, 8, 11) }, checkIn: '--:--', checkOut: '--:--', workHours: '0h 00m', status: 'absent', location: 'N/A' },
  { id: '6', date: { month: 'Sep', day: '10', dayOfWeek: 'Thu', rawDate: new Date(2026, 8, 10) }, checkIn: '09:00 AM', checkOut: '06:00 PM', workHours: '9h 00m', status: 'present', location: 'Headquarters Office' },
];

const EMPTY_FILTERS: AttendanceFilters = {
  dateMode: 'range', startDate: null, endDate: null, selectedMonths: [], selectedStatuses: [],
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const STATUS_OPTIONS: { key: StatusFilter; label: string }[] = [
  { key: 'present', label: 'Present' },
  { key: 'absent', label: 'Absent' },
  { key: 'leave', label: 'Leave' },
   { key: 'late', label: 'Late' },
];
const STATUS_MAP: Record<StatusFilter, AttendanceStatus[]> = {
  present: ['present',  'early_checkout'],
  absent: ['absent'],
  leave: ['leave'],
  late:['late']
};

const dateOnly = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
const monthKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
const monthLabel = (key: string) => {
  const [year, month] = key.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
};
const formatFilterDate = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const formatMonthYear = (date: Date) => date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const shiftMonth = (date: Date, amount: number) => new Date(date.getFullYear(), date.getMonth() + amount, 1);

const AnimatedAttendanceCard = ({ item, index, renderStatusBadge }: {
  item: AttendanceRecord;
  index: number;
  renderStatusBadge: (status: AttendanceStatus) => React.ReactNode;
}) => {
  const translateY = useRef(new Animated.Value(30)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 350, delay: index * 60, useNativeDriver: true }),
      Animated.spring(translateY, { toValue: 0, tension: 50, friction: 7, delay: index * 60, useNativeDriver: true }),
    ]).start();
  }, [index, opacity, translateY]);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }, { scale }] }}>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={1}
        onPressIn={() => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }).start()}
      >
        <View style={styles.dateContainer}>
          <Text style={styles.dateMonth}>{item.date.month}</Text>
          <Text style={styles.dateDay}>{item.date.day}</Text>
          <Text style={styles.dateDayOfWeek}>{item.date.dayOfWeek}</Text>
        </View>
        <View style={styles.cardDivider} />
        <View style={styles.infoContainer}>
          <View style={styles.timeLogRow}>
            <View style={styles.timeBlock}><Text style={styles.timeLabel}>CHECK IN</Text><Text style={styles.timeValue}>{item.checkIn}</Text></View>
            <Text style={styles.timeSeparator}>→</Text>
            <View style={styles.timeBlock}><Text style={styles.timeLabel}>CHECK OUT</Text><Text style={styles.timeValue}>{item.checkOut}</Text></View>
          </View>
          <View style={styles.metaRow}><Text style={styles.locationText}>{item.location}</Text><Text style={styles.workHoursText}>• {item.workHours}</Text></View>
        </View>
        <View style={styles.statusContainer}>{renderStatusBadge(item.status)}</View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const AttedanceList = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [filters, setFilters] = useState<AttendanceFilters>(EMPTY_FILTERS);
  const [draftFilters, setDraftFilters] = useState<AttendanceFilters>(EMPTY_FILTERS);
  const [displayedMonth, setDisplayedMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [monthYearCursor, setMonthYearCursor] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(value => !value);
  };

  const applyFilters = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setFilters({ ...draftFilters, selectedMonths: [...draftFilters.selectedMonths], selectedStatuses: [...draftFilters.selectedStatuses] });
  };

  const cancelFilters = () => {
    setDraftFilters({ ...filters, selectedMonths: [...filters.selectedMonths], selectedStatuses: [...filters.selectedStatuses] });
  };

  const clearAllFilters = () => {
    setDraftFilters({ ...EMPTY_FILTERS });
    setFilters({ ...EMPTY_FILTERS });
  };

  const updateDraft = (patch: Partial<AttendanceFilters>) => setDraftFilters(current => ({ ...current, ...patch }));

  const handleDatePress = (selectedDate: Date) => {
    const selected = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    setDraftFilters(current => {
      if (!current.startDate || current.endDate) return { ...current, dateMode: 'range', startDate: selected, endDate: null, selectedMonths: [] };
      if (dateOnly(selected) < dateOnly(current.startDate)) return { ...current, dateMode: 'range', startDate: selected, endDate: current.startDate, selectedMonths: [] };
      if (dateOnly(selected) === dateOnly(current.startDate)) return { ...current, dateMode: 'range', startDate: selected, endDate: null, selectedMonths: [] };
      return { ...current, dateMode: 'range', endDate: selected, selectedMonths: [] };
    });
  };

  const toggleMonth = (key: string) => {
    setDraftFilters(current => {
      const exists = current.selectedMonths.includes(key);
      return {
        ...current,
        dateMode: 'months', startDate: null, endDate: null,
        selectedMonths: exists ? current.selectedMonths.filter(value => value !== key) : [...current.selectedMonths, key].sort(),
      };
    });
  };

  const toggleStatus = (status: StatusFilter) => {
    setDraftFilters(current => ({
      ...current,
      selectedStatuses: current.selectedStatuses.includes(status)
        ? current.selectedStatuses.filter(value => value !== status)
        : [...current.selectedStatuses, status],
    }));
  };

  const calendarDays = useMemo<CalendarDay[]>(() => {
    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();
    const count = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: count }, (_, index) => {
      const date = new Date(year, month, index + 1);
      const today = new Date();
      return { date, dayName: WEEK_DAYS[date.getDay()], dayNumber: index + 1, isToday: dateOnly(date) === dateOnly(today) };
    });
  }, [displayedMonth]);

  const calendarLeadingBlanks = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth(), 1).getDay();

  const getDateState = (date: Date) => {
    const time = dateOnly(date);
    const start = draftFilters.startDate ? dateOnly(draftFilters.startDate) : null;
    const end = draftFilters.endDate ? dateOnly(draftFilters.endDate) : start;
    return {
      isStart: start !== null && time === start,
      isEnd: end !== null && time === end && draftFilters.endDate !== null,
      isInRange: start !== null && end !== null && time >= Math.min(start, end) && time <= Math.max(start, end),
    };
  };

  const filteredLogs = useMemo(() => ATTENDANCE_LOGS.filter(log => {
    const logDate = log.date.rawDate;
    if (filters.dateMode === 'range' && filters.startDate) {
      const start = dateOnly(filters.startDate);
      const end = filters.endDate ? dateOnly(filters.endDate) : start;
      if (dateOnly(logDate) < Math.min(start, end) || dateOnly(logDate) > Math.max(start, end)) return false;
    }
    if (filters.dateMode === 'months' && filters.selectedMonths.length > 0 && !filters.selectedMonths.includes(monthKey(logDate))) return false;
    if (filters.selectedStatuses.length > 0 && !filters.selectedStatuses.some(status => STATUS_MAP[status].includes(log.status))) return false;
    return true;
  }), [filters]);

  const activeTags = useMemo(() => {
    const tags: { key: string; label: string; remove: () => void }[] = [];
    if (filters.dateMode === 'range' && filters.startDate) {
      const label = filters.endDate ? `${formatFilterDate(filters.startDate)} – ${formatFilterDate(filters.endDate)}` : formatFilterDate(filters.startDate);
      tags.push({ key: 'date-range', label, remove: () => { setFilters(current => ({ ...current, startDate: null, endDate: null })); setDraftFilters(current => ({ ...current, startDate: null, endDate: null })); } });
    }
    if (filters.dateMode === 'months') filters.selectedMonths.forEach(key => tags.push({ key: `month-${key}`, label: monthLabel(key), remove: () => { setFilters(current => ({ ...current, selectedMonths: current.selectedMonths.filter(value => value !== key) })); setDraftFilters(current => ({ ...current, selectedMonths: current.selectedMonths.filter(value => value !== key) })); } }));
    filters.selectedStatuses.forEach(status => tags.push({ key: `status-${status}`, label: STATUS_OPTIONS.find(option => option.key === status)!.label, remove: () => { setFilters(current => ({ ...current, selectedStatuses: current.selectedStatuses.filter(value => value !== status) })); setDraftFilters(current => ({ ...current, selectedStatuses: current.selectedStatuses.filter(value => value !== status) })); } }));
    return tags;
  }, [filters]);

  const renderStatusBadge = (status: AttendanceStatus) => {
    const config: Record<AttendanceStatus, { label: string; badge: any; text: any }> = {
      present: { label: 'On Time', badge: styles.presentBadge, text: styles.presentText },
      late: { label: 'Late', badge: styles.lateBadge, text: styles.lateText },
      early_checkout: { label: 'Early Left', badge: styles.earlyBadge, text: styles.earlyText },
      absent: { label: 'Absent', badge: styles.absentBadge, text: styles.absentText },
      leave: { label: 'Leave', badge: styles.leaveBadge, text: styles.leaveText },
    };
    const item = config[status];
    return <View style={[styles.badge, item.badge]}><Text style={[styles.badgeText, item.text]}>{item.label}</Text></View>;
  };

  const hasDraftFilters = Boolean(draftFilters.startDate || draftFilters.endDate || draftFilters.selectedMonths.length || draftFilters.selectedStatuses.length);
  const bannerSubtext = filters.startDate
    ? filters.endDate ? `${formatFilterDate(filters.startDate)} – ${formatFilterDate(filters.endDate)}` : `Selected: ${formatFilterDate(filters.startDate)}`
    : filters.selectedMonths.length ? `${filters.selectedMonths.length} month(s) selected` : `Shift Active • ${formatMonthYear(new Date())}`;

  return (
    <SafeAreaView style={styles.safeContainer} edges={['bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F6F6" />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.dynamicIslandSpacer} />

          {/* CALENDAR CARD: only this header toggles the card. Filter controls are siblings, not nested touchables. */}
          <View style={styles.banner}>
            <TouchableOpacity activeOpacity={0.85} onPress={toggleExpand} style={styles.bannerHeader}>
              <View style={styles.liveIndicator}><View style={styles.livePulse} /></View>
              <View style={styles.bannerTextContainer}>
                <Text style={styles.bannerSubtext} numberOfLines={1}>{bannerSubtext}</Text>
                <Text style={styles.bannerTitle}>{filters.startDate || filters.selectedMonths.length ? 'Attendance Filter' : 'Checked In: 09:02 AM'}</Text>
              </View>
              <Text style={styles.expandIcon}>{isExpanded ? '⌃' : '⌄'}</Text>
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.calendarWrapper}>
                <View style={styles.calendarDivider} />
                <View style={styles.monthNavigation}>
                  <TouchableOpacity style={styles.navButton} onPress={() => setDisplayedMonth(current => shiftMonth(current, -1))}><Text style={styles.navButtonText}>‹</Text></TouchableOpacity>
                  <Text style={styles.monthTitle}>{formatMonthYear(displayedMonth)}</Text>
                  <TouchableOpacity style={styles.navButton} onPress={() => setDisplayedMonth(current => shiftMonth(current, 1))}><Text style={styles.navButtonText}>›</Text></TouchableOpacity>
                </View>
                <View style={styles.weekHeader}>{WEEK_DAYS.map(day => <Text key={day} style={styles.weekDay}>{day[0]}</Text>)}</View>
                <View style={styles.calendarGrid}>
                  {Array.from({ length: calendarLeadingBlanks }, (_, index) => <View key={`blank-${index}`} style={styles.calendarCell} />)}
                  {calendarDays.map(item => {
                    const { isStart, isEnd, isInRange } = getDateState(item.date);
                    const selected = isStart || isEnd;
                    return (
                      <TouchableOpacity key={item.dayNumber} activeOpacity={0.75} onPress={() => handleDatePress(item.date)} style={[styles.calendarCell, isInRange && styles.rangeCell]}>
                        <View style={[styles.calendarDayCircle, selected && styles.selectedDayCircle, item.isToday && !hasDraftFilters && styles.todayCircle]}>
                          <Text style={[styles.calendarDayText, (selected || (item.isToday && !hasDraftFilters)) && styles.selectedDayText]}>{item.dayNumber}</Text>
                        </View>
                        {item.isToday && <View style={styles.todayDot} />}
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.dateSelectionRow}>
                  <View style={styles.dateSelectionBox}><Text style={styles.fieldCaption}>START DATE</Text><Text style={styles.fieldValue}>{draftFilters.startDate ? formatFilterDate(draftFilters.startDate) : 'Select date'}</Text></View>
                  <Text style={styles.dateArrow}>→</Text>
                  <View style={styles.dateSelectionBox}><Text style={styles.fieldCaption}>END DATE</Text><Text style={styles.fieldValue}>{draftFilters.endDate ? formatFilterDate(draftFilters.endDate) : 'Select date'}</Text></View>
                </View>

                <View style={styles.sectionDivider} />
                <View style={styles.filterSectionHeading}><Text style={styles.filterSectionTitle}>Attendance Status</Text><Text style={styles.filterHint}>Select multiple</Text></View>
                <View style={styles.chipWrap}>
                  {STATUS_OPTIONS.map(option => {
                    const selected = draftFilters.selectedStatuses.includes(option.key);
                    return <TouchableOpacity key={option.key} onPress={() => toggleStatus(option.key)} style={[styles.optionChip, selected && styles.optionChipSelected]}><Text style={[styles.optionChipText, selected && styles.optionChipTextSelected]}>{selected ? '✓  ' : ''}{option.label}</Text></TouchableOpacity>;
                  })}
                </View>

            
                {draftFilters.selectedMonths.length > 0 && (
                  <View style={styles.selectedMonthsSummary}><Text style={styles.selectedMonthsSummaryText}>{draftFilters.selectedMonths.map(monthLabel).join('  •  ')}</Text></View>
                )}

                <View style={styles.filterActions}>
                  <TouchableOpacity style={styles.clearButton} onPress={() => updateDraft({ ...EMPTY_FILTERS })}><Text style={styles.clearButtonText}>Clear</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.cancelButton} onPress={cancelFilters}><Text style={styles.cancelButtonText}>Cancel</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.applyButton} onPress={applyFilters}><Text style={styles.applyButtonText}>Apply Filters</Text></TouchableOpacity>
                </View>
                <Text style={styles.selectionNote}>Choose a date range OR one or more months. Status filters can be combined with either date selection.</Text>
              </View>
            )}
          </View>

          {/* ACTIVE FILTER TAGS */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeaderTitle}>History</Text>
            <Text style={styles.sectionHeaderCount}>{filteredLogs.length} Records</Text>
          </View>
          {activeTags.length > 0 && (
            <View style={styles.activeTagsContainer}>
              {activeTags.map(tag => <View key={tag.key} style={styles.activeTag}><Text style={styles.activeTagText}>{tag.label}</Text><TouchableOpacity onPress={tag.remove} hitSlop={8}><Text style={styles.activeTagRemove}>×</Text></TouchableOpacity></View>)}
              <TouchableOpacity onPress={clearAllFilters}><Text style={styles.clearAllText}>Clear All</Text></TouchableOpacity>
            </View>
          )}

          {filteredLogs.length > 0 ? filteredLogs.map((item, index) => (
            <AnimatedAttendanceCard key={item.id} item={item} index={index} renderStatusBadge={renderStatusBadge} />
          )) : (
            <View style={styles.emptyContainer}><Text style={styles.emptyText}>No attendance records found for the selected filters.</Text></View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: { flex: 1 },
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  dynamicIslandSpacer: { height: 35 },
  banner: { backgroundColor: '#1C1C1E', borderRadius: 24, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8, overflow: 'hidden' },
  bannerHeader: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  liveIndicator: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#2C2C2E', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  livePulse: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#34C759' },
  bannerTextContainer: { flex: 1, justifyContent: 'center' },
  bannerSubtext: { color: '#8E8E93', fontSize: 12, fontWeight: '500', marginBottom: 2 },
  bannerTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  expandIcon: { color: '#A1A1A6', fontSize: 24, paddingHorizontal: 6 },
  calendarWrapper: { marginTop: 16 },
  calendarDivider: { height: 1, backgroundColor: '#2C2C2E', marginBottom: 12 },
  monthNavigation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  navButton: { width: 34, height: 34, borderRadius: 11, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' },
  navButtonText: { color: '#FFFFFF', fontSize: 25, lineHeight: 28 },
  monthTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  weekHeader: { flexDirection: 'row', marginBottom: 6 },
  weekDay: { width: '14.2857%', textAlign: 'center', color: '#77777D', fontSize: 11, fontWeight: '600' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  calendarCell: { width: '14.2857%', height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  rangeCell: { backgroundColor: 'rgba(52, 199, 89, 0.18)' },
  calendarDayCircle: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  selectedDayCircle: { backgroundColor: '#34C759' },
  todayCircle: { backgroundColor: '#2F6840' },
  calendarDayText: { color: '#D1D1D6', fontSize: 12, fontWeight: '500' },
  selectedDayText: { color: '#FFFFFF', fontWeight: '700' },
  todayDot: { position: 'absolute', bottom: 1, width: 3, height: 3, borderRadius: 2, backgroundColor: '#34C759' },
  dateSelectionRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  dateSelectionBox: { flex: 1, backgroundColor: '#2C2C2E', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  fieldCaption: { color: '#85858B', fontSize: 9, fontWeight: '700', letterSpacing: 0.7, marginBottom: 4 },
  fieldValue: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  dateArrow: { color: '#8E8E93', marginHorizontal: 10, fontSize: 16 },
  sectionDivider: { height: 1, backgroundColor: '#2C2C2E', marginVertical: 16 },
  filterSectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  filterSectionTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  filterHint: { color: '#77777D', fontSize: 10 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optionChip: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20, borderWidth: 1, borderColor: '#48484A', backgroundColor: '#2C2C2E' },
  optionChipSelected: { backgroundColor: 'rgba(52, 199, 89, 0.18)', borderColor: '#34C759' },
  optionChipText: { color: '#B8B8BD', fontSize: 11, fontWeight: '600' },
  optionChipTextSelected: { color: '#65D982' },
  monthYearNavigation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 10, gap: 20 },
  yearNavButton: { width: 30, height: 28, borderRadius: 8, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' },
  yearNavText: { color: '#FFFFFF', fontSize: 22, lineHeight: 24 },
  monthYearTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', minWidth: 48, textAlign: 'center' },
  monthGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  monthOption: { width: '31.5%', paddingVertical: 10, borderRadius: 10, backgroundColor: '#2C2C2E', borderWidth: 1, borderColor: '#3A3A3C', alignItems: 'center' },
  monthOptionSelected: { backgroundColor: 'rgba(52, 199, 89, 0.18)', borderColor: '#34C759' },
  monthOptionText: { color: '#B8B8BD', fontSize: 11, fontWeight: '600' },
  monthOptionTextSelected: { color: '#65D982' },
  selectedMonthsSummary: { marginTop: 10, padding: 9, borderRadius: 9, backgroundColor: '#242426' },
  selectedMonthsSummaryText: { color: '#A5A5AB', fontSize: 10, lineHeight: 16 },
  filterActions: { flexDirection: 'row', alignItems: 'center', marginTop: 17, gap: 8 },
  clearButton: { paddingHorizontal: 12, paddingVertical: 11, borderRadius: 11, backgroundColor: '#2C2C2E' },
  clearButtonText: { color: '#C7C7CC', fontSize: 11, fontWeight: '600' },
  cancelButton: { paddingHorizontal: 13, paddingVertical: 11, borderRadius: 11, borderWidth: 1, borderColor: '#555559' },
  cancelButtonText: { color: '#D1D1D6', fontSize: 11, fontWeight: '600' },
  applyButton: { flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 11, backgroundColor: '#34C759' },
  applyButtonText: { color: '#102A18', fontSize: 11, fontWeight: '800' },
  selectionNote: { color: '#77777D', fontSize: 10, lineHeight: 15, marginTop: 10 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingHorizontal: 4, minHeight: 32 },
  sectionHeaderTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E' },
  sectionHeaderCount: { fontSize: 12, color: '#8E8E93', fontWeight: '500' },
  activeTagsContainer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 7, marginBottom: 12, paddingHorizontal: 2 },
  activeTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EAF2FF', borderRadius: 18, paddingLeft: 10, paddingRight: 7, paddingVertical: 6, borderWidth: 1, borderColor: '#D6E5FF' },
  activeTagText: { fontSize: 11, fontWeight: '600', color: '#2459A6' },
  activeTagRemove: { fontSize: 17, lineHeight: 19, color: '#2459A6', marginLeft: 7 },
  clearAllText: { color: '#FF3B30', fontSize: 11, fontWeight: '700', paddingHorizontal: 4, paddingVertical: 7 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 2 },
  dateContainer: { alignItems: 'center', width: 36 },
  dateMonth: { fontSize: 11, color: '#8E8E93', fontWeight: '500', textTransform: 'uppercase' },
  dateDay: { fontSize: 18, fontWeight: '700', color: '#1C1C1E', lineHeight: 20, marginVertical: 1 },
  dateDayOfWeek: { fontSize: 10, color: '#8E8E93', fontWeight: '500' },
  cardDivider: { width: 1, height: 38, backgroundColor: '#E5E5EA', marginHorizontal: 12 },
  infoContainer: { flex: 1, justifyContent: 'center' },
  timeLogRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  timeBlock: { flexDirection: 'column' },
  timeLabel: { fontSize: 9, color: '#8E8E93', fontWeight: '600', letterSpacing: 0.5 },
  timeValue: { fontSize: 13, fontWeight: '700', color: '#1C1C1E' },
  timeSeparator: { fontSize: 12, color: '#C7C7CC', marginHorizontal: 8, alignSelf: 'flex-end', marginBottom: 1 },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 11, color: '#8E8E93', fontWeight: '400' },
  workHoursText: { fontSize: 11, color: '#8E8E93', fontWeight: '500', marginLeft: 4 },
  statusContainer: { justifyContent: 'center', alignItems: 'flex-end', marginLeft: 8 },
  badge: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  presentBadge: { backgroundColor: '#E8F9ED' },
  presentText: { color: '#34C759' },
  lateBadge: { backgroundColor: '#FFF2E2' },
  lateText: { color: '#FF9500' },
  earlyBadge: { backgroundColor: '#F0F4FF' },
  earlyText: { color: '#007AFF' },
  absentBadge: { backgroundColor: '#FFEBEA' },
  absentText: { color: '#FF3B30' },
  leaveBadge: { backgroundColor: '#F2EAFE' },
  leaveText: { color: '#8E44AD' },
  emptyContainer: { padding: 30, alignItems: 'center' },
  emptyText: { color: '#8E8E93', fontSize: 13, textAlign: 'center' },
});

export default AttedanceList;
