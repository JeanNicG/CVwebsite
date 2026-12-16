import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme, useThemedStyles } from '../ThemeProvider';
import { borderWidth, focusRing, layout, palettes, type Palette, type ThemeName } from '../theme';
import { pressStyle, type PressState } from '../styleHelpers';
import { useLabels } from '../LabelsContext';

const SWATCH_SIZE = 28;
const SWATCH_DOT_SIZE = 12;
const HIT_SLOP = (layout.minTouchTarget - SWATCH_SIZE) / 2;

const themeNames = Object.keys(palettes) as ThemeName[];

export const ThemePicker = () => {
  const styles = useThemedStyles(createStyles);
  const { themeName, setThemeName } = useTheme();
  const labels = useLabels().themes;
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
          style={(state: PressState) =>
            pressStyle(state, styles.focused, styles.swatch, { backgroundColor: palettes[name].background }, name === themeName && styles.swatchSelected)
          }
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
