// import React from 'react';
// import {
//   StyleSheet,
//   View,
// } from 'react-native';

// import {
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// import {
//   TabBar,
// } from './TabBar';

// import type {
//   TabBarProps,
// } from './TabBar.types';

// /**
//  * ============================================================
//  * TabBarOverlay
//  * ============================================================
//  *
//  * Platform-level overlay host for TabBar.
//  *
//  * Responsibilities:
//  * - Position TabBar above screen content
//  * - Prevent TabBar from consuming content height
//  * - Handle top/bottom safe-area inset
//  * - Keep TabBar independent from navigation logic
//  *
//  * NOT responsible for:
//  * - Navigation
//  * - Authentication
//  * - Permissions
//  * - Security
//  * - Route management
//  * - Application state
//  */
// export interface TabBarOverlayProps
//   extends TabBarProps {
//   /**
//    * Content rendered underneath the TabBar.
//    */
//   children: React.ReactNode;
// }

// export const TabBarOverlay: React.FC<
//   TabBarOverlayProps
// > = ({
//   children,

//   position = 'bottom',

//   safeArea,

//   ...tabBarProps
// }) => {
//   const insets = useSafeAreaInsets();

//   const safeAreaEnabled =
//     safeArea?.enabled ?? true;

//   const edges =
//     safeArea?.edges ?? ['bottom'];

//   const topInset =
//     safeAreaEnabled && edges.includes('top')
//       ? insets.top
//       : 0;

//   const bottomInset =
//     safeAreaEnabled && edges.includes('bottom')
//       ? insets.bottom
//       : 0;

//   return (
//     <View style={styles.container}>
//       {/* ======================================================
//           Screen Content
//           ====================================================== */}

//       <View style={styles.content}>
//         {children}
//       </View>

//       {/* ======================================================
//           TabBar Overlay
//           ====================================================== */}

//       <View
//         pointerEvents="box-none"
//         style={[
//           styles.overlay,

//           position === 'top'
//             ? styles.overlayTop
//             : styles.overlayBottom,

//           position === 'top'
//             ? {
//                 paddingTop: topInset,
//               }
//             : {
//                 paddingBottom: bottomInset,
//               },
//         ]}
//       >
//         <TabBar
//           {...tabBarProps}
//           position={position}
//           mode="floating"
//           overlay
//           safeArea={{
//             ...safeArea,
//             enabled: false, // Prevents double bottom padding
//           }}
//         />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   /**
//    * ==========================================================
//    * Root
//    * ==========================================================
//    *
//    * flex: 1 ensures the overlay host occupies the
//    * available screen without adding extra height.
//    */
//   container: {
//     flex: 1,
//     position: 'relative',
  
//   },

//   /**
//    * ==========================================================
//    * Content
//    * ==========================================================
//    *
//    * Content fills the complete available area.
//    */
//   content: {
//     flex: 1,
//   },

//   /**
//    * ==========================================================
//    * Overlay
//    * ==========================================================
//    *
//    * Absolute positioning is the important part.
//    *
//    * This prevents TabBar from participating in the
//    * normal layout flow.
//    */
//   overlay: {
//     position: 'absolute',

//     left: 0,
//     right: 0,

//     zIndex: 1000,

//     elevation: 1000,

//     pointerEvents: 'box-none',
    

//   },

//   /**
//    * ==========================================================
//    * Bottom
//    * ==========================================================
//    */
//   overlayBottom: {
//     bottom: 0,
//   },

//   /**
//    * ==========================================================
//    * Top
//    * ==========================================================
//    */
//   overlayTop: {
//     top: 0,
//   },
// });




import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabBar } from './TabBar';
import type { TabBarProps } from './TabBar.types';

export interface TabBarOverlayProps extends TabBarProps {
  children: React.ReactNode;
}

export const TabBarOverlay: React.FC<TabBarOverlayProps> = ({
  children,
  ...tabBarProps
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>

      <View
        pointerEvents="box-none"
        style={[
          styles.overlay,
          { paddingBottom: insets.bottom },
        ]}
      >
        <TabBar {...tabBarProps} overlay />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  content: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    elevation: 1000,
    pointerEvents: 'box-none',
  },
});