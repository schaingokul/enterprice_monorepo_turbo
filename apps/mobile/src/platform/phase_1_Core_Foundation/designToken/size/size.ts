import { IconSize } from './icon';
import { AvatarSize } from './avatar';
import { ImageSize } from './image';
import { ComponentSize } from './component';

/**
 * Complete size token collection.
 */
export const Size = {
  icon: IconSize,
  avatar: AvatarSize,
  image: ImageSize,
  component: ComponentSize,
} as const;

export type SizeType = typeof Size;
