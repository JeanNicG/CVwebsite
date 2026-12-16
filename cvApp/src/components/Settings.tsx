import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Lang } from '../data/types';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, focusRing, font, fontSize, layout, radius, space, type Palette } from '../theme';
import { pressStyle, type PressState } from '../styleHelpers';
import { ThemePicker } from './ThemePicker';

type Props = { lang: Lang; onToggleLang: () => void };

export const Settings = ({ lang, onToggleLang }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.settings}>
      <Pressable
        onPress={onToggleLang}
        accessibilityRole="button"
        accessibilityLabel={lang === 'fr' ? 'English' : 'Français'}
        style={(state: PressState) => pressStyle(state, styles.focused, styles.langButton)}
      >
        <Text style={styles.langLabel}>{lang === 'fr' ? 'EN' : 'FR'}</Text>
      </Pressable>
      <ThemePicker />
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    settings: { flexDirection: 'row', alignItems: 'center', gap: space.xxl },
    focused: focusRing(colors),
    langButton: {
      minWidth: layout.minTouchTarget,
      minHeight: layout.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: space.sm,
      paddingHorizontal: space.xl,
      borderRadius: radius.small,
      borderWidth: borderWidth.thin,
      borderColor: colors.rule,
      cursor: 'pointer',
    },
    langLabel: { color: colors.title, fontFamily: font.bodySemiBold, fontSize: fontSize.small },
  });
