// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { createPlatformStyles } from '../adapters/StyleAdapter';

// interface BaseFieldWrapperProps {
//   error?: string;
//   children: React.ReactNode;
// }

// export const BaseFieldWrapper: React.FC<BaseFieldWrapperProps> = ({ error, children }) => {
//   return(
//   <View style={styles.inputContainer}>
//     <View style={styles.contentWrapper}>
//       {children}
//     </View>
//     {error ? <Text style={styles.errorText}>{error}</Text> : null}
//   </View>
// )};
// export const styles = createPlatformStyles({
//   inputContainer: {
//     width: '100%',
//     minHeight: 64,
//     justifyContent: 'flex-end',
//     marginBottom: 10,
//   },
//   contentWrapper: {
//     width: '100%',
//   },
//   errorText: {
//     color: '#FF5252',
//     fontSize: 11,
//     marginTop: 2,
//   },
// });