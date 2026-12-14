import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme, useThemedStyles } from '../ThemeProvider';
import { borderWidth, common, focusRing, layout, palettes, space, type Palette, type ThemeName, pressTransition } from '../theme';

const SWATCH_SIZE = 28;
const SWATCH_DOT_SIZE = 12;
const HIT_SLOP = (layout.minTouchTarget - SWATCH_SIZE) / 2;

const themeNames = Object.keys(palettes) as ThemeName[];

// One round swatch per theme, showing that theme's background and accent.
export const ThemePicker = ({ labels }: { labels: Record<ThemeName, string> }) => {
  const styles = useThemedStyles(createStyles);
  const { themeName, setThemeName } = useTheme();
  return (
    <View style={styles.row}>
      {themeNames.map((name) => (
        <Pressable
          key={name}
          onPress={() => setThemeName(name)}
          accessibilityRole="button"
          hitSlop={HIT_SLOP}
          accessibilityLabel={labels[name]}
          accessibilityState={{ selected: name === themeName }}
          style={({ pressed, focused }: any) => [
            styles.swatch,
            pressTransition,
            { backgroundColor: palettes[name].background },
            name === themeName && styles.swatchSelected,
            pressed && common.pressed,
            focused && styles.focused,
          ]}
        >
          <View style={[styles.dot, { backgroundColor: palettes[name].accent }]} />
        </Pressable>
      ))}
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: HIT_SLOP * 2 }, // hit areas touch, never overlap
    swatch: {
      width: SWATCH_SIZE,
      height: SWATCH_SIZE,
      borderRadius: SWATCH_SIZE / 2,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: borderWidth.thick,
      borderColor: colors.muted,
      cursor: 'pointer',
    },
    focused: focusRing(colors),
    swatchSelected: { borderColor: colors.accent },
    dot: { width: SWATCH_DOT_SIZE, height: SWATCH_DOT_SIZE, borderRadius: SWATCH_DOT_SIZE / 2 },
  });
