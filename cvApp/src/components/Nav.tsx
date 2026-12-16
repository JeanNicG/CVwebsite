import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { focusRing, font, fontSize, layout, space, type Palette } from '../theme';
import { type PressState } from '../styleHelpers';

const DASH_HEIGHT = 2;
const DASH_WIDTH = { idle: 14, hovered: 20, active: 28 };
const ITEM_MIN_HEIGHT = layout.minTouchTarget;

type Props = { titles: string[]; activeIndex: number; onSelect: (index: number) => void };

export const Nav = ({ titles, activeIndex, onSelect }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.nav}>
      {titles.map((title, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable key={title} style={styles.pressable} onPress={() => onSelect(index)} accessibilityRole="link">
            {({ hovered, focused }: PressState) => (
              <View style={[styles.item, focused && styles.focused]}>
                <View style={[styles.dash, isActive && styles.dashActive, hovered && !isActive && styles.dashHovered]} />
                <Text style={[styles.label, (isActive || hovered) && styles.labelHighlighted]}>{title}</Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    nav: {},
    pressable: { cursor: 'pointer' },
    focused: focusRing(colors),
    item: { flexDirection: 'row', alignItems: 'center', gap: space.xl, minHeight: ITEM_MIN_HEIGHT },
    label: { color: colors.muted, fontFamily: font.body, fontSize: fontSize.label },
    labelHighlighted: { color: colors.title, fontFamily: font.bodyBold },
    dash: { width: DASH_WIDTH.idle, height: DASH_HEIGHT, borderRadius: DASH_HEIGHT / 2, backgroundColor: colors.navDash },
    dashHovered: { width: DASH_WIDTH.hovered, backgroundColor: colors.muted },
    dashActive: { width: DASH_WIDTH.active, backgroundColor: colors.accent },
  });
