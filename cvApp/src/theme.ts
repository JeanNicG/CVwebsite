import { StyleSheet, type PressableStateCallbackType, type StyleProp, type ViewStyle } from 'react-native';

export type ThemeName = 'dark' | 'light' | 'everforest';

export type Palette = {
  background: string;
  surface: string;
  text: string;
  title: string;
  muted: string;
  accent: string;
  link: string;
  rule: string;
  hover: string;
  logoTile: string;
  mediaBackdrop: string;
  navDash: string;
  shadow: string;
  imageOutline: string; // pure black/white at 10%, never tinted
  statusBar: 'light' | 'dark';
};

export const palettes: Record<ThemeName, Palette> = {
  dark: {
    background: '#1b1b1b',
    surface: '#222222',
    text: '#e0e0e0',
    title: '#fafafa',
    muted: '#a0a0a0',
    accent: '#e0a526',
    link: '#f2c15d',
    rule: '#2c2c2c',
    hover: '#333333',
    logoTile: '#f5f5f5',
    mediaBackdrop: '#000000',
    navDash: '#444444',
    shadow: 'rgba(0,0,0,0.5)',
    imageOutline: 'rgba(255,255,255,0.1)',
    statusBar: 'light',
  },
  light: {
    background: '#fafafa',
    surface: '#ffffff',
    text: '#3a3a3a',
    title: '#111111',
    muted: '#6b6b6b',
    accent: '#b4570a',
    link: '#8f4608',
    rule: '#e0e0e0',
    hover: '#ececec',
    logoTile: '#f5f5f5',
    mediaBackdrop: '#000000',
    navDash: '#c4c4c4',
    shadow: 'rgba(0,0,0,0.14)',
    imageOutline: 'rgba(0,0,0,0.1)',
    statusBar: 'dark',
  },
  everforest: {
    background: '#2d353b',
    surface: '#343f44',
    text: '#d3c6aa',
    title: '#d3c6aa',
    muted: '#9da9a0',
    accent: '#a7c080',
    link: '#83c092',
    rule: '#3d484d',
    hover: '#475258',
    logoTile: '#f3ead3',
    mediaBackdrop: '#232a2e',
    navDash: '#475258',
    shadow: 'rgba(0,0,0,0.4)',
    imageOutline: 'rgba(255,255,255,0.1)',
    statusBar: 'light',
  },
};

export const DEFAULT_THEME: ThemeName = 'everforest';

export const font = {
  display: 'BricolageGrotesque_700Bold',
  displayBold: 'BricolageGrotesque_600SemiBold',
  body: 'Inter_400Regular',
  bodyItalic: 'Inter_400Regular_Italic',
  bodyBold: 'Inter_600SemiBold',
};

export const fontSize = {
  caption: 12,
  small: 13,
  label: 14,
  body: 16,
  lead: 17,
  subheading: 18,
  heading: 29,
  titleCompact: 36,
  title: 48,
};

export const lineHeight = {
  caption: 20,
  compact: 22,
  body: 25,
  lead: 26,
  heading: 36,
  titleCompact: 42,
  title: 54,
};

export const space = {
  hair: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  xxl: 16,
  xxxl: 20,
  huge: 24,
  jumbo: 32,
};

export const radius = {
  small: 8,
  medium: 12,
  large: 14,
  pill: 22,
};

export const borderWidth = { thin: 1, thick: 2 };

export const shadow = {
  floating: (colors: Palette) => `0 4px 14px ${colors.shadow}`,
  popover: (colors: Palette) => `0 8px 24px ${colors.shadow}`,
};

export const focusRing = (colors: Palette) =>
  ({ outlineColor: colors.accent, outlineStyle: 'solid', outlineWidth: 2, outlineOffset: 2 }) as const;

export const layout = {
  wideBreakpoint: 640, // at/above this width the entry date moves to a left column
  sidebarBreakpoint: 900, // at/above this width the nav becomes a fixed left sidebar
  sidebarWidth: 300,
  contentMaxWidth: 1040,
  textMaxWidth: 620, // reading column
  dateColumnWidth: 150,
  minTouchTarget: 44,
};

const PRESSED_OPACITY = 0.6;
const PRESSED_SCALE = 0.96;
const PRESS_TRANSITION_MS = 120;

export const common = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  pressed: { opacity: PRESSED_OPACITY, transform: [{ scale: PRESSED_SCALE }] },
  fullWidth: { maxWidth: '100%' }, // instead of the reading column
});

export const pressTransition = { transitionProperty: ['transform', 'opacity'], transitionDuration: PRESS_TRANSITION_MS } as const;

// react-native-web adds `hovered` and `focused` to the Pressable state; React Native's types don't know them.
export type PressState = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

// Shared Pressable look: the base styles, then press feedback, then the focus ring.
export const pressStyle = ({ pressed, focused }: PressState, focusedStyle: StyleProp<ViewStyle>, ...base: StyleProp<ViewStyle>[]) => [
  ...base,
  pressTransition as ViewStyle, // web-only keys, unknown to React Native's types
  pressed && common.pressed,
  focused && focusedStyle,
];

// react-native-web passes `text-wrap` through, but React Native's style types don't know it.
export const textWrap = (mode: 'balance' | 'pretty'): object => ({ textWrap: mode });

export const bodyText = (colors: Palette) =>
  ({
    color: colors.text,
    fontFamily: font.body,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    maxWidth: layout.textMaxWidth,
    ...textWrap('pretty'),
  }) as const;
