import { Pressable, StyleSheet, Text } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, common, font, fontSize, layout, radius, shadow, space, type Palette } from '../theme';

export const FLOATING_BUTTON_MARGIN = space.xxxl;
export const FLOATING_BUTTON_HEIGHT = layout.minTouchTarget;
const PADDING_HORIZONTAL = 18;

type Props = { side: 'left' | 'right'; label: string; accessibilityLabel: string; onPress: () => void };

export const FloatingButton = ({ side, label, accessibilityLabel, onPress }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable
      style={({ pressed }) => [styles.button, { [side]: FLOATING_BUTTON_MARGIN }, pressed && common.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    button: {
      position: 'absolute',
      bottom: FLOATING_BUTTON_MARGIN,
      minHeight: FLOATING_BUTTON_HEIGHT,
      paddingHorizontal: PADDING_HORIZONTAL,
      justifyContent: 'center',
      borderRadius: radius.pill,
      borderWidth: borderWidth.thin,
      borderColor: colors.accent,
      backgroundColor: colors.background,
      boxShadow: shadow.floating,
      cursor: 'pointer',
    },
    label: { color: colors.link, fontFamily: font.body, fontSize: fontSize.small },
  });
