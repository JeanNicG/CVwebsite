import { StyleSheet } from 'react-native';

export const colors = {
  background: '#1b1b1b',
  surface: '#222222',
  text: '#e0e0e0',
  title: '#fafafa',
  muted: '#a0a0a0',
  accent: '#338bd5',
  link: '#90caf9',
  rule: '#2c2c2c',
  logoTile: '#f5f5f5',
  mediaBackdrop: '#000000',
  navDash: '#444444',
};

export const font = {
  display: 'Inter_700Bold',
  displayBold: 'Inter_600SemiBold',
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
  glyph: 40,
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
  xlarge: 16,
  pill: 22,
};

export const borderWidth = { thin: 1, thick: 2 };

export const shadow = {
  floating: '0 4px 14px rgba(0,0,0,0.5)',
  popover: '0 8px 24px rgba(0,0,0,0.5)',
};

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

export const common = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  pressed: { opacity: PRESSED_OPACITY },
  text: {
    color: colors.text,
    fontFamily: font.body,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    maxWidth: layout.textMaxWidth,
  },
  fullWidth: { maxWidth: '100%' }, // instead of the reading column
});
