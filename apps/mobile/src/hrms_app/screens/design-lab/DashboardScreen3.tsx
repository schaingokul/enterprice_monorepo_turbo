
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  Image,
  Alert,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AttendanceCard3 from './AttendanceCard3';
import HomeHeader from './HomeHeader3';
import FlightBookingScreen from './HomeHeader3';
import HRMSCategoryCards from './CategoryCards';

const { width } = Dimensions.get('window');

const COLORS = {
  background: '#F4F7FC',
  white: '#FFFFFF',
  navy: '#101B3C',
  secondary: '#6B7690',
  blue: '#1768E8',
  purple: '#6429DB',
  green: '#08B77B',
  orange: '#E96825',
  border: '#E8ECF4',
};

type IconName = React.ComponentProps<
  typeof MaterialCommunityIcons
>['name'];

interface DashboardHeaderProps {
  employeeName: string;
  greeting?: string;
}

interface SummaryItemProps {
  icon: IconName;
  value: string;
  label: string;
  color: string;
  backgroundColor: string;
}

interface QuickActionProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  color: string;
  backgroundColor: string;
  onPress?: () => void;
}

interface ActivityItemProps {
  icon: IconName;
  title: string;
  subtitle: string;
  status: string;
  color: string;
  statusColor: string;
}

// --------------------------------------------------
// HEADER
// --------------------------------------------------

const DashboardHeader = ({
  employeeName,
  greeting = 'Good Morning,',
}: DashboardHeaderProps) => {
  return (
    <View style={styles.header}>
      {/* Background building decoration */}
      <View style={styles.buildingContainer}>
        <View style={[styles.building, styles.buildingOne]} />
        <View style={[styles.building, styles.buildingTwo]} />
        <View style={[styles.building, styles.buildingThree]} />
      </View>

      <View style={styles.headerContent}>
        <TouchableOpacity style={styles.menuButton}>
          <MaterialCommunityIcons
            name="menu"
            size={29}
            color={COLORS.navy}
          />
        </TouchableOpacity>

        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>{greeting}</Text>

          <Text style={styles.employeeName}>
            {employeeName}
          </Text>

          <Text style={styles.welcomeText}>
            Welcome to SmartHRMS
          </Text>
        </View>

        <TouchableOpacity style={styles.notificationButton}>
          <MaterialCommunityIcons
            name="bell-outline"
            size={27}
            color={COLORS.navy}
          />

          <View style={styles.notificationBadge}>
            <Text style={styles.notificationCount}>3</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.profileContainer}>
          <View style={styles.profilePlaceholder}>
            <MaterialCommunityIcons
              name="account"
              size={35}
              color="#FFFFFF"
            />
          </View>
        </View>
      </View>
    </View>
  );
};

// --------------------------------------------------
// ATTENDANCE CARD
// --------------------------------------------------

const AttendanceCard = () => {
  return (
    <LinearGradient
      colors={['#0758D9', '#174BDB', '#6228DA']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.attendanceCard}
    >
      <View style={styles.attendanceTop}>
        <MaterialCommunityIcons
          name="calendar-month"
          size={28}
          color="#FFFFFF"
        />

        <Text style={styles.attendanceDate}>
          Today, Wed, Dec 4, 2026
        </Text>
      </View>

      <View style={styles.attendanceMain}>
        <View style={styles.attendanceLeft}>
          <Text style={styles.currentTime}>
            09:41 AM
          </Text>

          <View style={styles.checkInRow}>
            <Text style={styles.attendanceHint}>
              You are currently
            </Text>

            <View style={styles.checkedInBadge}>
              <MaterialCommunityIcons
                name="check-circle"
                size={16}
                color="#079967"
              />

              <Text style={styles.checkedInText}>
                Checked In
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.attendanceDivider} />

        <View style={styles.attendanceRight}>
          <View style={styles.checkoutStatus}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.checkoutText}>
              Not Checked Out
            </Text>
          </View>

          <TouchableOpacity style={styles.checkoutButton}>
            <Text style={styles.checkoutButtonText}>
              Check Out
            </Text>

            <MaterialCommunityIcons
              name="arrow-right"
              size={17}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Decorative clock */}
      <View style={styles.clockDecoration}>
        <MaterialCommunityIcons
          name="clock-time-four-outline"
          size={115}
          color="rgba(255,255,255,0.12)"
        />
      </View>
    </LinearGradient>
  );
};

