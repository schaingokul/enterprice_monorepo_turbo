// Without Scroll 
// import React, {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
//   useCallback,
// } from 'react';

// import {
//   SafeAreaView,
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   StatusBar,
//   useWindowDimensions,
//   Animated,
//   PanResponder,
// } from 'react-native';

// import Svg, { Path } from 'react-native-svg';

// // --------------------------------------------------
// // MODULE DATA
// // --------------------------------------------------

// type ModuleItem = {
//   id: string;
//   label: string;
//   icon: string;
// };

// type Point = {
//   x: number;
//   y: number;
// };

// const MODULES: ModuleItem[] = [
//   { id: 'organization', label: 'Organization', icon: '▦' },
//   { id: 'employee', label: 'Employee', icon: '♙' },
//   { id: 'attendance', label: 'Attendance', icon: '▣' },
//   { id: 'payroll', label: 'Payroll & Tax', icon: '₹' },
//   { id: 'compliance', label: 'Compliance', icon: '◇' },
//   { id: 'leave', label: 'Leave & Claims', icon: '✓' },
//   { id: 'reports', label: 'Reports & Analytics', icon: '▥' },
//   { id: 'access', label: 'Access & Roles', icon: '▢' },

//   { id: 'payroll1', label: 'Payroll & Tax', icon: '₹' },
//   { id: 'compliance1', label: 'Compliance', icon: '◇' },
//   { id: 'leave1', label: 'Leave & Claims', icon: '✓' },
//   { id: 'reports1', label: 'Reports & Analytics', icon: '▥' },
//   { id: 'access1', label: 'Access & Roles', icon: '▢' },

//   { id: 'payroll2', label: 'Payroll & Tax', icon: '₹' },
//   { id: 'compliance2', label: 'Compliance', icon: '◇' },
//   { id: 'leave2', label: 'Leave & Claims', icon: '✓' },
//   { id: 'reports2', label: 'Reports & Analytics', icon: '▥' },
//   { id: 'access2', label: 'Access & Roles', icon: '▢' },
// ];

// // --------------------------------------------------
// // COLORS
// // --------------------------------------------------

// const COLORS = {
//   background: '#080809',
//   surface: '#19191C',
//   text: '#F7F5F8',
//   secondary: '#858188',
//   accent: '#DDA8FA',
//   accentDark: '#190E20',
// };

// // --------------------------------------------------
// // PATH CONFIGURATION
// // --------------------------------------------------

// const FIRST_T = 0.04;
// const LAST_T = 0.96;

// const clamp = (value: number, min: number, max: number) =>
//   Math.max(min, Math.min(value, max));

// const getModuleT = (index: number) => {
//   return (
//     FIRST_T +
//     (index / (MODULES.length - 1)) * (LAST_T - FIRST_T)
//   );
// };

// // Exact cubic Bezier curve
// const getBezierPoint = (
//   t: number,
//   width: number,
//   height: number,
// ): Point => {
//   const p0 = { x: width * 0.98, y: 9 };
//   const p1 = { x: width * 0.08, y: height * 0.24 };
//   const p2 = { x: width * 0.08, y: height * 0.76 };
//   const p3 = { x: width * 0.98, y: height - 8 };

//   const u = 1 - t;

//   return {
//     x:
//       u ** 3 * p0.x +
//       3 * u ** 2 * t * p1.x +
//       3 * u * t ** 2 * p2.x +
//       t ** 3 * p3.x,

//     y:
//       u ** 3 * p0.y +
//       3 * u ** 2 * t * p1.y +
//       3 * u * t ** 2 * p2.y +
//       t ** 3 * p3.y,
//   };
// };

// // Find the closest position on the actual Bezier path
// const getNearestPathT = (
//   x: number,
//   y: number,
//   width: number,
//   height: number,
//   arcLeft: number,
//   arcTop: number,
// ) => {
//   let nearestT = FIRST_T;
//   let smallestDistance = Infinity;

//   const samples = 300;

//   for (let i = 0; i <= samples; i++) {
//     const t = FIRST_T + (i / samples) * (LAST_T - FIRST_T);

//     const point = getBezierPoint(t, width, height);

