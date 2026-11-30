// import React from 'react';
// import { View, Text, Switch } from 'react-native';
// import { BaseFieldWrapper } from './BaseFieldWrapper';
// import { createPlatformStyles } from '../adapters/StyleAdapter';


// export const FormSwitch: React.FC<any> = ({ label, value, onChange, error }) => (
//   <BaseFieldWrapper error={error}>
//     <View style={styles.switchRow}>
//       <Text style={styles.inputText} numberOfLines={2} ellipsizeMode="tail">
//         {label}
//       </Text>
//       <View style={styles.switchContainer}>
//         <Switch
//           value={!!value}
//           onValueChange={onChange}
//           trackColor={{ false: '#3E3E3E', true: '#4CD964' }}
//           thumbColor="#0d0d0d"
//         />
//       </View>
//     </View>
//   </BaseFieldWrapper>
// );

// const styles = createPlatformStyles({
//   switchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     height: 48,
//     width: '100%',
//   },
//   inputText: {
//     color: '#0d0d0d',
//     fontSize: 14,
//     flex: 1,
//     paddingRight: 12,
//   },
//   switchContainer: {
//     width: 44,
//     alignItems: 'flex-end',
//     justifyContent: 'center',
//     // Reduces switch size by 20% across iOS and Android
//     transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }],
//     marginRight: -4, // Counteracts scale margin offset to keep right edge flush
//   },
// });