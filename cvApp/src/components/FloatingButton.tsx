import { Pressable, StyleSheet, Text } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTheme, useThemedStyles } from '../ThemeProvider';
import { borderWidth, common, focusRing, font, fontSize, layout, radius, shadow, space, type Palette } from '../theme';
import { pressStyle, type PressState } from '../styleHelpers';

export const FLOATING_BUTTON_MARGIN = space.xxxl;
export const FLOATING_BUTTON_HEIGHT = layout.minTouchTarget;
const PADDING_HORIZONTAL = 18;
const ICON_SIZE = 16;

type Props = {
  side: 'left' | 'right';
  icon: 'bars' | 'times' | 'arrow-up';
  label?: string;
  accessibilityLabel: string;
  onPress: () => void;
};

export const FloatingButton = ({ side, icon, label, accessibilityLabel, onPress }: Props) => {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  return (
    <Pressable
      style={(state: PressState) => pressStyle(state, styles.focused, styles.button, { [side]: FLOATING_BUTTON_MARGIN }, !label && styles.iconOnly)}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <FontAwesome name={icon} size={ICON_SIZE} color={colors.link} />
      {label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    button: {
      position: 'absolute',
      bottom: FLOATING_BUTTON_MARGIN,
      minHeight: FLOATING_BUTTON_HEIGHT,
      paddingLeft: PADDING_HORIZONTAL - 2, // optical: the icon's own side space makes this edge look wider
      paddingRight: PADDING_HORIZONTAL,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: space.lg,
      borderRadius: radius.pill,
      borderWidth: borderWidth.thin,
      borderColor: colors.rule,
      backgroundColor: colors.background,
      boxShadow: shadow.floating(colors),
      cursor: 'pointer',
    },
    iconOnly: { paddingHorizontal: PADDING_HORIZONTAL }, // nothing to offset against, so keep it centered
    focused: focusRing(colors),
    label: { color: colors.link, fontFamily: font.body, fontSize: fontSize.small },
  });