//     const screenX = arcLeft + point.x;
//     const screenY = arcTop + point.y;

//     const distance =
//       (screenX - x) ** 2 + (screenY - y) ** 2;

//     if (distance < smallestDistance) {
//       smallestDistance = distance;
//       nearestT = t;
//     }
//   }

//   return nearestT;
// };

// // --------------------------------------------------
// // MAIN SCREEN
// // --------------------------------------------------

// export default function EmployeeOnboardingScreen() {
//   const { width: screenWidth, height: screenHeight } =
//     useWindowDimensions();

//   const [selectedIndex, setSelectedIndex] = useState(3);
//   const [markerT, setMarkerT] = useState(getModuleT(3));

//   // Scroll offset state representing the starting index view (fractional for smooth momentum/scrolling)
//   const scrollOffsetRef = useRef(3);
//   const [, forceUpdate] = useState({});

//   // Responsive dimensions
//   const arcWidth = Math.max(145, screenWidth * 0.38);
//   const arcHeight = Math.max(450, screenHeight - 190);

//   const arcTop = 120;
//   const arcRight = -2;

//   const arcLeft = screenWidth - arcWidth - arcRight;

//   // Animated path progress
//   const progress = useRef(
//     new Animated.Value(getModuleT(3)),
//   ).current;

//   const currentT = useRef(getModuleT(3));
//   const VISIBLE_WINDOW = 6;
//   // Handle snapping to the nearest valid module index
//   const scrollToModule = useCallback((index: number) => {
//     const safeIndex = clamp(index, 0, MODULES.length - 1);
//     setSelectedIndex(safeIndex);

//     // Animate scroll offset smoothly to center the selected item
//     Animated.spring(animatedScrollOffset, {
//       toValue: safeIndex,
//       stiffness: 180,
//       damping: 20,
//       useNativeDriver: false,
//     }).start();
//   }, []);

//   const animatedScrollOffset = useRef(new Animated.Value(3)).current;

//   useEffect(() => {
//     const listener = animatedScrollOffset.addListener(({ value }) => {
//       scrollOffsetRef.current = value;
//       forceUpdate({});
//     });
//     return () => {
//       animatedScrollOffset.removeListener(listener);
//     };
//   }, [animatedScrollOffset]);

//   // Keep React state synchronized with animation
//   useEffect(() => {
//     const listener = progress.addListener(({ value }) => {
//       currentT.current = value;
//       setMarkerT(value);
//     });

//     return () => {
//       progress.removeListener(listener);
//     };
//   }, [progress]);

//   // --------------------------------------------------
//   // MODULE POSITIONS ON THE CURVE
//   // --------------------------------------------------

//   const categoryPositions = useMemo(() => {
//     return MODULES.map((item, index) => {
//       const t = getModuleT(index);

//       const point = getBezierPoint(
//         t,
//         arcWidth,
//         arcHeight,
//       );

//       return {
//         ...item,
//         index,
//         t,
//         x: arcLeft + point.x,
//         y: arcTop + point.y,
//       };
//     });
//   }, [arcWidth, arcHeight, arcLeft]);

//   // --------------------------------------------------
//   // ANIMATE TO SELECTED MODULE
//   // --------------------------------------------------

//   const moveToModule = useCallback(
//     (index: number) => {
//       const safeIndex = clamp(
//         index,
//         0,
//         MODULES.length - 1,
//       );

//       const targetT = getModuleT(safeIndex);

//       setSelectedIndex(safeIndex);

//       Animated.spring(progress, {
//         toValue: targetT,
//         stiffness: 160,
//         damping: 19,
//         mass: 0.7,
//         useNativeDriver: false,
//       }).start();
//     },
//     [progress],
//   );

//   // --------------------------------------------------
//   // FIND ACTIVE MODULE
//   // --------------------------------------------------

//   const findNearestModule = useCallback((t: number) => {
//     const normalized =
//       (t - FIRST_T) / (LAST_T - FIRST_T);

//     return clamp(
//       Math.round(normalized * (MODULES.length - 1)),
//       0,
//       MODULES.length - 1,
//     );
//   }, []);

//   // --------------------------------------------------
//   // SPEEDOMETER-STYLE PATH GESTURE
//   // --------------------------------------------------

