
import React, { useCallback, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  useFocusEffect,
} from '@react-navigation/native';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import { useEngineBackNavigation } from '../../navigation/hooks/useEngineBackNavigation';

import EntranceTemplate, {
  EntranceTemplateRef,
} from './ChelseaChatScreen';
import LeaveBalanceCarousel from '../leave-time-off-components/LeaveBalanceCarousel';

export default function ChatScreen() {

  const navigationEngine = useNavigationEngine();

  const entranceRef = useRef<EntranceTemplateRef>(null);

  const leaveMode = useRef<'forward' | 'back' | null>(null);

  const hasFocusedOnce = useRef(false);

  const exitBeforeBack = useCallback(
    () => new Promise<void>((resolve) => {
      if (leaveMode.current === 'forward') {
        entranceRef.current?.cancel();
      }

      leaveMode.current = 'back';

      if (entranceRef.current) {
        entranceRef.current.exit(resolve);
      } else {
        resolve();
      }
    }),
    [],
  );

  useEngineBackNavigation(exitBeforeBack);

  // =========================================
  // RESET AND REPLAY ENTRANCE ON FOCUS
  // =========================================

  useFocusEffect(
    useCallback(() => {

      if (hasFocusedOnce.current) {
        entranceRef.current?.reset();
      }

      leaveMode.current = null;
      hasFocusedOnce.current = true;

      return () => {
        // Screen loses focus
      };

    }, [])
  );

  // =========================================
  // NAVIGATION WITH EXIT ANIMATION
  // =========================================

  const navigateWithAnimation = useCallback(
    (action: () => void) => {

      if (leaveMode.current) return;
      leaveMode.current = 'forward';

      if (entranceRef.current) {
        entranceRef.current.exit(() => {
          action();
        });
      } else {
        action();
      }

    },
    []
  );

  // =========================================
  // HANDLE HARDWARE / NAVIGATION BACK
  // =========================================

  // =========================================
  // UI
  // =========================================

  return (

    <EntranceTemplate

      ref={entranceRef}
      autoEnter={false}

      headerHeight="20%"
      contentHeight="80%"

      HeaderSources={

        <View>

          <Text style={styles.headerTitle}>
            Chelsea Knight
          </Text>

          <Text style={styles.headerSubtitle}>
            Web Designer
          </Text>

        </View>

      }

      ContentSources={

        <View style={styles.content}>

          <LeaveBalanceCarousel />

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() => {

              navigateWithAnimation(() => {
                navigationEngine.navigate('CustomTransitionDemo')
                  .then((result) => {
                    if (!result.success) {
                      leaveMode.current = null;
                      entranceRef.current?.reset();
                      console.warn(
                        `[ChatScreen] Could not open CustomTransitionDemo: ${result.reason ?? 'navigation was blocked'}`,
                      );
                    }
                  })
                  .catch((error: unknown) => {
                    leaveMode.current = null;
                    entranceRef.current?.reset();
                    console.warn(
                      '[ChatScreen] Could not open CustomTransitionDemo.',
                      error,
                    );
                  });
              });

            }}
          >

            <Text style={styles.buttonText}>
              Go to Profile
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
    paddingTop: 20,
  },

  message: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },

  description: {
    color: '#B7B7B9',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
  },

  button: {
    backgroundColor: '#E7FF4F',
    padding: 18,
    borderRadius: 50,
    marginTop: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: '#222222',
    fontWeight: '700',
    fontSize: 16,
  },

});