// --------------------------------------------------
// SUMMARY ITEM
// --------------------------------------------------

export const SummaryItem = ({
  icon,
  value,
  label,
  color,
  backgroundColor,
}: SummaryItemProps) => {
  return (
    <View style={styles.summaryItem}>
      <View
        style={[
          styles.summaryIcon,
          { backgroundColor },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={24}
          color={color}
        />
      </View>

      <Text style={styles.summaryValue}>{value}</Text>

      <Text style={styles.summaryLabel}>
        {label}
      </Text>
    </View>
  );
};

// --------------------------------------------------
// SUMMARY SECTION
// --------------------------------------------------

export const SummarySection = () => {
  return (
    <View style={styles.summaryCard}>
      <SummaryItem
        icon="calendar-clock"
        value="22"
        label={'Leaves\nAvailable'}
        color="#4F2BDD"
        backgroundColor="#F0EAFE"
      />

      <SummaryItem
        icon="airplane"
        value="2"
        label="On Duty"
        color="#2587DF"
        backgroundColor="#E6F3FF"
      />

      <SummaryItem
        icon="clock-time-eight-outline"
        value="8"
        label="OT Hours"
        color="#079C72"
        backgroundColor="#E4F9F0"
      />

      <SummaryItem
        icon="calendar-check"
        value="5"
        label={'Pending\nApprovals'}
        color="#E45A1A"
        backgroundColor="#FFF0E7"
      />
    </View>
  );
};

// --------------------------------------------------
// SECTION HEADER
// --------------------------------------------------

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onActionPress?: () => void;
}

export const SectionHeader = ({
  title,
  actionText = 'View All',
  onActionPress,
}: SectionHeaderProps) => {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleContainer}>
        <View style={styles.sectionAccent} />

        <Text style={styles.sectionTitle}>
          {title}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.viewAllButton}
        onPress={onActionPress}
      >
        <Text style={styles.viewAllText}>
          {actionText}
        </Text>

        <MaterialCommunityIcons
          name="arrow-right"
          size={17}
          color={COLORS.purple}
        />
      </TouchableOpacity>
    </View>
  );
};

// --------------------------------------------------
// QUICK ACTION CARD
// --------------------------------------------------

