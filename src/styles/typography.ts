
export type FontSizeKey =
  | "xs"
  | "sm"
  | "base"
  | "lg"
  | "xl"
  | "xxl"
  | "xxxl"
  | "display";

export const fontSizes: Record<FontSizeKey, number> = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 40,
};

export const lineHeights: Record<FontSizeKey, number> = {
  xs: 16,
  sm: 20,
  base: 14,
  lg: 26,
  xl: 28,
  xxl: 32,
  xxxl: 40,
  display: 48,
};
