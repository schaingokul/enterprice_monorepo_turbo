
// import type {TransitionTree} from './TransitionTree';

// export const chatProfileTransitionTree: TransitionTree = {
//   name: 'ChatProfileTransitions',

//   enabled: true,

//   default: {
//     enabled: true,
//     mode: 'sequential',
//     managed: true,
//   },

//   navigators: [
//     {
//       name: 'ChatStack',
//       type: 'stack',

//       enabled: true,

//       default: {
//         enabled: true,
//         mode: 'sequential',
//         managed: true,

//         enter: {
//           enabled: true,
//           type: 'slide',
//           direction: 'up',
//           duration: 900,
//           easing: 'cubicOut',
//         },

//         exit: {
//           enabled: true,
//           type: 'slide',
//           direction: 'down',
//           duration: 750,
//           easing: 'cubicIn',
//         },
//       },

//       screens: [
//         {
//           name: 'ChatScreen',
//           enabled: true,
//         },
//         {
//           name: 'ProfileScreen',
//           enabled: true,
//         },
//       ],
//     },
//   ],
// };
