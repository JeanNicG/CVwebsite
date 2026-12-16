import type { PressableStateCallbackType, StyleProp, ViewStyle } from 'react-native';
import { common, font, fontSize, layout, lineHeight, type Palette } from './theme';

const PRESS_TRANSITION_MS = 120;

const pressTransition = { transitionProperty: ['transform', 'opacity'], transitionDuration: PRESS_TRANSITION_MS } as const;

// react-native-web adds `hovered` and `focused` to the Pressable state; React Native's types don't know them.
export type PressState = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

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