//   const panResponder = useMemo(() => {
//     return PanResponder.create({
//       onStartShouldSetPanResponder: () => false,

//       onMoveShouldSetPanResponder: (_, gesture) => {
//         const verticalMovement =
//           Math.abs(gesture.dy) > 3;

//         const startsNearPath =
//           gesture.x0 >= arcLeft + arcWidth * 0.04 &&
//           gesture.x0 <= screenWidth &&
//           gesture.y0 >= arcTop - 15 &&
//           gesture.y0 <= arcTop + arcHeight + 15;

//         return verticalMovement && startsNearPath;
//       },

//       onPanResponderGrant: () => {
//         progress.stopAnimation();
//       },

//       onPanResponderMove: (_, gesture) => {
//         // Project the finger position onto the curve
//         const nearestT = getNearestPathT(
//           gesture.moveX,
//           gesture.moveY,
//           arcWidth,
//           arcHeight,
//           arcLeft,
//           arcTop,
//         );

//         // Move indicator continuously along the path
//         progress.setValue(nearestT);

//         // Update active module
//         const nearestIndex = Math.round(
//           ((nearestT - FIRST_T) / (LAST_T - FIRST_T)) *
//             (MODULES.length - 1),
//         );

//         setSelectedIndex(
//           clamp(nearestIndex, 0, MODULES.length - 1),
//         );
//       },

//       onPanResponderRelease: () => {
//         // Snap to the closest module
//         const nearestIndex = findNearestModule(
//           currentT.current,
//         );

//         moveToModule(nearestIndex);
//       },

//       onPanResponderTerminate: () => {
//         const nearestIndex = findNearestModule(
//           currentT.current,
//         );

//         moveToModule(nearestIndex);
//       },

//       onPanResponderTerminationRequest: () => false,
//     });
//   }, [
//     arcLeft,
//     arcWidth,
//     arcHeight,
//     arcTop,
//     screenWidth,
//     progress,
//     findNearestModule,
//     moveToModule,
//   ]);

//   // --------------------------------------------------
//   // MARKER POSITION
//   // --------------------------------------------------

//   const markerPoint = getBezierPoint(
//     markerT,
//     arcWidth,
//     arcHeight,
//   );

//   const markerX = arcLeft + markerPoint.x;
//   const markerY = arcTop + markerPoint.y;

//   // --------------------------------------------------
//   // RENDER
//   // --------------------------------------------------

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar
//         barStyle="light-content"
//         backgroundColor={COLORS.background}
//       />

//       <View style={styles.screen}>

//         {/* FIXED HEADER */}

//         <View style={styles.header}>
//           <Text style={styles.heading}>
//             70 %
//             {'\n'}
//             Completed
//           </Text>

//           <Text style={styles.subtitle}>
//             to customize the system
//             {'\n'}
//             for your organization
//           </Text>
//         </View>

//         {/* SVG PATH */}

//         <View
//           pointerEvents="none"
//           style={[
//             styles.arcLayer,
//             {
//               top: arcTop,
//               right: arcRight,
//               width: arcWidth,
//               height: arcHeight,
//             },
//           ]}
//         >
//           <Svg
//             width={arcWidth}
//             height={arcHeight}
//             viewBox={`0 0 ${arcWidth} ${arcHeight}`}
//           >
//             <Path
//               d={`
//                 M ${arcWidth * 0.98} 9
//                 C ${arcWidth * 0.08} ${arcHeight * 0.24},
//                   ${arcWidth * 0.08} ${arcHeight * 0.76},
//                   ${arcWidth * 0.98} ${arcHeight - 8}
//               `}
//               stroke={COLORS.accent}
//               strokeWidth={1.2}
//               strokeOpacity={0.58}
//               fill="none"
//             />
//           </Svg>
//         </View>

//         {/* MODULES ON THE PATH */}

//         <View
//           style={styles.categoryLayer}
//           {...panResponder.panHandlers}
//         >
//           {categoryPositions.map((item) => {
//             const isSelected =
//               selectedIndex === item.index;

//             const rowWidth = Math.min(
//               250,
//               screenWidth * 0.68,
//             );

