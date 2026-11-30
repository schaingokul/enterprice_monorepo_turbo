// AppScrollView.tsx (For static forms, details, and cards)

{/* Layer 3: Universal Scroll Primitive
    Standard vertical scrolling content (forms, long pages)
      <AppScrollView horizontal={false} >
        <Text style={styles.title}>Form Header</Text>
        <TextInput placeholder="Enter text here..." style={styles.input} />
        <Button title="Submit" onPress={() => {}} />
      </AppScrollView>

      <AppScrollView horizontal={true} contentContainerStyle={styles.horizontalWrapper}>
        <View style={styles.chip}><Text>All</Text></View>
        <View style={styles.chip}><Text>Active</Text></View>
        <View style={styles.chip}><Text>Pending</Text></View>
      </AppScrollView>

*/}

import React from 'react';
import { ScrollView, ScrollViewProps, StyleSheet } from 'react-native';
import { useCustomTabBarHeight } from '../components/navigation/TabBar';

interface AppScrollViewProps extends ScrollViewProps {
  horizontal?: boolean;
  withTabBar?: boolean;
}

export const AppScrollView: React.FC<AppScrollViewProps> = ({
  horizontal = false,
  withTabBar = true,
  contentContainerStyle,
  children,
  ...props
}) => {
  // 🎯 Pass `withTabBar` (boolean) correctly into the hook
  const tabBarPadding = horizontal ? 0 : useCustomTabBarHeight(withTabBar);

  return (
    <ScrollView
      horizontal={horizontal}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        horizontal ? styles.horizontalContent : styles.verticalContent,
        { paddingBottom: horizontal ? 16 : tabBarPadding + 16 },
        contentContainerStyle,
      ]}
      {...props}
    >
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  verticalContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  horizontalContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
});