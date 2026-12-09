
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ImageBackground,
//   Pressable,
//   StatusBar,
//   useWindowDimensions,
// } from 'react-native';

// import Svg, { Path } from 'react-native-svg';
// import AttendanceCard3 from './AttendanceCard3';

// interface HomeHeaderProps {
//   userName?: string;
//   notificationCount?: number;
//   onMenuPress?: () => void;
//   onNotificationPress?: () => void;
//   onProfilePress?: () => void;
// }

// const clamp = (value: number, min: number, max: number) =>
//   Math.min(Math.max(value, min), max);

// const HomeHeader: React.FC<HomeHeaderProps> = ({
//   userName = 'Suresh Kumar',
//   notificationCount = 3,
//   onMenuPress,
//   onNotificationPress,
//   onProfilePress,
// }) => {
//   const { width } = useWindowDimensions();

//   // Responsive scaling based on 390pt reference width
//   const scale = width / 390;

//   const normalize = (value: number, min: number, max: number) =>
//     clamp(value * scale, min, max);

//   // Header dimensions
//   const headerHeight = normalize(145, 130, 158);

//   // Element dimensions
//   const menuWidth = normalize(30, 27, 34);
//   const menuLineHeight = normalize(3, 2.5, 3.5);

//   const profileSize = normalize(55, 48, 62);
//   const profilePadding = normalize(3, 2, 4);

//   const bellSize = normalize(30, 26, 34);

//   // Typography
//   const greetingFont = normalize(15, 13, 16);
//   const nameFont = normalize(20, 17, 22);
//   const welcomeFont = normalize(12, 10, 13);

//   // Positions
//   const greetingLeft = normalize(52, 46, 58);
//   const profileRight = normalize(12, 9, 14);

//   const bellRight =
//     profileSize + profileRight + normalize(13, 10, 15);

//   const notificationBadgeSize = normalize(19, 17, 21);

//   return (
//     <View
//       style={[
//         styles.container,
//         { height: headerHeight },
//       ]}
//     >
//       <StatusBar
//         backgroundColor="#EAF0FF"
//         barStyle="dark-content"
//       />



//       {/* BUILDING BACKGROUND */}
//       <ImageBackground
//         source={require('./building-bg.png')}
//         style={styles.buildingBackground}
//         resizeMode="cover"
//       />

//       {/* DIAGONAL BACKGROUND */}
//       <View style={styles.diagonalBackground}>
//         <Svg
//           width="100%"
//           height="100%"
//           viewBox="0 0 852 163"
//           preserveAspectRatio="none"
//         >
//           <Path
//             d="
//               M 0 0
//               L 540 0
//               L 430 163
//               L 0 163
//               Z
//             "
//             fill="#EAF0FF"
//           />
//         </Svg>
        
//       </View>

//       {/* MENU */}
//       <Pressable
//         style={[
//           styles.menuButton,
//           {
//             left: normalize(13, 10, 15),
//             top: headerHeight * 0.31,
//             width: menuWidth,
//             height: normalize(25, 22, 28),
//           },
//         ]}
//         onPress={onMenuPress}
//         hitSlop={8}
//       >
//         {[0, 1, 2].map(item => (
//           <View
//             key={item}
//             style={[
//               styles.menuLine,
//               {
//                 width: menuWidth,
//                 height: menuLineHeight,
//               },
//             ]}
//           />
//         ))}
//       </Pressable>

//       {/* GREETING */}
//       <View
//         style={[
//           styles.greetingContainer,
//           {
//             left: greetingLeft,
//             top: headerHeight * 0.29,
//             right: bellRight + bellSize + 8,
//           },
//         ]}
//       >
//         <Text
//           style={[
//             styles.greetingText,
//             { fontSize: greetingFont },
//           ]}
//         >
//           Good Morning,
//         </Text>

//         <Text
//           style={[
//             styles.userName,
//             { fontSize: nameFont },
//           ]}
//           numberOfLines={1}
//           adjustsFontSizeToFit
//           minimumFontScale={0.8}
//         >
//           {userName}
//         </Text>

//         <Text
//           style={[
//             styles.welcomeText,
//             { fontSize: welcomeFont },
//           ]}
//           numberOfLines={1}
//           adjustsFontSizeToFit
//           minimumFontScale={0.8}
//         >
//           Welcome to SmartHRMS
//         </Text>
//       </View>

//       {/* NOTIFICATION */}
//       <Pressable
//         style={[
//           styles.notificationButton,
//           {
//             right: bellRight,
//             top: headerHeight * 0.24,
//             width: bellSize,
//             height: bellSize,
//           },
//         ]}
//         onPress={onNotificationPress}
//         hitSlop={8}
//       >
//         <Svg
//           width="100%"
//           height="100%"
//           viewBox="0 0 46 50"
//         >
//           <Path
//             d="
//               M 9 35
//               L 12 31
//               L 12 19
//               C 12 10 17 5 23 5
//               C 29 5 34 10 34 19
//               L 34 31
//               L 38 35
//               Z
//             "
//             fill="none"
//             stroke="#10164B"
//             strokeWidth={3}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />

