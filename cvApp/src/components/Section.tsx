import { StyleSheet, Text, View } from 'react-native';
import type { SectionData } from '../data/types';
import { useThemedStyles } from '../ThemeProvider';
import { bodyText, common, font, fontSize, layout, lineHeight, space, textWrap, type Palette } from '../theme';
import { Card } from './Card';
import { Entry } from './Entry';

const SECTION_SPACING = 56;
const TITLE_BAR_WIDTH = 40;
const TITLE_BAR_HEIGHT = 3;
const TITLE_BAR_RADIUS = 2;
const TITLE_LETTER_SPACING = -0.5;

type Props = { section: SectionData; wide: boolean; certificateLabel: string; playVideoLabel: string };

export const Section = ({ section, wide, certificateLabel, playVideoLabel }: Props) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.section}>
      <Text style={styles.title} accessibilityRole="header">{section.title}</Text>
      <View style={styles.titleBar} />
      {section.intro && <Text style={styles.intro}>{section.intro}</Text>}
      {section.entries?.map((entry) => (
        <Entry key={`${entry.title}-${entry.subtitle}`} entry={entry} wide={wide} certificateLabel={certificateLabel} playVideoLabel={playVideoLabel} />
      ))}
      {section.text?.map(([label, value]) => (
        <Card key={label} wide={wide} date={label}>
          <Text style={[styles.text, common.fullWidth]}>{value}</Text>
        </Card>
      ))}
      {section.plain && <Text style={[styles.text, common.fullWidth]}>{section.plain}</Text>}
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    text: bodyText(colors),
    section: { marginTop: SECTION_SPACING },
    title: {
      color: colors.title,
      fontFamily: font.display,
      fontSize: fontSize.heading,
      lineHeight: lineHeight.heading,
      letterSpacing: TITLE_LETTER_SPACING,
      ...textWrap('balance'),
    },
    titleBar: {
      width: TITLE_BAR_WIDTH,
      height: TITLE_BAR_HEIGHT,
      borderRadius: TITLE_BAR_RADIUS,
      backgroundColor: colors.accent,
      marginTop: space.md,
      marginBottom: space.xl,
    },
    intro: {
      color: colors.title,
      fontFamily: font.bodyItalic,
      fontSize: fontSize.lead,
      lineHeight: lineHeight.lead,
      marginBottom: space.md,
      maxWidth: layout.textMaxWidth,
    },
  });
