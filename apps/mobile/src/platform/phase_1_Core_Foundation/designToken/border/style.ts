export const BorderStyle = {
  solid: 'solid',
  dashed: 'dashed',
  dotted: 'dotted',
} as const;

export type BorderStyleToken = keyof typeof BorderStyle;
export type BorderStyleValue = (typeof BorderStyle)[BorderStyleToken];