//           <Path
//             d="M 19 41 C 20 46 26 46 27 41"
//             fill="none"
//             stroke="#10164B"
//             strokeWidth={3}
//             strokeLinecap="round"
//           />
//         </Svg>

//         {notificationCount > 0 && (
//           <View
//             style={[
//               styles.notificationBadge,
//               {
//                 width: notificationBadgeSize,
//                 height: notificationBadgeSize,
//                 borderRadius: notificationBadgeSize / 2,
//               },
//             ]}
//           >
//             <Text style={styles.notificationCount}>
//               {notificationCount > 99
//                 ? '99+'
//                 : notificationCount}
//             </Text>
//           </View>
//         )}
//       </Pressable>

//       {/* PROFILE */}
//       <Pressable
//         style={[
//           styles.profileButton,
//           {
//             right: profileRight,
//             top: (headerHeight - profileSize) / 2,
//             width: profileSize,
//             height: profileSize,
//             borderRadius: profileSize / 2,
//             padding: profilePadding,
//           },
//         ]}
//         onPress={onProfilePress}
//         hitSlop={8}
//       >
//         <Image
//           source={require('./building-bg.png')}
//           style={styles.profileImage}
//           resizeMode="cover"
//         />
//       </Pressable>
//     </View>
//   );
// };

// export default HomeHeader;

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//     overflow: 'hidden',
//     backgroundColor: '#EAF0FF',
//     position: 'relative',
//   },

//   buildingBackground: {
//     position: 'absolute',
//     width: '100%',
//     height: '100%',
//     right: 0,
//     top: 0,
//     opacity: 0.8,
//   },

//   diagonalBackground: {
//     position: 'absolute',
//     width: '100%',
//     height: '100%',
//     left: 0,
//     top: 0,
//   },

//   menuButton: {
//     position: 'absolute',
//     justifyContent: 'space-between',
//     zIndex: 3,
//   },

//   menuLine: {
//     backgroundColor: '#111642',
//     borderRadius: 5,
//   },

//   greetingContainer: {
//     position: 'absolute',
//     zIndex: 3,
//   },

//   greetingText: {
//     color: '#3D4166',
//     fontWeight: '400',
//     lineHeight: 20,
//   },

//   userName: {
//     color: '#10143F',
//     fontWeight: '800',
//     lineHeight: 25,
//     marginTop: 0,
//   },

//   welcomeText: {
//     color: '#30375D',
//     fontWeight: '500',
//     lineHeight: 16,
//     marginTop: 1,
//   },

//   notificationButton: {
//     position: 'absolute',
//     zIndex: 4,
//   },

//   notificationBadge: {
//     position: 'absolute',
//     right: -5,
//     top: -5,
//     backgroundColor: '#F0183D',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   notificationCount: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '800',
//   },

//   profileButton: {
//     position: 'absolute',
//     backgroundColor: '#FFFFFF',
//     zIndex: 4,
//     elevation: 3,
//     shadowColor: '#526080',
//     shadowOpacity: 0.15,
//     shadowRadius: 5,
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//   },

//   profileImage: {
//     width: '100%',
//     height: '100%',
//     borderRadius: 100,
//   },
// });



import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import AttendanceCard3 from './AttendanceCard3';

const { width } = Dimensions.get('window');

type TripType = 'One way' | 'Round trip' | 'Multi-city';

const NAVY = '#171B70';
const LIGHT_BG = '#F7F7FA';
const TEXT = '#171923';
const MUTED = '#9296A5';

const FlightBookingScreen = () => {
  const [tripType, setTripType] = useState<TripType>('One way');

  const tripOptions: TripType[] = [
    'One way',
    'Round trip',
    'Multi-city',
  ];

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
        
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>
                Good Afternoon, Arya
              </Text>

              <Text style={styles.headerTitle}>
                Where Are You Going?
              </Text>
            </View>

            <TouchableOpacity style={styles.notificationButton}>
              <Text style={styles.notificationIcon}>♧</Text>
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* FLIGHT SEARCH CARD */}
        <View style={styles.searchCard}>

    

    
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

      </ScrollView>
  </>
  );
};

export default FlightBookingScreen;

