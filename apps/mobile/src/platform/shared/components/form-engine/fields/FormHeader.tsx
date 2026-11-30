import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const FormHeader: React.FC<any> = ({ label, subtitle }) => (
  <View style={styles.headerContainer}>
    <Text style={styles.titleText}>{label}</Text>
    {subtitle ? <Text style={styles.subtitleText}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  headerContainer: { marginTop: 15, marginBottom: 10 },
  titleText: { color: '#000', fontSize: 20, fontWeight: '600' },
  subtitleText: { color: '#0d0d0d', fontSize: 14, marginTop: 4 },
});