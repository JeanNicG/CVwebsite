import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Lang } from '../data/types';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, common, focusRing, font, fontSize, layout, radius, space, type Palette, type ThemeName, pressTransition } from '../theme';
import { ThemePicker } from './ThemePicker';

type Props = { lang: Lang; onToggleLang: () => void; themeLabels: Record<ThemeName, string> };

export const Settings = ({ lang, onToggleLang, themeLabels }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.settings}>
      <Pressable
        onPress={onToggleLang}
        accessibilityRole="button"
        accessibilityLabel={lang === 'fr' ? 'English' : 'Français'}
        style={({ pressed, focused }: any) => [styles.langButton, pressTransition, pressed && common.pressed, focused && styles.focused]}
      >
        <Text style={styles.langLabel}>{lang === 'fr' ? 'EN' : 'FR'}</Text>
      </Pressable>
      <ThemePicker labels={themeLabels} />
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
    langLabel: { color: colors.title, fontFamily: font.bodyBold, fontSize: fontSize.small },
  });
