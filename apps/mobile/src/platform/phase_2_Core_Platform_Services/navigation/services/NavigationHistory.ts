import { NavigatorType } from '../models';
import { RouteParams } from '../types';

export interface NavigationHistoryEntry {
  routeName: string;
  params?: RouteParams;
  timestamp: number;

  /**
   * Navigation tree containing this screen.
   */
  treeName?: string;

  /**
   * Navigator directly owning this screen.
   */
  navigatorName?: string;

  /**
   * Type of the owning navigator.
   */
  navigatorType?: NavigatorType;

  /**
   * React Navigation route key.
   */
  routeKey?: string;
}

export interface NavigationHistory {
  push(entry: NavigationHistoryEntry): void;

  pop(): NavigationHistoryEntry | undefined;

  current(): NavigationHistoryEntry | undefined;

  getAll(): NavigationHistoryEntry[];

  clear(): void;

  canGoBack(): boolean;
}

export class DefaultNavigationHistory
  implements NavigationHistory
{
  private readonly history: NavigationHistoryEntry[] = [];

  push(entry: NavigationHistoryEntry): void {
    this.history.push(entry);
  }

  pop(): NavigationHistoryEntry | undefined {
    return this.history.pop();
  }

  current(): NavigationHistoryEntry | undefined {
    return this.history[this.history.length - 1];
  }

  getAll(): NavigationHistoryEntry[] {
    return [...this.history];
  }

  clear(): void {
    this.history.length = 0;
  }

  canGoBack(): boolean {
    return this.history.length > 1;
  }
}