//             const rowRight =
//               screenWidth - (item.x - 17);

//             return (
//               <Pressable
//                 key={item.id}
//                 onPress={() => moveToModule(item.index)}
//                 accessibilityRole="button"
//                 accessibilityLabel={item.label}
//                 accessibilityState={{
//                   selected: isSelected,
//                 }}
//                 style={[
//                   styles.categoryRow,
//                   {
//                     top: item.y - 15,
//                     right: rowRight,
//                     width: rowWidth,
//                   },
//                 ]}
//               >
//                 <Text
//                   numberOfLines={1}
//                   style={[
//                     styles.categoryLabel,
//                     isSelected &&
//                       styles.categoryLabelSelected,
//                   ]}
//                 >
//                   {item.label}
//                 </Text>

//                 <View
//                   style={[
//                     styles.iconBubble,
//                     isSelected &&
//                       styles.iconBubbleSelected,
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       styles.iconText,
//                       isSelected &&
//                         styles.iconTextSelected,
//                     ]}
//                   >
//                     {item.icon}
//                   </Text>
//                 </View>
//               </Pressable>
//             );
//           })}
//         </View>

//         {/* SPEEDOMETER INDICATOR */}

//         <View
//           pointerEvents="none"
//           style={[
//             styles.markerGlow,
//             {
//               left: markerX - 14,
//               top: markerY - 14,
//             },
//           ]}
//         />

//         <View
//           pointerEvents="none"
//           style={[
//             styles.arcMarker,
//             {
//               left: markerX - 6,
//               top: markerY - 6,
//             },
//           ]}
//         />

//         {/* SELECTED MODULE INFORMATION */}

//         <View style={styles.selectedInfo}>
//           <Text style={styles.selectedCount}>
//             {String(selectedIndex + 1).padStart(2, '0')}
//             {' / '}
//             {String(MODULES.length).padStart(2, '0')}
//           </Text>

//           <Text style={styles.selectedModule}>
//             {MODULES[selectedIndex].label}
//           </Text>
//         </View>

//         {/* FIXED CONTINUE BUTTON */}

//         <View style={styles.bottomArea}>
//           <Pressable
//             onPress={() => {
//               // Navigate using selectedIndex
//               // Example:
//               // navigation.navigate('NextScreen');
//             }}
//             style={({ pressed }) => [
//               styles.continueButton,
//               pressed && styles.continueButtonPressed,
//             ]}
//           >
//             <Text style={styles.continueText}>
//               Continue
//             </Text>
//           </Pressable>

//           <View style={styles.homeIndicator} />
//         </View>

//       </View>
//     </SafeAreaView>
//   );
// }

// // --------------------------------------------------
// // STYLES
// // --------------------------------------------------

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },

//   screen: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//     overflow: 'hidden',
//   },

//   // Header
//   header: {
//     position: 'absolute',
//     top: 25,
//     left: 14,
//     zIndex: 5,
//   },

//   heading: {
//     color: COLORS.text,
//     fontSize: 41,
//     fontWeight: '800',
//   },

//   subtitle: {
//     marginTop: 15,
//     color: COLORS.secondary,
//     fontSize: 15,
//     lineHeight: 22,
//   },

//   // SVG
//   arcLayer: {
//     position: 'absolute',
//     zIndex: 1,
//   },

//   // Modules
//   categoryLayer: {
//     ...StyleSheet.absoluteFill,
//     zIndex: 3,
//   },

//   categoryRow: {
//     position: 'absolute',
//     height: 30,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     columnGap: 10,
//   },

//   categoryLabel: {
//     flexShrink: 1,
//     color: COLORS.secondary,
//     fontSize: 10,
//     letterSpacing: 0.7,
//     fontWeight: '500',
//     textAlign: 'right',
//   },

//   categoryLabelSelected: {
//     color: COLORS.text,
//     fontSize: 12,
//     fontWeight: '800',
//   },

//   iconBubble: {
//     width: 26,
//     height: 26,
//     flexShrink: 0,
//     borderRadius: 20,
//     backgroundColor: COLORS.surface,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   iconBubbleSelected: {
//     backgroundColor: COLORS.accent,
//     shadowColor: COLORS.accent,
//     shadowOpacity: 0.75,
//     shadowRadius: 15,
//     shadowOffset: {
//       width: 0,
//       height: 0,
//     },
//     elevation: 10,
//   },

