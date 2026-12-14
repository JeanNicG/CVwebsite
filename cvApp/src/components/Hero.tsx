import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { email, linkedin, name } from '../data/profile';
import type { ReactNode } from 'react';
import { SignalTrace } from './SignalTrace';
import { useTheme, useThemedStyles } from '../ThemeProvider';
import { borderWidth, common, focusRing, font, fontSize, layout, lineHeight, radius, space, textWrap, type Palette, pressTransition } from '../theme';

const ICON_SIZE = 18;
const NAME_LETTER_SPACING = -1;
const HERO_PADDING_TOP = 64;
const HERO_PADDING_BOTTOM = space.jumbo;

const contactLinks = [
  { icon: 'envelope', label: email, url: `mailto:${email}` },
  { icon: 'linkedin-square', label: 'LinkedIn', url: linkedin },
] as const;

type Props = { tagline: string; sidebar: boolean; children?: ReactNode };

export const Hero = ({ tagline, sidebar, children }: Props) => {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  return (
    <View style={[styles.hero, sidebar && styles.heroInSidebar]}>
      <Text style={[styles.name, sidebar && styles.nameInSidebar]}>{name}</Text>
      <SignalTrace />
      <Text style={styles.tagline}>{tagline}</Text>
      <View style={[styles.links, !sidebar && styles.linksRow]}>
        {contactLinks.map(({ icon, label, url }) => (
          <Pressable
            key={icon}
            style={({ pressed, hovered, focused }: any) => [
              styles.linkButton,
              pressTransition,
              hovered && styles.linkButtonHovered,
              pressed && common.pressed,
              focused && styles.focused,
            ]}
            onPress={() => Linking.openURL(url)}
            accessibilityRole="link"
          >
            <FontAwesome name={icon} size={ICON_SIZE} color={colors.title} />
            <Text style={styles.buttonLabel}>{label}</Text>
          </Pressable>
        ))}
      </View>
      {children}
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    hero: { paddingTop: HERO_PADDING_TOP, paddingBottom: HERO_PADDING_BOTTOM, gap: space.xl, alignItems: 'flex-start' },
    heroInSidebar: { paddingTop: 0, paddingBottom: 0 },
    name: {
      color: colors.title,
      fontFamily: font.display,
      fontSize: fontSize.title,
      lineHeight: lineHeight.title,
      letterSpacing: NAME_LETTER_SPACING,
    },
    nameInSidebar: { fontSize: fontSize.titleCompact, lineHeight: lineHeight.titleCompact },
    tagline: {
      color: colors.muted,
      fontFamily: font.bodyItalic,
      fontSize: fontSize.subheading,
      lineHeight: lineHeight.lead,
      marginBottom: space.xl,
      ...textWrap('balance'),
    },
    links: { alignSelf: 'flex-start', gap: space.md }, // buttons stretch to the widest one
    linksRow: { flexDirection: 'row', flexWrap: 'wrap' },
    linkButton: {
      minHeight: layout.minTouchTarget,
      paddingVertical: space.lg,
      paddingLeft: space.xxl - 2, // icon side: text-side padding minus 2
      paddingRight: space.xxl,
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.lg,
      borderRadius: radius.small,
      borderWidth: borderWidth.thin,
      borderColor: colors.rule,
      cursor: 'pointer',
    },
    linkButtonHovered: { backgroundColor: colors.hover, borderColor: colors.accent },
    focused: focusRing(colors),
    buttonLabel: { color: colors.title, fontFamily: font.bodyBold, fontSize: fontSize.small },
  });
