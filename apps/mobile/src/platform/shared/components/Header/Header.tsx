import React, { useMemo } from 'react';
import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useDesignTokens } from '../../../phase_1_Core_Foundation/designToken';
import { useResponsive } from '../../../phase_1_Core_Foundation/responsive';
import { createHeaderTokens } from './Header.tokens';
import { createStyles } from './Header.styles';
import { HeaderProps } from './Header.types';

{/* 
    How to Use this component

    Standard Usage
    <Header
        title="PAYMENTS"
        onBackPress={() => console.log('Go back')}
        avatarSource="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
        showBadge={true}
    />

    Custom Usage
    <Header
        title="PAYMENTS"
        onBackPress={() => console.log('Go back')}
        avatarSource="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
        showBadge={true}
        tokenOverrides={{
            textPrimary: '#FFFFFF',       // Custom title and back button color
            badgeBackground: '#EF4444',   // Custom badge red color
        }}
        style={{ backgroundColor: '#111827' }} // Custom background color
    />
*/}


export const Header: React.FC<HeaderProps> = ({
  title,
  onBackPress,
  onProfilePress,
  avatarSource,
  showBadge = false,
  rightElement,
  tokenOverrides,
  style,
}) => {
  // Read theme tokens and responsive screen metrics
  const globalTokens = useDesignTokens();
  const responsive = useResponsive();

  // Re-evaluates styles dynamically when theme, orientation, or dimensions change
  const styles = useMemo(() => {
    const componentTokens = createHeaderTokens(globalTokens, responsive, tokenOverrides);
    return createStyles(componentTokens);
  }, [globalTokens, responsive, tokenOverrides]);

  const resolvedAvatarSource =
    typeof avatarSource === 'string'
      ? { uri: avatarSource }
      : avatarSource;

  return (
    <View style={[styles.header, style]}>
      {/* Left Slot: Back Button or Spacer */}
      {onBackPress ? (
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBackPress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>{'<'}</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.spacer} />
      )}

      {/* Center Slot: Title */}
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>

      {/* Right Slot: Custom Element, Avatar, or Spacer */}
      <View style={styles.rightContainer}>
        {rightElement ? (
          rightElement
        ) : avatarSource ? (
        <TouchableOpacity
          style={styles.leftContainer}
          onPress={onProfilePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          activeOpacity={0.7}
        >
          <View style={styles.avatarContainer}>
            <Image
              source={resolvedAvatarSource}
              style={styles.avatarImage}
            />
            {showBadge && <View style={styles.avatarBadge} />}
          </View>
        </TouchableOpacity>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>
    </View>
  );
};