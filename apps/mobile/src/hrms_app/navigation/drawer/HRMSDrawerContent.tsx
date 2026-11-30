import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import Svg, { Path } from 'react-native-svg';

import { drawerColors, styles } from './HRMSDrawerContent.styles';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationEngineContext';

const menuItems = [
  { routeName: 'MainTabs', label: 'Dashboard', icon: 'grid-outline' },
  { routeName: 'DrawerAttendance', label: 'Attendance', icon: 'reader-outline' },
  { routeName: 'DrawerPayments', label: 'Finance', icon: 'wallet-outline' },
  { routeName: 'DrawerProfile', label: 'Profile', icon: 'person-outline' },
  { routeName: 'HelpAssistant', label: 'Help', icon: 'person-outline' },
] as const;

export const HRMSDrawerContent: React.FC<DrawerContentComponentProps> = props => {
  const { state, navigation } = props;
  const navigationEngine = useNavigationEngine();
  const activeRoute = state.routes[state.index];

  return (
    <View style={styles.container}>
      <Svg
        pointerEvents="none"
        style={styles.backgroundArt}
        width="100%"
        height="100%"
        viewBox="0 0 300 900"
        preserveAspectRatio="none"
      >
        <Path d="M0 0H300V900H0Z" fill={drawerColors.background} />
        <Path
          d="M0 0V165C20 177 68 190 77 222C82 243 78 261 78 285V650C78 707 64 740 0 777Z"
          fill={drawerColors.rail}
        />
      </Svg>

      <DrawerContentScrollView
        {...props}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.brandArea}>
          <Text style={styles.brandMark} accessibilityLabel="HRMS brand mark">
            🐉
          </Text>
        </View>

        <View style={styles.menuList}>
          {menuItems.map((item) => {
            const route = state.routes.find(
              candidate => candidate.name === item.routeName,
            );

            if (!route) {
              return null;
            }

            const focused = activeRoute?.key === route.key;
            const itemColor = focused
              ? drawerColors.active
              : drawerColors.inactive;

            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: focused }}
                onPress={() => {
                  const event = navigation.emit({
                    type: 'drawerItemPress',
                    target: route.key,
                    canPreventDefault: true,
                  });

                  if (!event.defaultPrevented) {
                    const request = route.name === 'MainTabs'
                      ? navigationEngine.navigate(route.name)
                      : navigationEngine.jumpTo(route.name);

                    request.then(result => {
                      if (!result.success) {
                        console.warn(
                          `[HRMSDrawerContent] Navigation to "${route.name}" was blocked: ${result.reason ?? 'unknown reason'}`,
                        );
                      }
                    }).catch(error => {
                      console.warn(
                        `[HRMSDrawerContent] Navigation to "${route.name}" failed.`,
                        error,
                      );
                    });
                  }
                }}
                style={({ pressed }) => [
                  styles.menuItem,
                  pressed && styles.menuItemPressed,
                ]}
              >
                <View style={styles.iconRail}>
                  <Ionicons name={item.icon} size={20} color={itemColor} />
                </View>
                <Text
                  numberOfLines={1}
                  style={[styles.menuLabel, { color: itemColor }]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <View style={styles.footerAction}>
          <Ionicons name="settings-outline" size={17} color={drawerColors.footerIcon} />
        </View>
        <View style={styles.footerAction}>
          <Ionicons name="notifications-outline" size={17} color={drawerColors.footerIcon} />
        </View>
      </View>
    </View>
  );
};