//   iconText: {
//     color: COLORS.text,
//     fontSize: 13,
//     fontWeight: '500',
//   },

//   iconTextSelected: {
//     color: COLORS.accentDark,
//     fontSize: 16,
//     fontWeight: '900',
//   },

//   // Glowing speedometer marker
//   markerGlow: {
//     position: 'absolute',
//     width: 28,
//     height: 28,
//     borderRadius: 20,
//     backgroundColor: COLORS.accent,
//     opacity: 0.18,
//     zIndex: 4,
//   },

//   arcMarker: {
//     position: 'absolute',
//     width: 12,
//     height: 12,
//     borderRadius: 10,
//     backgroundColor: COLORS.accent,
//     borderWidth: 2,
//     borderColor: '#FFFFFF',
//     shadowColor: COLORS.accent,
//     shadowOpacity: 1,
//     shadowRadius: 10,
//     shadowOffset: {
//       width: 0,
//       height: 0,
//     },
//     elevation: 12,
//     zIndex: 5,
//   },

//   // Selected information
//   selectedInfo: {
//     position: 'absolute',
//     left: 18,
//     bottom: 125,
//     zIndex: 5,
//   },

//   selectedCount: {
//     color: COLORS.accent,
//     fontSize: 12,
//     fontWeight: '700',
//     letterSpacing: 2,
//   },

//   selectedModule: {
//     marginTop: 5,
//     color: COLORS.text,
//     fontSize: 17,
//     fontWeight: '700',
//   },

//   // Bottom button
//   bottomArea: {
//     position: 'absolute',
//     left: 34,
//     right: 34,
//     bottom: 17,
//     zIndex: 6,
//     alignItems: 'center',
//   },

//   continueButton: {
//     width: '100%',
//     height: 72,
//     borderRadius: 40,
//     backgroundColor: COLORS.accent,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   continueButtonPressed: {
//     opacity: 0.86,
//     transform: [{ scale: 0.985 }],
//   },

//   continueText: {
//     color: COLORS.accentDark,
//     fontSize: 20,
//     fontWeight: '700',
//   },

//   homeIndicator: {
//     marginTop: 25,
//     width: 112,
//     height: 5,
//     borderRadius: 5,
//     backgroundColor: '#FFFFFF',
//   },
// });


// With Scroll 
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  useWindowDimensions,
  Animated,
  PanResponder,
} from 'react-native';

import Svg, { Path } from 'react-native-svg';
import TestImportComponent from './TestImportComponent';

// --------------------------------------------------
// MODULE DATA
// --------------------------------------------------

type ModuleItem = {
  id: string;
  label: string;
  icon: string;
};

type Point = {
  x: number;
  y: number;
};

const MODULES: ModuleItem[] = [
  { id: 'organization', label: 'Organization', icon: '▦' },
  { id: 'employee', label: 'Employee', icon: '♙' },
  { id: 'attendance', label: 'Attendance', icon: '▣' },
  { id: 'payroll', label: 'Payroll & Tax', icon: '₹' },
  { id: 'compliance', label: 'Compliance', icon: '◇' },
  { id: 'leave', label: 'Leave & Claims', icon: '✓' },
  { id: 'reports', label: 'Reports & Analytics', icon: '▥' },
  { id: 'access', label: 'Access & Roles', icon: '▢' },

  { id: 'payroll1', label: 'Payroll & Tax', icon: '₹' },
  { id: 'compliance1', label: 'Compliance', icon: '◇' },
  { id: 'leave1', label: 'Leave & Claims', icon: '✓' },
  { id: 'reports1', label: 'Reports & Analytics', icon: '▥' },
  { id: 'access1', label: 'Access & Roles', icon: '▢' },

  { id: 'payroll2', label: 'Payroll & Tax', icon: '₹' },
  { id: 'compliance2', label: 'Compliance', icon: '◇' },
  { id: 'leave2', label: 'Leave & Claims', icon: '✓' },
  { id: 'reports2', label: 'Reports & Analytics', icon: '▥' },
  { id: 'access2', label: 'Access & Roles', icon: '▢' },
];

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const COLORS = {
  background: '#080809',
  surface: '#19191C',
  text: '#F7F5F8',
  secondary: '#858188',
  accent: '#DDA8FA',
  accentDark: '#190E20',
};

