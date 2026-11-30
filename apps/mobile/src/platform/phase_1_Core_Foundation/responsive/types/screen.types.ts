import { ORIENTATION } from '../constants/responsive.constants';

export type Orientation = (typeof ORIENTATION)[keyof typeof ORIENTATION];

export interface ScreenInfo {
  width: number;

  height: number;

  orientation: Orientation;

  isPortrait: boolean;

  isLandscape: boolean;
}
