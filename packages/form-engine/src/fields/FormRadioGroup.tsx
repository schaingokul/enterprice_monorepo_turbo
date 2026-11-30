// import React from 'react';
// import { View, TouchableOpacity, Text } from 'react-native';
// import { BaseFieldWrapper } from './BaseFieldWrapper';
// import { createPlatformStyles } from '../adapters/StyleAdapter';


// export const FormRadioGroup: React.FC<any> = ({ value, onChange, options = [], error }) => (
//   <BaseFieldWrapper error={error}>
//     <View style={styles.radioContainer}>
//       {options.map((option: any) => {
//         const isSelected = option.value === value;
//         return (
//           <TouchableOpacity
//             key={option.value}
//             style={styles.radioOption}
//             onPress={() => onChange(option.value)}
//             activeOpacity={0.7}
//           >
//             <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
//               {isSelected && <View style={styles.radioInner} />}
//             </View>
//             <Text style={styles.inputText}>{option.label}</Text>
//           </TouchableOpacity>
//         );
//       })}
//     </View>
//   </BaseFieldWrapper>
// );

// const styles = createPlatformStyles({
//   radioContainer: { flexDirection: 'row', alignItems: 'center', height: 48 },
//   radioOption: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
//   radioOuter: {
//     height: 18,
//     width: 18,
//     borderRadius: 9,
//     borderWidth: 1.5,
//     borderColor: '#000',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 8,
//   },
//   radioOuterSelected: { borderColor: '#000' },
//   radioInner: { height: 9, width: 9, borderRadius: 4.5, backgroundColor: '#000' },
//   inputText: { color: '#0d0d0d', fontSize: 16 },
// });