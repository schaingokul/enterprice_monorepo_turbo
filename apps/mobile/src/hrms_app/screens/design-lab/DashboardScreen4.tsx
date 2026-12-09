
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import AttendanceCard3 from './AttendanceCard3';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

interface DashboardStat {
  id: string;
  title: string;
  value: string;
  icon: string;
  iconColor: string;
  backgroundColor: string;
}

interface Activity {
  id: string;
  title: string;
  time: string;
}

// --------------------------------------------------
// SAMPLE DATA
// --------------------------------------------------

const DASHBOARD_STATS: DashboardStat[] = [
  {
    id: 'employees',
    title: 'Total Employee',
    value: '65',
    icon: 'users',
    iconColor: '#8534E9',
    backgroundColor: '#F0E5FF',
  },
  {
    id: 'present',
    title: 'Total Present',
    value: '59',
    icon: 'users',
    iconColor: '#2871E9',
    backgroundColor: '#E7F0FF',
  },
  {
    id: 'late',
    title: 'Total Late',
    value: '12',
    icon: 'clock',
    iconColor: '#E52EBB',
    backgroundColor: '#FBE6F7',
  },
  {
    id: 'leave',
    title: 'Total Leave',
    value: '6',
    icon: 'users',
    iconColor: '#9833DF',
    backgroundColor: '#F3E6FC',
  },
];

const ACTIVITIES: Activity[] = [
  {
    id: '1',
    title: 'Motion Designer Interview',
    time: '12:00 PM - 01:00 PM',
  },
];

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const DashboardScreen: React.FC = () => {
  const { width } = useWindowDimensions();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#090909"
        barStyle="light-content"
        translucent={false}
      />

      <View style={styles.screen}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* --------------------------------
              TOP BLACK HEADER
          --------------------------------- */}

          <View style={styles.topSection}>

            {/* PROFILE HEADER */}

            <View style={styles.profileHeader}>

              <View style={styles.profileLeft}>

                {/* Replace with actual profile image */}

                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>WW</Text>
                </View>

                <View style={styles.profileInfo}>

                  <Text style={styles.profileName}>
                    Wade Warren
                  </Text>

                  <Text style={styles.profileRole}>
                    Human Resource Manager
                  </Text>

                </View>

              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.notificationButton}
              >
                <Feather
                  name="bell"
                  size={19}
                  color="#FFFFFF"
                />

                <View style={styles.notificationDot} />
              </TouchableOpacity>

            </View>

            {/* WELCOME TEXT */}

            <View style={styles.welcomeSection}>

              <Text style={styles.welcomeTitle}>
                Welcome! Refreshing Monday.
              </Text>

              <Text style={styles.welcomeSubtitle}>
                Great companies are built by great people.
              </Text>

            </View>


              <AttendanceCard3
  date="Today, Wed, Dec 4, 2026"
  time="09:41 AM"
  attendanceStatus="Checked In"
  checkoutStatus="Not Checked Out"
  onCheckOut={() => {
    console.log('Checkout pressed');
  }}
/>


          </View>

          {/* --------------------------------
              WHITE DASHBOARD SHEET
          --------------------------------- */}

          <View style={styles.dashboardSheet}>

            {/* OVERVIEW HEADER */}

            <View style={styles.overviewHeader}>

              <Text style={styles.sectionHeading}>
                Today's Overview
              </Text>

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.overviewMenu}
              >
                <Feather
                  name="more-horizontal"
                  size={21}
                  color="#171717"
                />
              </TouchableOpacity>

            </View>

            {/* --------------------------------
                ATTENDANCE CARD
            --------------------------------- */}


            {/* --------------------------------
                EMPLOYEE STATISTICS
            --------------------------------- */}

            <View style={styles.statisticsContainer}>

              {DASHBOARD_STATS.map((item) => (

                <View
                  key={item.id}
                  style={styles.statItem}
                >

                  <View
                    style={[
                      styles.statIconContainer,
                      {
                        backgroundColor:
                          item.backgroundColor,
                      },
                    ]}
                  >
                    <Feather
                      name={item.icon}
                      size={17}
                      color={item.iconColor}
                    />
                  </View>

                  <View style={styles.statContent}>

                    <Text style={styles.statTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.statValue}>
                      {item.value}
                    </Text>

                  </View>

                </View>

              ))}

            </View>

            {/* --------------------------------
                TODAY'S ACTIVITIES
            --------------------------------- */}

            <View style={styles.activitiesSection}>

              <View style={styles.activitiesHeader}>

                <Text style={styles.sectionHeading}>
                  What's up Today
                </Text>

                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={styles.seeAllText}>
                    See All
                  </Text>
                </TouchableOpacity>

              </View>

              {ACTIVITIES.map((item) => (

                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.7}
                  style={styles.activityItem}
                >

                  {/* ACTIVITY ICON */}

                  <View style={styles.activityIconContainer}>

                    <Feather
                      name="calendar"
                      size={19}
                      color="#8798C1"
                    />

                  </View>

                  {/* ACTIVITY DETAILS */}

                  <View style={styles.activityContent}>

                    <Text
                      style={styles.activityTitle}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Text>

                    <Text style={styles.activityTime}>
                      {item.time}
                    </Text>

                  </View>

                  {/* MORE OPTIONS */}

                  <TouchableOpacity
                    style={styles.activityMenu}
                    activeOpacity={0.7}
                  >
                    <Feather
                      name="more-vertical"
                      size={19}
                      color="#171717"
                    />
                  </TouchableOpacity>

                </TouchableOpacity>

              ))}

            </View>

          </View>

        </ScrollView>

      </View>
    </SafeAreaView>
  );
};