// STYLES
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: LIGHT_BG,
  },

  scrollContent: {
    paddingBottom: 30,
  },

  // HEADER

  header: {
    height: 220,
    backgroundColor: NAVY,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },

  mapDecoration: {
    position: 'absolute',
    right: -10,
    top: 25,
    width: 190,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },

  mapDot: {
    width: 3,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  greeting: {
    color: '#D1D2E8',
    fontSize: 12,
    marginBottom: 10,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
  },

  notificationButton: {
    width: 40,
    height: 40,
    backgroundColor: '#343A86',
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationIcon: {
    color: '#FFFFFF',
    fontSize: 23,
  },

  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#F8CB62',
  },

  // SEARCH CARD

  searchCard: {
   marginTop: -134,
  },

  // TRIP TABS

  tripTabs: {
    flexDirection: 'row',
    backgroundColor: '#F3F3F7',
    borderRadius: 30,
    padding: 4,
    marginBottom: 15,
  },

  tripTab: {
    flex: 1,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
  },

  activeTripTab: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },

  tripTabText: {
    fontSize: 11,
    color: '#858594',
    fontWeight: '500',
  },

  activeTripTabText: {
    color: NAVY,
    fontWeight: '700',
  },

  // ROUTE

  routeContainer: {
    backgroundColor: '#F8F8FA',
    borderRadius: 19,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 110,
  },

  locationBlock: {
    flex: 1,
  },

  destination: {
    alignItems: 'flex-end',
  },

  fieldLabel: {
    fontSize: 10,
    color: MUTED,
    marginBottom: 4,
  },

  airportCode: {
    fontSize: 27,
    fontWeight: '800',
    color: TEXT,
  },

  cityName: {
    color: '#555867',
    fontSize: 11,
    marginTop: 2,
  },

  countryName: {
    color: '#A2A3AD',
    fontSize: 9,
    marginTop: 3,
  },

  swapButton: {
    width: 34,
    height: 34,
    backgroundColor: NAVY,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },

  swapIcon: {
    color: '#FFFFFF',
    fontSize: 19,
  },

  // DETAILS

  detailsRow: {
    flexDirection: 'row',
    backgroundColor: '#F8F8FA',
    borderRadius: 15,
    marginTop: 9,
    minHeight: 65,
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  detailItem: {
    flex: 1,
    justifyContent: 'center',
  },

  detailLabel: {
    color: '#9294A1',
    fontSize: 10,
    marginBottom: 5,
  },

  detailValue: {
    color: TEXT,
    fontWeight: '700',
    fontSize: 13,
  },

  placeholderValue: {
    color: '#B0B1BB',
    fontSize: 13,
  },

  verticalDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E6E6ED',
    marginHorizontal: 12,
  },

  // SEARCH BUTTON

  searchButton: {
    height: 48,
    borderRadius: 30,
    backgroundColor: NAVY,
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    elevation: 3,
  },

  searchIcon: {
    color: '#FFFFFF',
    fontSize: 22,
    marginRight: 8,
  },

  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  // POPULAR SECTION

  popularSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 16,
    color: TEXT,
    fontWeight: '800',
  },

  seeAll: {
    fontSize: 11,
    color: NAVY,
    fontWeight: '700',
  },

  // FLIGHT CARD

  flightCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    overflow: 'hidden',
    elevation: 3,
  },

  flightCardHeader: {
    backgroundColor: NAVY,
    height: 34,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  airlineName: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  flightDate: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },

  flightDetails: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingTop: 15,
    paddingBottom: 13,
    alignItems: 'center',
  },

  flightLocation: {
    flex: 1,
  },

  flightSmallLabel: {
    fontSize: 8,
    color: '#A3A5B1',
    marginBottom: 5,
    fontWeight: '600',
  },

  flightAirport: {
    fontSize: 24,
    fontWeight: '800',
    color: TEXT,
  },

  flightCity: {
    fontSize: 9,
    color: '#9294A0',
    marginTop: 2,
  },

  flightTime: {
    fontSize: 10,
    fontWeight: '700',
    color: TEXT,
    marginTop: 10,
  },

  flightPath: {
    flex: 1.1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  duration: {
    color: '#737584',
    fontSize: 9,
    fontWeight: '600',
    marginBottom: 7,
  },

  pathLine: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  pathDot: {
    width: 5,
    height: 5,
    backgroundColor: '#A7C7B9',
    borderRadius: 5,
  },

  planeIcon: {
    color: NAVY,
    fontSize: 16,
  },

  flightType: {
    fontSize: 8,
    color: '#A2A3AC',
    marginTop: 7,
  },

  priceContainer: {
    flex: 0.9,
    alignItems: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#EEEEF2',
    marginLeft: 7,
  },

  flightPrice: {
    color: NAVY,
    fontSize: 22,
    fontWeight: '800',
  },

  perPerson: {
    color: '#A1A2AC',
    fontSize: 8,
  },

  flightCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5E5EB',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  footerText: {
    color: '#A1A2AD',
    fontSize: 8,
    fontWeight: '600',
  },

  fakeBarcode: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
});
