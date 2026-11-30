// import React, { useState } from 'react';
// import { View, TextInput, TouchableOpacity } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather'; // Use '@expo/vector-icons/Feather' for Expo
// import { BaseFieldWrapper } from './BaseFieldWrapper';
// import { createPlatformStyles } from '../adapters/StyleAdapter';

// export const FormInput: React.FC<any> = ({
//   value,
//   onChange,
//   placeholder,
//   secureTextEntry,
//   keyboardType,
//   icon, // e.g. "mail", "lock", "user", "phone"
//   error,
// }) => {
//   const [isPasswordHidden, setIsPasswordHidden] = useState(secureTextEntry);

//   const togglePasswordVisibility = () => {
//     setIsPasswordHidden((prev:any) => !prev);
//   };

//   return (
//     <BaseFieldWrapper error={error}>
//       <View style={styles.inputWrapper}>
//         {/* Left Field Icon (Optional) */}
//         {icon ? (
//           <Icon name={icon} size={18} color="#000" style={styles.leftIcon} />
//         ) : null}

//         {/* Text Input */}
//         <TextInput
//           value={value}
//           onChangeText={onChange}
//           placeholder={placeholder}
//           placeholderTextColor="#000"
//           secureTextEntry={isPasswordHidden}
//           keyboardType={keyboardType}
//           style={styles.input}
//         />

//         {/* Password Visibility Toggle Eye Icon */}
//         {secureTextEntry ? (
//           <TouchableOpacity
//             onPress={togglePasswordVisibility}
//             activeOpacity={0.7}
//             hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//             style={styles.rightIcon}
//           >
//             <Icon
//               name={isPasswordHidden ? 'eye-off' : 'eye'}
//               size={18}
//               color="#000"
//             />
//           </TouchableOpacity>
//         ) : null}
//       </View>
//     </BaseFieldWrapper>
//   );
// };

// const styles = createPlatformStyles({
//   inputWrapper: {
//     height: 48,
//     borderBottomWidth: 1,
//     borderBottomColor: 'rgba(53, 50, 50, 0.2)',
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   leftIcon: {
//     marginRight: 10,
//   },
//   input: {
//     flex: 1,
//     height: '100%',
//     color: '#0d0d0d',
//     fontSize: 16,
//   },
//   rightIcon: {
//     marginLeft: 10,
//   },
// });