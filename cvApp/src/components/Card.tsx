import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, font, fontSize, layout, lineHeight, radius, space, type Palette } from '../theme';

const LABEL_MAX_FONT_SCALE = 1.3;
const PADDING = space.xxxl;

// label: a left column on wide screens; leave it out for a full-width card.
// details: below the label and children, across the full card width.
type Props = { wide: boolean; label?: string; children: ReactNode; details?: ReactNode };

export const Card = ({ wide, label, children, details }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.card}>
      <View style={[styles.top, wide && styles.topWide]}>
        {label && (
          <Text style={[styles.label, wide && styles.labelWide]} maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}>
            {label}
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
    label: {
      color: colors.muted,
      fontFamily: font.displaySemiBold,
      fontSize: fontSize.small,
      lineHeight: lineHeight.caption,
      fontVariant: ['tabular-nums'],
    },
    labelWide: { width: layout.labelColumnWidth },
    body: { flex: 1, gap: space.md },
    details: { gap: space.jumbo },
  });
