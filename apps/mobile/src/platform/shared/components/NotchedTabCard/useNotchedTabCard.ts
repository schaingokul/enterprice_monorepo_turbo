import { useState } from 'react';
import { TabType, TabData, StatItem, NotchedTabCardProps } from './NotchedTabCard.types';

const DEFAULT_TABS: TabData[] = [
  { id: 'paid', label: 'Paid', count: 8 },
  { id: 'pending', label: 'Pending', count: 4 },
  { id: 'unpaid', label: 'Unpaid', count: 2 },
  
];

const DEFAULT_STATS: StatItem[] = [
  { month: 'OCT', amount: '$2600.00', color: '#EADBC8' },
  { month: 'NOV', amount: '$3200.00', color: '#EADBC8' },
  { month: 'DEC', amount: '$2100.00', color: '#EAB308' },
];

export const useNotchedTabCard = (props?: NotchedTabCardProps) => {
  const tabs = props?.tabs && props.tabs.length > 0 ? props.tabs : DEFAULT_TABS;
  const stats = props?.stats && props.stats.length > 0 ? props.stats : DEFAULT_STATS;

  const [activeTab, setActiveTab] = useState<TabType>(
    props?.defaultActiveTab || tabs[0].id
  );

  return {
    activeTab,
    setActiveTab,
    tabs,
    stats,
  };
};