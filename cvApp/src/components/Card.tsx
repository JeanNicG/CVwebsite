import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, font, fontSize, layout, lineHeight, radius, space, type Palette } from '../theme';

const DATE_MAX_FONT_SCALE = 1.3;
const PADDING = space.xxxl;

// details: shown below the date and children, across the full card width.
// date: shown in a left column on wide screens; leave it out for a full-width card.
type Props = { wide: boolean; date?: string; children: ReactNode; details?: ReactNode };

export const Card = ({ wide, date, children, details }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.card}>
      <View style={[styles.top, wide && styles.topWide]}>
        {date && (
          <Text style={[styles.date, wide && styles.dateWide]} maxFontSizeMultiplier={DATE_MAX_FONT_SCALE}>
            {date}
          </Text>
        )}
        <View style={styles.body}>{children}</View>
      </View>
      {details && <View style={styles.details}>{details}</View>}
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    card: {
      padding: PADDING,
      gap: space.xxxl,
      marginTop: space.xl,
      borderRadius: radius.large,
      borderWidth: borderWidth.thin,
      borderColor: colors.rule,
      backgroundColor: colors.surface,
    },
    top: { gap: space.sm },
    topWide: { flexDirection: 'row', gap: space.xl },
    date: {
      color: colors.muted,
      fontFamily: font.displayBold,
      fontSize: fontSize.small,
      lineHeight: lineHeight.caption,
      fontVariant: ['tabular-nums'],
    },
    dateWide: { width: layout.dateColumnWidth },
    body: { flex: 1, gap: space.md },
    details: { gap: space.jumbo }, // gap between groups: ~4x the gap inside one
  });
