import type {
  NavigationSecurityContext,
} from '../models/NavigationContext';

export interface NavigationSecurityContextProvider {
  getSecurityContext(): Promise<NavigationSecurityContext>;
}