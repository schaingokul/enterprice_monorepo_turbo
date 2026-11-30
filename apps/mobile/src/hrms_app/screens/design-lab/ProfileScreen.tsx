
import React, { useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  useNavigation,
  usePreventRemove,
} from '@react-navigation/native';

import EntranceTemplate, {
  EntranceTemplateRef,
} from './ChelseaChatScreen';
import LeaveBalanceCard from '../leave-time-off-components/LeaveBalanceCard';

export default function ProfileScreen() {

  const navigation = useNavigation<any>();

  const entranceRef = useRef<EntranceTemplateRef>(null);

  const isLeaving = useRef(false);

  // =========================================
  // EXIT NAVIGATION
  // =========================================

  const navigateWithAnimation = (action: () => void) => {

    if (isLeaving.current) return;

    isLeaving.current = true;

    entranceRef.current?.exit(() => {
      action();
    });

  };

  // =========================================
  // BACK NAVIGATION
  // =========================================

  usePreventRemove(true, ({ data }) => {

    if (isLeaving.current) {
      navigation.dispatch(data.action);
      return;
    }

    navigateWithAnimation(() => {
      navigation.dispatch(data.action);
    });

  });

  // =========================================
  // UI
  // =========================================

  return (

    <EntranceTemplate

      ref={entranceRef}

      headerHeight="20%"
      contentHeight="80%"

      HeaderSources={

        <View>

          <Text style={styles.headerTitle}>
            My Profile
          </Text>

          <Text style={styles.headerSubtitle}>
            Account Details
          </Text>

        </View>

      }

      ContentSources={

        <View style={styles.content}>

          <Text style={styles.title}>
            Profile Screen
          </Text>

          <Text style={styles.description}>
            This screen has its own entrance and exit animation.
          </Text>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() => {

              navigateWithAnimation(() => {
                navigation.goBack();
              });

            }}
          >

            <Text style={styles.buttonText}>
              Back to Chat
            </Text>

          </TouchableOpacity>

        </View>

      }

    />

  );
}

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({

  headerTitle: {
    fontSize: 25,
    fontWeight: '700',
    color: '#171719',
  },

  headerSubtitle: {
    fontSize: 17,
    color: '#777777',
    marginTop: 5,
  },

  content: {
    paddingTop: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },

  description: {
    color: '#B7B7B9',
    fontSize: 15,
    marginTop: 12,
    lineHeight: 23,
  },

  button: {
    backgroundColor: '#E7FF4F',
    padding: 18,
    borderRadius: 30,
    marginTop: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: '#222222',
    fontWeight: '700',
    fontSize: 16,
  },

});
