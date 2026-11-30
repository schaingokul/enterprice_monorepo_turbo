import { NotchedTabCardTokens } from './NotchedTabCard.tokens';

export type TabType = string;

export interface TabData {
  id: TabType;
  label: string;
  count: number;
}

export interface StatItem {
  month: string;
  amount: string;
  color: string;
}

export interface NotchedTabCardProps {
  tabs?: TabData[];
  stats?: StatItem[];
  defaultActiveTab?: TabType;
  cardColor?: string;
  tokenOverrides?: Partial<NotchedTabCardTokens['colors']>;
}

export interface NotchedTabCardBackgroundProps {
  activeIndex: number;
  totalTabs: number;
  color?: string;
}

export interface TabHeaderItemProps {
  label: string;
  count: number;
  isActive: boolean;
  totalTabs: number;
  styles?: ReturnType<typeof import('./NotchedTabCard.styles').createStyles>;
  onPress: () => void;
}

export interface StatColumnProps {
  month: string;
  amount: string;
  color: string;
  styles?: ReturnType<typeof import('./NotchedTabCard.styles').createStyles>;
}

export interface NotchedTabCardBodyProps {
  stats: StatItem[];
  styles?: ReturnType<typeof import('./NotchedTabCard.styles').createStyles>;
}