export default DashboardScreen;

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  // SCREEN

  safeArea: {
    flex: 1,
    backgroundColor: '#090909',
  },

  screen: {
    flex: 1,
    backgroundColor: '#bdbdbd',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  // TOP BLACK SECTION

  topSection: {
    backgroundColor: '#292929',
    paddingHorizontal: 13,
    paddingTop: 9,
    paddingBottom: 19,
  },

  // PROFILE

  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 43,
  },

  profileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E9A2A5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F5C6C6',
  },

  avatarText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  profileInfo: {
    marginLeft: 8,
    justifyContent: 'center',
  },

  profileName: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
    letterSpacing: 0.1,
  },

  profileRole: {
    fontSize: 9,
    color: '#AAAAAA',
    marginTop: 3,
    fontWeight: '400',
  },

  notificationButton: {
    width: 34,
    height: 34,
    borderRadius: 20,
    backgroundColor: '#202020',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  notificationDot: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    top: 8,
    right: 9,
  },

  // WELCOME

  welcomeSection: {
    marginTop: 12,
  },

  welcomeTitle: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: -0.25,
  },

  welcomeSubtitle: {
    fontSize: 10,
    color: '#B8B8B8',
    marginTop: 4,
    fontWeight: '400',
  },

  // WHITE DASHBOARD SHEET

  dashboardSheet: {
    flex: 1,
    marginTop: 0,
    paddingHorizontal: 12,
    overflow: 'hidden',
  },

  // OVERVIEW

  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    minHeight: 18,
  },

  sectionHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#151515',
    letterSpacing: -0.15,
  },

  overviewMenu: {
    width: 25,
    height: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ATTENDANCE CARD

  attendanceCard: {
    width: '100%',
    height: 100,
    borderRadius: 17,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 9,
    justifyContent: 'space-between',
  },

  attendanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  attendanceDate: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  currentTimeBadge: {
    minWidth: 51,
    height: 21,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },

  currentTimeText: {
    fontSize: 8,
    color: '#7141C6',
    fontWeight: '600',
  },

  // INNER CLOCK PANEL

  clockPanel: {
    width: '100%',
    height: 47,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.23)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  clockColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  clockLabel: {
    fontSize: 9,
    color: '#E7D9FF',
    fontWeight: '400',
  },

  clockValue: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '600',
    marginTop: 1,
  },

  clockSeparator: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },

  // STATISTICS

  statisticsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
    paddingHorizontal: 5,
  },

  statItem: {
    width: '50%',
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statIconContainer: {
    width: 25,
    height: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statContent: {
    marginLeft: 8,
    flexShrink: 1,
  },

  statTitle: {
    fontSize: 9,
    color: '#555555',
    fontWeight: '500',
  },

  statValue: {
    fontSize: 15,
    color: '#111111',
    fontWeight: '700',
    marginTop: 3,
  },

  // ACTIVITIES

  activitiesSection: {
    marginTop: 2,
    paddingHorizontal: 4,
  },

  activitiesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },

  seeAllText: {
    color: '#6841C5',
    fontSize: 9,
    fontWeight: '600',
  },

  activityItem: {
    width: '100%',
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
  },

  activityIconContainer: {
    width: 27,
    height: 27,
    borderRadius: 6,
    backgroundColor: '#F0F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activityContent: {
    flex: 1,
    marginLeft: 9,
    justifyContent: 'center',
  },

  activityTitle: {
    fontSize: 10,
    color: '#292929',
    fontWeight: '600',
  },

  activityTime: {
    fontSize: 8,
    color: '#999999',
    marginTop: 3,
  },

  activityMenu: {
    width: 23,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

});
