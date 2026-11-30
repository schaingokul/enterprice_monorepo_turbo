/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { StyleSheet, useColorScheme } from 'react-native';
import { AppProviders } from './src/platform/providers/AppProviders';
import { StatusBar } from './src/platform/phase_1_Core_Foundation/systemUI/StatusBar/StatusBar';

import React, { useEffect } from 'react';

import {
  AppState,
} from 'react-native';


function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {

    const subscription =
      AppState.addEventListener(
        'change',
        (state) => {

          console.log(
            '[AppLifecycle] State:',
            state,
          );
        },
      );

    return () => {
      subscription.remove();
    };

  }, []);

  return (
     <GestureHandlerRootView style={styles.container}>
      <AppProviders >
        {/* <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} /> */}
      </AppProviders>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
