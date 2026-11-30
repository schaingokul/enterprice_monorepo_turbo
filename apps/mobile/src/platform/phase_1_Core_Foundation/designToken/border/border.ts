import { BorderWidth } from './width';
import { BorderStyle } from './style';

/**
 * Complete border token collection.
 */
export const Border = {
  width: BorderWidth,
  style: BorderStyle,
} as const;

export type BorderType = typeof Border;
