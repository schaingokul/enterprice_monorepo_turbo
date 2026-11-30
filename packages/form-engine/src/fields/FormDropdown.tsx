// import React, { useState } from 'react';
// import {
//   TouchableOpacity,
//   Text,
//   StyleSheet,
//   Modal,
//   View,
//   FlatList,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import { BaseFieldWrapper } from './BaseFieldWrapper';
// import { createPlatformStyles } from '../adapters/StyleAdapter';

// export const FormDropdown: React.FC<any> = ({
//   value,
//   onChange,
//   placeholder = 'Select option(s)',
//   options = [],
//   multiple = false,
//   error,
// }) => {
//   const [modalVisible, setModalVisible] = useState(false);

//   const selectedValues: any[] = multiple
//     ? Array.isArray(value)
//       ? value
//       : []
//     : value !== undefined && value !== null && value !== ''
//     ? [value]
//     : [];

//   const handleSelectOption = (optionValue: any) => {
//     if (multiple) {
//       if (selectedValues.includes(optionValue)) {
//         onChange(selectedValues.filter((val) => val !== optionValue));
//       } else {
//         onChange([...selectedValues, optionValue]);
//       }
//     } else {
//       onChange(optionValue);
//       setModalVisible(false);
//     }
//   };

//   const selectedOptions = options.filter((opt: any) =>
//     selectedValues.includes(opt.value)
//   );

//   return (
//     <BaseFieldWrapper error={error}>
//       {/* Trigger Bar */}
//       <TouchableOpacity
//         style={styles.inputField}
//         activeOpacity={0.7}
//         onPress={() => setModalVisible(true)}
//       >
//         <View style={styles.selectedContainer}>
//           {selectedOptions.length === 0 ? (
//             <Text style={styles.placeholderText}>{placeholder}</Text>
//           ) : multiple ? (
//             /* Multi-Select Pills / Badges with Remove Icon */
//             <View style={styles.pillsRow}>
//               {selectedOptions.map((opt: any) => (
//                 <View key={opt.value} style={styles.pill}>
//                   <Text style={styles.pillText}>{opt.label}</Text>
//                   <TouchableOpacity
//                     onPress={() => handleSelectOption(opt.value)}
//                     hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
//                   >
//                     <Icon name="x" size={12} color="#84e879" style={{ marginLeft: 4 }} />
//                   </TouchableOpacity>
//                 </View>
//               ))}
//             </View>
//           ) : (
//             /* Single Selected Text */
//             <Text style={styles.inputText}>{selectedOptions[0]?.label}</Text>
//           )}
//         </View>
//         <Icon name="chevron-down" size={20} color="#84e879" />
//       </TouchableOpacity>

//       {/* Options List Modal */}
//       <Modal
//         visible={modalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
//           <View style={styles.modalOverlay}>
//             <TouchableWithoutFeedback>
//               <View style={styles.modalContainer}>
//                 <View style={styles.modalHeader}>
//                   <Text style={styles.modalTitle}>{placeholder}</Text>
//                   <TouchableOpacity onPress={() => setModalVisible(false)}>
//                     <Icon name="x" size={20} color="#FFF" />
//                   </TouchableOpacity>
//                 </View>

//                 <FlatList
//                   data={options}
//                   keyExtractor={(item, index) =>
//                     item.value?.toString() || index.toString()
//                   }
//                   renderItem={({ item }) => {
//                     const isSelected = selectedValues.includes(item.value);
//                     return (
//                       <TouchableOpacity
//                         style={[
//                           styles.optionItem,
//                           isSelected && styles.selectedOptionItem,
//                         ]}
//                         activeOpacity={0.7}
//                         onPress={() => handleSelectOption(item.value)}
//                       >
//                         <Text
//                           style={[
//                             styles.optionText,
//                             isSelected && styles.selectedOptionText,
//                           ]}
//                         >
//                           {item.label}
//                         </Text>
//                         <View
//                           style={[
//                             styles.checkboxOuter,
//                             isSelected && styles.checkboxSelected,
//                           ]}
//                         >
//                           {isSelected && <Icon name="check" size={14} color="#84e879" />}
//                         </View>
//                       </TouchableOpacity>
//                     );
//                   }}
//                 />
//               </View>
//             </TouchableWithoutFeedback>
//           </View>
//         </TouchableWithoutFeedback>
//       </Modal>
//     </BaseFieldWrapper>
//   );
// };

// const styles = createPlatformStyles({
//   inputField: {
//     minHeight: 48,
//     borderBottomWidth: 1,
//     borderBottomColor: 'rgba(55, 49, 49, 0.2)',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 8,
//   },
//   selectedContainer: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', marginRight: 8 },
//   inputText: { color: '#0d0d0d', fontSize: 16 },
//   placeholderText: { color: '#0d0d0d', fontSize: 16 },
//   pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
//   pill: {
//     backgroundColor: 'rgba(81, 71, 71, 0.2)',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   pillText: { color: '#0d0d0d', fontSize: 12, fontWeight: '500' },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.6)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   modalContainer: {
//     width: '100%',
//     maxHeight: '60%',
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: 'rgba(143, 68, 68, 0.2)',
//     paddingVertical: 16,
//     paddingHorizontal: 12,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//     paddingHorizontal: 8,
//   },
//   modalTitle: { color: '#0d0d0d', fontSize: 14, fontWeight: '600', textTransform: 'uppercase' },
//   optionItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     borderRadius: 8,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   selectedOptionItem: { backgroundColor: 'rgba(101, 91, 91, 0.08)' },
//   optionText: { color: '#0d0d0d', fontSize: 16 },
//   selectedOptionText: { fontWeight: '600' },
//   checkboxOuter: {
//     width: 20,
//     height: 20,
//     borderRadius: 4,
//     borderWidth: 1.5,
//     borderColor: '#0d0d0d',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   checkboxSelected: { backgroundColor: '#0d0d0d', borderColor: '#0d0d0d' },
// });