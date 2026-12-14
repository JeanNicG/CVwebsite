import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { email, linkedin, name } from '../data/profile';
import type { Lang } from '../data/types';
import { borderWidth, colors, common, font, fontSize, lineHeight, radius, space } from '../theme';

const ICON_SIZE = 18;
const NAME_LETTER_SPACING = -1.5;
const HERO_PADDING_TOP = 64;
const HERO_PADDING_BOTTOM = space.jumbo;

const contactLinks = [
  { icon: 'envelope', label: email, url: `mailto:${email}` },
  { icon: 'linkedin-square', label: 'LinkedIn', url: linkedin },
] as const;

type Props = { tagline: string; lang: Lang; onToggleLang: () => void; sidebar: boolean };

export const Hero = ({ tagline, lang, onToggleLang, sidebar }: Props) => (
  <View style={[styles.hero, sidebar && styles.heroInSidebar]}>
    <Text style={[styles.name, sidebar && styles.nameInSidebar]}>{name}</Text>
    <Text style={styles.tagline}>{tagline}</Text>
    <View style={[styles.links, !sidebar && styles.linksRow]}>
      {contactLinks.map(({ icon, label, url }) => (
        <Pressable
          key={icon}
          style={({ pressed, hovered }: any) => [styles.linkButton, hovered && styles.linkButtonHovered, pressed && common.pressed]}
          onPress={() => Linking.openURL(url)}
          accessibilityRole="link"
        >
          <FontAwesome name={icon} size={ICON_SIZE} color={colors.title} />
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      ))}
    </View>
    <Pressable
      onPress={onToggleLang}
      accessibilityRole="button"
      accessibilityLabel={lang === 'fr' ? 'English' : 'Français'}
      style={({ pressed }) => [styles.langButton, pressed && common.pressed]}
    >
      <Text style={styles.buttonLabel}>{lang === 'fr' ? 'EN' : 'FR'}</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  hero: { paddingTop: HERO_PADDING_TOP, paddingBottom: HERO_PADDING_BOTTOM, gap: space.md, alignItems: 'flex-start' },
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
  },
  links: { alignSelf: 'flex-start', gap: space.md }, // buttons stretch to the widest one
  linksRow: { flexDirection: 'row', flexWrap: 'wrap' },
  linkButton: {
    paddingVertical: space.lg,
    paddingHorizontal: space.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    borderRadius: radius.small,
    borderWidth: borderWidth.thin,
    borderColor: colors.accent,
    cursor: 'pointer',
  },
  linkButtonHovered: { backgroundColor: colors.accent },
  buttonLabel: { color: colors.title, fontFamily: font.bodyBold, fontSize: fontSize.small },
  langButton: {
    alignSelf: 'flex-start',
    paddingVertical: space.sm,
    paddingHorizontal: space.xl,
    borderRadius: radius.small,
    borderWidth: borderWidth.thin,
    borderColor: colors.rule,
    cursor: 'pointer',
  },
});