// --------------------------------------------------
// PATH CONFIGURATION
// --------------------------------------------------

const FIRST_T = 0.04;
const LAST_T = 0.96;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

// Exact cubic Bezier calculation
const getBezierPoint = (
  t: number,
  width: number,
  height: number,
): Point => {
  const p0 = { x: width * 0.98, y: 9 };
  const p1 = { x: width * 0.08, y: height * 0.24 };
  const p2 = { x: width * 0.08, y: height * 0.76 };
  const p3 = { x: width * 0.98, y: height - 8 };

  const u = 1 - t;

  return {
    x:
      u ** 3 * p0.x +
      3 * u ** 2 * t * p1.x +
      3 * u * t ** 2 * p2.x +
      t ** 3 * p3.x,

    y:
      u ** 3 * p0.y +
      3 * u ** 2 * t * p1.y +
      3 * u * t ** 2 * p2.y +
      t ** 3 * p3.y,
  };
};

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function EmployeeOnboardingScreen() {
  const { width: screenWidth, height: screenHeight } =
    useWindowDimensions();

  const [selectedIndex, setSelectedIndex] = useState(3);

  // --------------------------------------------------
  // ORIGINAL RESPONSIVE DIMENSIONS - UNCHANGED
  // --------------------------------------------------

  const arcWidth = Math.max(145, screenWidth * 0.38);
  const arcHeight = Math.min(900, screenHeight * 0.78);

  const arcTop = 105;
  const arcRight = -2;

  const arcLeft = screenWidth - arcWidth - arcRight;

  // --------------------------------------------------
  // PATH SCROLL CONFIGURATION
  // --------------------------------------------------

  const VISIBLE_WINDOW = 6;
  const CENTER_SLOT = VISIBLE_WINDOW / 2;
  const SCROLL_SENSITIVITY = 70;

  // Initially display module number 4 at the center.
  const animatedScrollOffset = useRef(
    new Animated.Value(3),
  ).current;

  const scrollOffsetRef = useRef(3);
  const dragStartOffsetRef = useRef(3);

  const [scrollOffset, setScrollOffset] = useState(3);

  // Update positions whenever the animated scroll changes.
  useEffect(() => {
    const listener = animatedScrollOffset.addListener(
      ({ value }) => {
        scrollOffsetRef.current = value;
        setScrollOffset(value);
      },
    );

    return () => {
      animatedScrollOffset.removeListener(listener);
    };
  }, [animatedScrollOffset]);

  // --------------------------------------------------
  // SCROLL TO MODULE / SNAP FUNCTION
  // --------------------------------------------------

  const scrollToModule = useCallback(
    (index: number) => {
      const safeIndex = clamp(
        index,
        0,
        MODULES.length - 1,
      );

      setSelectedIndex(safeIndex);

      Animated.spring(animatedScrollOffset, {
        toValue: safeIndex,
        stiffness: 180,
        damping: 20,
        useNativeDriver: false,
      }).start();
    },
    [animatedScrollOffset],
  );

  // --------------------------------------------------
  // PATH-BASED PAN RESPONDER
  // --------------------------------------------------

  const panResponder = useMemo(() => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => false,

      // Only activate for vertical dragging in the
      // curved path and module area.
      onMoveShouldSetPanResponder: (_, gesture) => {
        const isVertical =
          Math.abs(gesture.dy) > 3 &&
          Math.abs(gesture.dy) >
            Math.abs(gesture.dx) * 1.1;

        const isInsidePathArea =
          gesture.x0 >= arcLeft - screenWidth * 0.76 &&
          gesture.x0 <= screenWidth &&
          gesture.y0 >= arcTop - 15 &&
          gesture.y0 <= arcTop + arcHeight + 15;

        return isVertical && isInsidePathArea;
      },

      onPanResponderGrant: () => {
        animatedScrollOffset.stopAnimation();

        dragStartOffsetRef.current =
          scrollOffsetRef.current;
      },

      onPanResponderMove: (_, gesture) => {
        // Upward drag = move to next modules.
        // Downward drag = move to previous modules.

        const deltaItems =
          -gesture.dy / SCROLL_SENSITIVITY;

        const newOffset = clamp(
          dragStartOffsetRef.current + deltaItems,
          0,
          MODULES.length - 1,
        );

        animatedScrollOffset.setValue(newOffset);

        // Highlight the nearest module.
        const nearestIndex = Math.round(newOffset);

        setSelectedIndex(
          clamp(
            nearestIndex,
            0,
            MODULES.length - 1,
          ),
        );
      },

      onPanResponderRelease: () => {
        const finalIndex = Math.round(
          scrollOffsetRef.current,
        );

        scrollToModule(finalIndex);
      },

      onPanResponderTerminate: () => {
        const finalIndex = Math.round(
          scrollOffsetRef.current,
        );

        scrollToModule(finalIndex);
      },

      onPanResponderTerminationRequest: () => false,
    });
  }, [
    animatedScrollOffset,
    arcLeft,
    arcTop,
    arcHeight,
    screenWidth,
    scrollToModule,
  ]);

  // --------------------------------------------------
  // VISIBLE MODULE POSITIONS ALONG THE SVG PATH
  // --------------------------------------------------

  const visibleModules = useMemo(() => {
    const results: Array<
      ModuleItem & {
        index: number;
        x: number;
        y: number;
        isVisible: boolean;
      }
    > = [];

    MODULES.forEach((item, index) => {
      const relativePosition = index - scrollOffset;

      // Show only modules inside the visible path window.
      if (
        relativePosition >= -CENTER_SLOT &&
        relativePosition <= CENTER_SLOT
      ) {
        const normalizedT =
          FIRST_T +
          ((relativePosition + CENTER_SLOT) /
            VISIBLE_WINDOW) *
            (LAST_T - FIRST_T);

        const point = getBezierPoint(
          clamp(normalizedT, FIRST_T, LAST_T),
          arcWidth,
          arcHeight,
        );

        results.push({
          ...item,
          index,
          x: arcLeft + point.x,
          y: arcTop + point.y,
          isVisible:
            normalizedT >= FIRST_T &&
            normalizedT <= LAST_T,
        });
      }
    });

    return results;
  }, [
    scrollOffset,
    arcWidth,
    arcHeight,
    arcLeft,
    arcTop,
  ]);

  // --------------------------------------------------
  // FIXED MARKER AT THE CENTER OF THE PATH
  // --------------------------------------------------

  const centerMarkerT =
    FIRST_T +
    (CENTER_SLOT / VISIBLE_WINDOW) *
      (LAST_T - FIRST_T);

  const markerPoint = getBezierPoint(
    centerMarkerT,
    arcWidth,
    arcHeight,
  );

  const markerWidth = 8;

  const markerX = arcLeft + markerPoint.x;
  const markerY = arcTop + markerPoint.y;

  const markerLeft = markerX - markerWidth / 2;
  const markerTop = markerY - 6.5;

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.screen}>

        {/* HEADER - ORIGINAL DESIGN */}

        <View style={styles.header}>
          <Text style={styles.heading}>
            70 %{' '}
            {'\n'}
            Completed {'\n'}
          </Text>

          <Text style={styles.subtitle}>
            {/* to customize the system
            {'\n'}
            for your organization */}
            {/* <TestImportComponent /> */}
            <TestImportComponent />
          </Text>
        </View>

        {/* RIGHT-SIDE CURVED SVG ARC - UNCHANGED */}

        <View
          pointerEvents="none"
          style={[
            styles.arcLayer,
            {
              top: arcTop,
              right: arcRight,
              width: arcWidth,
              height: arcHeight,
            },
          ]}
        >
          <Svg
            width={arcWidth}
            height={arcHeight}
            viewBox={`0 0 ${arcWidth} ${arcHeight}`}
          >
            <Path
              d={`M ${arcWidth * 0.98} 9
                  C ${arcWidth * 0.08} ${arcHeight * 0.24},
                    ${arcWidth * 0.08} ${arcHeight * 0.76},
                    ${arcWidth * 0.98} ${arcHeight - 8}`}
              stroke={COLORS.accent}
              strokeWidth={1.05}
              strokeOpacity={0.62}
              fill="none"
            />
          </Svg>
        </View>

        {/* PATH SCROLLING MODULES */}

        <View
          pointerEvents="box-none"
          style={styles.categoryLayer}
          {...panResponder.panHandlers}
        >
          {visibleModules.map((item) => {
            if (!item.isVisible) return null;

            const isSelected =
              selectedIndex === item.index;

            // Original row dimensions - unchanged.
            const rowWidth = Math.min(
              310,
              screenWidth * 0.76,
            );

            const rowRightEdge = item.x - 19;
            const rowRight = screenWidth - rowRightEdge;

            return (
              <Pressable
                key={item.id}
                onPress={() => scrollToModule(item.index)}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{
                  selected: isSelected,
                }}
                style={[
                  styles.categoryRow,
                  {
                    top: item.y - 34,
                    right: rowRight,
                    width: rowWidth,
                  },
                ]}
              >
                <Text
                  numberOfLines={2}
                  style={[
                    styles.categoryLabel,
                    isSelected &&
                      styles.categoryLabelSelected,
                  ]}
                >
                  {item.label}
                </Text>

                <View
                  style={[
                    styles.iconBubble,
                    isSelected &&
                      styles.iconBubbleSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.iconText,
                      isSelected &&
                        styles.iconTextSelected,
                    ]}
                  >
                    {item.icon}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* FIXED PATH MARKER */}

        <View
          pointerEvents="none"
          style={[
            styles.arcMarker,
            {
              left: markerLeft,
              top: markerTop,
              width: markerWidth,
            },
          ]}
        />

        {/* BOTTOM CONTINUE BUTTON - UNCHANGED */}

        <View style={styles.bottomArea}>
          <Pressable
            onPress={() => {
              // TODO: Navigate to the next onboarding screen.
            }}
            style={({ pressed }) => [
              styles.continueButton,
              pressed && styles.continueButtonPressed,
            ]}
          >
            <Text style={styles.continueText}>
              Continue
            </Text>
          </Pressable>

          <View style={styles.homeIndicator} />
        </View>

      </View>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// ORIGINAL STYLES - UNCHANGED
// --------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },

  arcLayer: {
    position: 'absolute',
    zIndex: 1,
  },

  arcMarker: {
    position: 'absolute',
    height: 8,
    width: 22,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.9,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
    zIndex: 4,
  },

  header: {
    position: 'absolute',
    top: 25,
    left: 14,
    zIndex: 3,
  },

  heading: {
    color: COLORS.text,
    fontSize: 41,
    fontWeight: '800',
  },

  subtitle: {
    marginTop: 19,
    color: COLORS.secondary,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '400',
  },

  categoryLayer: {
    ...StyleSheet.absoluteFill,
    zIndex: 3,
  },

  categoryRow: {
    position: 'absolute',
    height: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    columnGap: 15,
  },

  categoryLabel: {
    flexShrink: 1,
    color: COLORS.secondary,
    fontSize: 12,
    lineHeight: 21,
    letterSpacing: 1.9,
    fontWeight: '500',
    textAlign: 'right',
  },

  categoryLabelSelected: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },

  iconBubble: {
    width: 32,
    height: 32,
    flexShrink: 0,
    borderRadius: 31,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconBubbleSelected: {
    width: 32,
    height: 32,
    borderRadius: 40,
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.58,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },

  iconText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '500',
  },

  iconTextSelected: {
    color: COLORS.accentDark,
    fontSize: 18,
    fontWeight: '800',
  },

  bottomArea: {
    position: 'absolute',
    left: 34,
    right: 34,
    bottom: 17,
    zIndex: 5,
    alignItems: 'center',
  },

  continueButton: {
    width: '100%',
    height: 62,
    borderRadius: 40,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },

  continueButtonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.985 }],
  },

  continueText: {
    color: COLORS.accentDark,
    fontSize: 20,
    fontWeight: '700',
  },

  homeIndicator: {
    marginTop: 25,
    width: 112,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
});
