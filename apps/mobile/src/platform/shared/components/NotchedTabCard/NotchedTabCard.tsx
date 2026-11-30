import React, { useMemo } from 'react';
import { View } from 'react-native';
import { NotchedTabCardBackground } from './NotchedTabCardBackground';
import { TabHeaderItem } from './TabHeaderItem';
import { NotchedTabCardBody } from './NotchedTabCardBody';
import { useNotchedTabCard } from './useNotchedTabCard';
import { NotchedTabCardProps } from './NotchedTabCard.types';
import { useDesignTokens } from '../../../phase_1_Core_Foundation/designToken';
import { useResponsive } from '../../../phase_1_Core_Foundation/responsive';

import { createNotchedTabCardTokens } from './NotchedTabCard.tokens';
import { createStyles } from './NotchedTabCard.styles';

export const NotchedTabCard: React.FC<NotchedTabCardProps> = (props) => {
  const { activeTab, setActiveTab, tabs, stats } = useNotchedTabCard(props);

  // Read theme tokens and responsive screen metrics
  const globalTokens = useDesignTokens();
  const responsive = useResponsive();

  // Re-evaluates styles dynamically when theme, orientation, or dimensions change
  const styles = useMemo(() => {
    const componentTokens = createNotchedTabCardTokens(
      globalTokens,
      responsive,
      props.tokenOverrides
    );
    return createStyles(componentTokens);
  }, [globalTokens, responsive, props.tokenOverrides]);

  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === activeTab)
  );

  return (
    <View style={styles.container}>
      {/* Background receives totalTabs count */}
      <NotchedTabCardBackground
        activeIndex={activeIndex}
        totalTabs={tabs.length}
        color={props.cardColor}
      />

      <View style={styles.tabHeader}>
        {tabs.map((tab) => (
          <TabHeaderItem
            key={tab.id}
            label={tab.label}
            count={tab.count}
            isActive={activeTab === tab.id}
            totalTabs={tabs.length}
            styles={styles}
            onPress={() => setActiveTab(tab.id)}
          />
        ))}
      </View>

      <NotchedTabCardBody stats={stats} styles={styles} />
    </View>
  );
};