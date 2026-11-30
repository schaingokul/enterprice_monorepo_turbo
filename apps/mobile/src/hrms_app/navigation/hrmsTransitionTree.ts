
// import type {TransitionTree} from '../../platform/phase_2_Core_Platform_Services/navigation/transitions/tree/TransitionTree';

// export const hrmsTransitionTree: TransitionTree = {
//   name: 'HRMS',
//   enabled: true,

//   // =========================================
//   // GLOBAL DEFAULT TRANSITION
//   // =========================================

//   default: {
//     enabled: false,
//     mode: 'sequential',
//     managed: true,

//     enter: {
//       enabled: true,
//       type: 'slide',
//       direction: 'up',
//       duration: 0,
//       easing: 'cubicOut',
//       opacity: true,
//     },

//     exit: {
//       enabled: true,
//       type: 'slide',
//       direction: 'down',
//       duration: 500,
//       easing: 'cubicIn',
//       opacity: true,
//     },
//   },

//   // =========================================
//   // NAVIGATOR CONFIGURATIONS
//   // =========================================

//   navigators: [
//     {
//       // =====================================
//       // ROOT NAVIGATOR
//       // =====================================

//       name: 'HRMSRoot',
//       type: 'stack',
//       enabled: true,

//       default: {
//         enabled: false,
//         mode: 'sequential',

//         enter: {
//           type: 'slide',
//           direction: 'right',
//           duration: 650,
//           easing: 'cubicOut',
//         },

//         exit: {
//           type: 'slide',
//           direction: 'left',
//           duration: 450,
//           easing: 'cubicIn',
//         },
//       },

//       // =====================================
//       // ROOT SCREENS
//       // =====================================

//       screens: [
//         {
//           name: 'Splash',
//           enabled: true,

//           transition: {
//             enabled: false,

//             enter: {
//               type: 'fade',
//               duration: 0,
//               easing: 'easeOut',
//             },

//             exit: {
//               type: 'fade',
//               duration: 300,
//               easing: 'easeIn',
//             },
//           },
//         },

//         {
//           name: 'Welcome',
//           enabled: true,

//           transition: {
//             enabled: false,

//             enter: {
//               type: 'slide',
//               direction: 'up',
//               duration: 0,
//               easing: 'cubicOut',
//             },

//             exit: {
//               type: 'slide',
//               direction: 'down',
//               duration: 450,
//               easing: 'cubicIn',
//             },
//           },
//         },
//       ],

//       // =====================================
//       // NESTED NAVIGATORS
//       // =====================================

//       navigators: [
//         // ===================================
//         // AUTH STACK
//         // ===================================

//         {
//           name: 'AuthStack',
//           type: 'stack',
//           enabled: true,

//           default: {
//             enabled: false,
//             mode: 'sequential',
//             enter: {
//               type: 'slide',
//               direction: 'right',
//               duration: 650,
//               easing: 'cubicOut',
//             },

//             exit: {
//               type: 'slide',
//               direction: 'left',
//               duration: 450,
//               easing: 'cubicIn',
//             },
//           },

//           screens: [
//             {name: 'ClientLogin', enabled: true},
//             {name: 'userLogin', enabled: true},
//             {name: 'dashboard', enabled: true},
//             {name: 'projectdetail', enabled: true},
//             {name: 'calender', enabled: true},
//             {name: 'inspo', enabled: true},
//             {name: 'inspo2', enabled: true},
//             {name: 'paymentScreen', enabled: true},
//             {name: 'attendance', enabled: true},
//             {name: 'attedanceList', enabled: true},
//             {name: 'tabscreen', enabled: true},
//             {name: 'masterclean', enabled: true},
//           ],
//         },

//         // ===================================
//         // MAIN TAB NAVIGATOR
//         // ===================================

//         {
//           name: 'MainTabs',
//           type: 'tab',
//           enabled: true,

//           default: {
//             enabled: false,
//             mode: 'parallel',

//             enter: {
//               type: 'fade',
//               duration: 300,
//               easing: 'easeOut',
//             },

//             exit: {
//               type: 'fade',
//               duration: 200,
//               easing: 'easeIn',
//             },
//           },

//           screens: [
//             {name: 'Home', enabled: true},
//             {name: 'Memories', enabled: true},
//             {name: 'Send', enabled: true},
//             {name: 'Feedback', enabled: true},
//           ],
//         },

//         // ===================================
//         // CHAT AND PROFILE STACK
//         // ===================================

//         {
//           name: 'ChatProfileStack',
//           type: 'stack',
//           enabled: true,

//           default: {
//             enabled: true,
//             mode: 'sequential',
//             managed: true,

//             enter: {
//               enabled: true,
//               type: 'slide',
//               direction: 'up',
//               duration: 700,
//               easing: 'cubicOut',
//               opacity: true,
//             },

//             exit: {
//               enabled: true,
//               type: 'slide',
//               direction: 'down',
//               duration: 500,
//               easing: 'cubicIn',
//               opacity: true,
//             },
//           },

//           screens: [
//             {
//               name: 'ChatScreen',
//               enabled: true,
//             },

//             {
//               name: 'ProfileScreen',
//               enabled: true,
//             },
//           ],
//         },
//       ],
//     },
//   ],
// };
