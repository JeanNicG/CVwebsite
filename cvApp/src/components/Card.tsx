import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, font, fontSize, layout, lineHeight, radius, space, type Palette } from '../theme';

const DATE_MAX_FONT_SCALE = 1.3;
const DATE_LETTER_SPACING = 0.8;
const PADDING = space.xxxl;

type Props = { wide: boolean; date: string; children: ReactNode };

// Narrow: date above content. Wide: date in a left column, content on the right.
export const Card = ({ wide, date, children }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.card, wide && styles.cardWide]}>
      <Text style={[styles.date, wide && styles.dateWide]} maxFontSizeMultiplier={DATE_MAX_FONT_SCALE}>
        {date}
      </Text>
      <View style={styles.body}>{children}</View>
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    card: {
      padding: PADDING,
      gap: space.sm,
      marginTop: space.xl,
      borderRadius: radius.large,
      borderWidth: borderWidth.thin,
      borderColor: colors.rule,
      backgroundColor: colors.surface,
    },
    cardWide: { flexDirection: 'row', gap: space.xl },
    date: {
      color: colors.muted,
      fontFamily: font.bodyBold,
      fontSize: fontSize.caption,
      lineHeight: lineHeight.caption,
      letterSpacing: DATE_LETTER_SPACING,
      textTransform: 'uppercase',
      fontVariant: ['tabular-nums'],
    },
    dateWide: { width: layout.dateColumnWidth },
    body: { flex: 1, gap: space.md },
  });
