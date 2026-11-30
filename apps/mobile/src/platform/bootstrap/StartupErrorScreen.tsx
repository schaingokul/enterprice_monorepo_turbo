import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface StartupErrorScreenProps {
  message: string;
}

export const StartupErrorScreen = ({
  message,
}: StartupErrorScreenProps) => {

  return (
    <View style={styles.container}>

      <View style={styles.iconContainer}>
        <Text style={styles.icon}>
          !
        </Text>
      </View>

      <Text style={styles.title}>
        Access Unavailable
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <Text style={styles.helpText}>
        Please contact your administrator
        for assistance.
      </Text>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
  },

  icon: {
    fontSize: 30,
    fontWeight: '700',
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },

  message: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 8,
  },

  helpText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    opacity: 0.7,
  },

});