export const QuickActionCard = ({
  icon,
  title,
  subtitle,
  color,
  backgroundColor,
  onPress,
}: QuickActionProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.quickActionCard,
        { backgroundColor },
      ]}
    >
      <View
        style={[
          styles.quickActionIcon,
          { backgroundColor: color },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={25}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.quickActionTextContainer}>
        <Text style={styles.quickActionTitle}>
          {title}
        </Text>

        {subtitle ? (
          <Text style={styles.quickActionSubtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.actionArrow}>
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={color}
        />
      </View>
    </TouchableOpacity>
  );
};

// --------------------------------------------------
// QUICK ACTION SECTION
// --------------------------------------------------

export const QuickActions = () => {
  const actions: QuickActionProps[] = [
    {
      icon: 'calendar-plus',
      title: 'Apply',
      subtitle: 'Leave',
      color: '#6725D9',
      backgroundColor: '#F1ECFF',
    },
    {
      icon: 'clock-time-four',
      title: 'Permission',
      color: '#08B77B',
      backgroundColor: '#E7FAF3',
    },
    {
      icon: 'briefcase',
      title: 'On-Duty',
      color: '#E45B19',
      backgroundColor: '#FFF0E6',
    },
    {
      icon: 'calendar-clock',
      title: 'Fix Attendance',
      color: '#0875DE',
      backgroundColor: '#E9F6FF',
    },
    {
      icon: 'airplane',
      title: 'Travel Claims',
      color: '#08A77B',
      backgroundColor: '#E5FAF1',
    },
    {
      icon: 'file-document',
      title: 'My Requests',
      color: '#6428D9',
      backgroundColor: '#F1EDFF',
    },
  ];

  return (
    <View style={styles.quickActionsSection}>
      <SectionHeader title="Quick Actions" />

      <View style={styles.quickActionGrid}>
        {actions.map((action, index) => (
          <View
            key={action.title}
            style={styles.quickActionWrapper}
          >
            <QuickActionCard
              {...action}
              onPress={() => {
                console.log(
                  'Selected:',
                  action.title,
                );
              }}
            />
          </View>
        ))}
      </View>
    </View>
  );
};



// --------------------------------------------------
// ACTIVITY ITEM
// --------------------------------------------------

export const ActivityItem = ({
  icon,
  title,
  subtitle,
  status,
  color,
  statusColor,
}: ActivityItemProps) => {
  return (
    <View style={styles.activityItem}>
      <View
        style={[
          styles.activityIcon,
          { backgroundColor: color },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={22}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.activityDetails}>
        <Text style={styles.activityTitle}>
          {title}
        </Text>

        <Text style={styles.activitySubtitle}>
          {subtitle}
        </Text>
      </View>

      <View
        style={[
          styles.activityStatus,
          { backgroundColor: statusColor },
        ]}
      >
        <Text style={styles.activityStatusText}>
          {status}
        </Text>
      </View>
    </View>
  );
};

// --------------------------------------------------
// RECENT ACTIVITY SECTION
// --------------------------------------------------

export const RecentActivity = () => {
  return (
    <View style={styles.recentActivityCard}>
      <SectionHeader title="Recent Activity" />

      <ActivityItem
        icon="check"
        title="Attendance Marked"
        subtitle="Today at 09:41 AM"
        status="Checked In"
        color="#079B6D"
        statusColor="#D8F8E9"
      />

      <View style={styles.activityDivider} />

      <ActivityItem
        icon="airplane"
        title="Leave Approved"
        subtitle="On Nov 30, 2026"
        status="Approved"
        color="#5029D6"
        statusColor="#D8F8E9"
      />
    </View>
  );
};

// --------------------------------------------------
// MAIN DASHBOARD SCREEN
// --------------------------------------------------

const DashboardScreen3 = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#EAF2FF"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <FlightBookingScreen />
            {/* <HomeHeader
        userName="Suresh Kumar"
        notificationCount={3}
        onMenuPress={() => console.log('Menu')}
        onNotificationPress={() => console.log('Notifications')}
        onProfilePress={() => console.log('Profile')}
      /> */}

        {/* <AttendanceCard3
  date="Today, Wed, Dec 4, 2026"
  time="09:41 AM"
  attendanceStatus="Checked In"
  checkoutStatus="Not Checked Out"
  onCheckOut={() => {
    console.log('Checkout pressed');
  }}
/> */}

        <View style={styles.mainContent}>



          <SummarySection />
          <QuickActions /> 

          <RecentActivity />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingBottom: 24,
  },

  // HEADER

  header: {
    height: 140,
    backgroundColor: '#EAF2FF',
    overflow: 'hidden',
    justifyContent: 'center',
  },

  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    zIndex: 2,
  },

  menuButton: {
    width: 42,
    justifyContent: 'center',
  },

  greetingContainer: {
    flex: 1,
    marginLeft: 12,
  },

  greeting: {
    fontSize: 14,
    color: '#27365C',
    fontWeight: '400',
  },

  employeeName: {
    fontSize: 18,
    color: COLORS.navy,
    fontWeight: '700',
    marginTop: 1,
  },

  welcomeText: {
    fontSize: 12,
    color: '#455779',
    marginTop: 2,
  },

  notificationButton: {
    width: 38,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 1,
    backgroundColor: '#E72D47',
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationCount: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  profileContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    padding: 3,
    backgroundColor: '#FFFFFF',
    elevation: 3,
  },

  profilePlaceholder: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: '#8098B8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buildingContainer: {
    position: 'absolute',
    right: -10,
    bottom: 0,
    width: 200,
    height: 100,
    flexDirection: 'row',
    alignItems: 'flex-end',
    opacity: 0.22,
  },

  building: {
    backgroundColor: '#6494D6',
    width: 38,
    marginHorizontal: 4,
  },

  buildingOne: {
    height: 55,
  },

  buildingTwo: {
    height: 85,
  },

  buildingThree: {
    height: 65,
  },

  // MAIN CONTENT

  mainContent: {
    paddingHorizontal: 14,
  },

  // ATTENDANCE CARD

  attendanceCard: {
    height: 158,
    borderRadius: 25,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#3156C9',
    shadowOpacity: 0.22,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  attendanceTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  attendanceDate: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },

  attendanceMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginTop: 8,
  },

  attendanceLeft: {
    flex: 1.25,
    justifyContent: 'center',
  },

  currentTime: {
    fontSize: 29,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },

  checkInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    gap: 5,
    flexWrap: 'wrap',
  },

  attendanceHint: {
    fontSize: 10,
    color: '#FFFFFF',
  },

  checkedInBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C7F7E1',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },

  checkedInText: {
    color: '#087D5B',
    fontSize: 10,
    fontWeight: '700',
  },

  attendanceDivider: {
    width: 1,
    height: 65,
    backgroundColor: 'rgba(255,255,255,0.55)',
    marginHorizontal: 12,
  },

  attendanceRight: {
    flex: 0.95,
    justifyContent: 'center',
    gap: 12,
  },

  checkoutStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  checkoutText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },

  checkoutButton: {
    height: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },

  clockDecoration: {
    position: 'absolute',
    right: -12,
    top: -12,
  },

  // SUMMARY

  summaryCard: {
    minHeight: 100,
    backgroundColor: "transparent", 
    flexDirection: 'row',
    alignItems: 'center',

    elevation: 0,
    shadowColor: '#A4B3C9',
    shadowOpacity: 2.90,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  summaryItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 83,
    borderRightWidth: 0,
    // borderRightColor: COLORS.border,
  },

  summaryIcon: {
    width: 34,
    height: 34,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },

  summaryValue: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.navy,
  },

  summaryLabel: {
    fontSize: 10,
    color: '#26314D',
    textAlign: 'center',
    lineHeight: 13,
    marginTop: 2,
  },

  // SECTION HEADER

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop:20
  },

  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  sectionAccent: {
    width: 4,
    height: 19,
    borderRadius: 4,
    backgroundColor: COLORS.purple,
    marginRight: 9,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.navy,
  },

  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  viewAllText: {
    color: COLORS.purple,
    fontSize: 12,
    fontWeight: '600',
  },

  // QUICK ACTIONS

  quickActionsSection: {
    marginTop: 22,
  },

  quickActionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 11,
  },

  quickActionWrapper: {
    width: '49%',
  },

  quickActionCard: {
    minHeight: 64,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    elevation: 1,
    shadowColor: '#AAB6CC',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  quickActionIcon: {
    width: 36,
    height: 36,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },

  quickActionTextContainer: {
    flex: 1,
    marginLeft: 10,
  },

  quickActionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },

  quickActionSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },

  actionArrow: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // RECENT ACTIVITY

  recentActivityCard: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 13,
    marginTop: 22,
    elevation: 2,
    shadowColor: '#AAB6CC',
    shadowOpacity: 0.10,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },

  activityIcon: {
    width: 31,
    height: 31,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },

  activityDetails: {
    flex: 1,
    marginLeft: 11,
  },

  activityTitle: {
    fontSize: 12,
    color: COLORS.navy,
    fontWeight: '700',
  },

  activitySubtitle: {
    fontSize: 10,
    color: '#65718A',
    marginTop: 3,
  },

  activityStatus: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    marginLeft: 5,
  },

  activityStatusText: {
    fontSize: 10,
    color: '#087D5B',
    fontWeight: '600',
  },

  activityDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 45,
  },

});

export default DashboardScreen3;
