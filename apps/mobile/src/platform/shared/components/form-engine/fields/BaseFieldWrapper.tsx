import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface BaseFieldWrapperProps {
  error?: string;
  children: React.ReactNode;
}

export const BaseFieldWrapper: React.FC<BaseFieldWrapperProps> = ({ error, children }) => {
  return(
  <View style={styles.inputContainer}>
    <View style={styles.contentWrapper}>
      {children}
    </View>
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
)};

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    minHeight: 64, // Allows container to grow if text wraps, instead of forcing fixed 64
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  contentWrapper: {
    width: '100%',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 11,
    marginTop: 2,
  },
});