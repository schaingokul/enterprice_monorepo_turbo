
import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
  Alert,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

import Svg, {
  Path,
  Circle,
  Defs,
  Stop,
  LinearGradient as SvgLinearGradient,
} from 'react-native-svg';

import AttendanceCard3 from './AttendanceCard3';
import HRMSCategoryCards from './CategoryCards';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const DESIGN_WIDTH = 852;
const DESIGN_HEIGHT = 330;

const COLORS = {
  navy: '#102A56',
  dark: '#172B4D',
  primary: '#1769D2',
  secondary: '#438CE8',
  light: '#DCEEFF',
  white: '#FFFFFF',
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
          color={COLORS.dark}
        />
      </TouchableOpacity>
    </View>
  );
};


export const RequestDashboard4 = () => {
  return (
    <View style={styles.requestcontainer}>
      <SectionHeader title="Quick Action" />

      <HRMSCategoryCards
        onCategoryPress={(category) => {
          Alert.alert(
            category.title,
            `You selected ${category.title}`,
          );
        }}
      />
    </View>
  );
};

const EmployeeWelcomeHeader: React.FC = () => {
  const { width: screenWidth } = useWindowDimensions();

  const scale = screenWidth / DESIGN_WIDTH;
  const s = (value: number) => value * scale;

  return (
    <LinearGradient
      colors={['#68a9ef', '#DCEBFF', '#F4F8FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView edges={['top']}style={styles.safeArea} >
  <ScrollView
    
    contentContainerStyle={styles.scrollContent}
    showsVerticalScrollIndicator={false}
    bounces={true}
  >
        {/* WELCOME HEADER */}
        <View
          style={{
            width: screenWidth,
            height: s(DESIGN_HEIGHT),
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* SVG BACKGROUND */}
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 852 360"
            preserveAspectRatio="none"
            style={StyleSheet.absoluteFill}
          >
            <Defs>
              <SvgLinearGradient
                id="welcomeGradient"
                x1="0"
                y1="0"
                x2="852"
                y2="330"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset="0%" stopColor="#c2e0fc" />
                <Stop offset="45%" stopColor="#B8D9FF" />
                <Stop offset="100%" stopColor="#8DBBFA" />
              </SvgLinearGradient>
            </Defs>

            {/* ORIGINAL SVG PATH - UNCHANGED */}
          <Path
  d={`
    M 40 10

    H 555

    C 574 10, 581 22, 588 42

    C 598 72, 610 101, 646 108

    C 672 112, 700 110, 724 110

    H 819

    Q 844 110, 844 135

    V 290

    Q 844 315, 819 315

    H 40

    Q 14 315, 14 290

    V 36

    Q 14 10, 40 10

    Z
  `}
  fill="url(#welcomeGradient)"
/>

            {/* NOTIFICATION CIRCLE */}
            <Circle
              cx="668"
              cy="58"
              r="47"
              fill="#FFFFFF"
            />

            {/* NOTIFICATION BELL */}
            <Path
              d="
                M 655 66
                L 655 49
                C 655 40, 661 34, 669 34
                C 677 34, 683 40, 683 49
                V 66
                L 689 72
                H 649
                Z
              "
              stroke={COLORS.navy}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <Path
              d="M 665 77 Q 669 82 673 77"
              stroke={COLORS.navy}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />

            {/* NOTIFICATION INDICATOR */}
            <Circle
              cx="690"
              cy="33"
              r="6"
              fill="#EF4444"
            />

            {/* PROFILE CIRCLE */}
            <Circle
              cx="782"
              cy="58"
              r="47"
              fill="#FFFFFF"
            />

            {/* PROFILE HEAD */}
            <Circle
              cx="782"
              cy="45"
              r="9"
              stroke={COLORS.navy}
              strokeWidth="3.5"
              fill="none"
            />

            {/* PROFILE BODY */}
            <Path
              d="
                M 765 75
                C 765 64, 773 61, 782 61
                C 791 61, 799 64, 799 75
                V 77
                H 765
                Z
              "
              stroke={COLORS.navy}
              strokeWidth="3.5"
              fill="none"
              strokeLinejoin="round"
            />
          </Svg>

          {/* COMPANY LOGO */}
          <View
            style={[
              styles.logo,
              {
                left: s(47),
                top: s(34),
                width: s(74),
                height: s(65),
                borderRadius: s(35),
              },
            ]}
          >
            <Text
              style={{
                fontSize: s(31),
                color: COLORS.white,
              }}
            >
              👥
            </Text>
          </View>

          {/* COMPANY TITLE */}
          <View
            style={[
              styles.companyInfo,
              {
                left: s(145),
                top: s(32),
              },
            ]}
          >
            <Text
              style={[
                styles.companyTitle,
                { fontSize: s(34) },
              ]}
            >
              HRMS
            </Text>

            <Text
              style={[
                styles.companySubtitle,
                { fontSize: s(21) },
              ]}
            >
              Employee Management Services
            </Text>
          </View>

          {/* WELCOME MESSAGE */}
          <View
            style={[
              styles.welcomeContent,
              {
                left: s(50),
                top: s(139),
                width: s(540),
              },
            ]}
          >
            <Text
              style={[
                styles.welcomeTitle,
                { fontSize: s(57) },
              ]}
              numberOfLines={1}
            >
              Hi, Emily!
            </Text>

            <Text
              style={[
                styles.welcomeSubtitle,
                { fontSize: s(22) },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              Welcome to Employee Management Services
            </Text>
          </View>

          {/* EMPLOYEE ILLUSTRATION */}
          <Image
            source={require('./artby-hensi-z7vHb4bJjKk-unsplash.png')}
            resizeMode="contain"
            style={{
              position: 'absolute',
              width: s(340),
              height: s(220),
              right: s(0),
              bottom: s(20),
              transform: [{ scaleX: -1 }],
            }}
          />
        </View>

        {/* ATTENDANCE CARD */}
        <AttendanceCard3
          title="Today s, Overview"
          time="09:41 AM"
          attendanceStatus="Checked In"
          checkoutStatus="Not Checked Out"
          onCheckOut={() => {
            console.log('Checkout pressed');
          }}
        />


      <RequestDashboard4 />
</ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
      safeArea: {
    flex: 1,
    overflow: 'hidden',

  },
  gradient: {
    flex: 1,
     overflow: 'hidden',
  },
 mainContent: {
    paddingHorizontal: 14,
    
  },
  logo: {
    position: 'absolute',
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },

  companyInfo: {
    position: 'absolute',
  },

  companyTitle: {
    color: COLORS.navy,
    fontWeight: '800',
    letterSpacing: -0.8,
  },

  companySubtitle: {
    color: '#294B78',
    fontWeight: '600',
  },

  welcomeContent: {
    position: 'absolute',
  },

  welcomeTitle: {
    color: COLORS.navy,
    fontWeight: '800',
    letterSpacing: -1.5,
  },

  welcomeSubtitle: {
    color: COLORS.dark,
    fontWeight: '600',
  },


scrollContent: {
  flexGrow: 1,
  paddingBottom: 30,
},
   requestcontainer: {
   width: '100%',
    paddingHorizontal:8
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
    backgroundColor: COLORS.dark,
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
    color: COLORS.dark,
    fontSize: 12,
    fontWeight: '600',
  },


});

export default EmployeeWelcomeHeader;
