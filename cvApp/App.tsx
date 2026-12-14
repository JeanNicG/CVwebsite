import { useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_400Regular_Italic,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { email, linkedin, name, sections, tagline, type EntryData, type SectionData } from './cvData';

const colors = {
  background: '#1b1b1b',
  text: '#e0e0e0',
  title: '#fafafa',
  accent: '#338bd5',
  link: '#90caf9',
  muted: '#a0a0a0',
  rule: '#2c2c2c',
  logoTile: '#f5f5f5',
  surface: '#222222',
};

const font = {
  display: 'Inter_700Bold',
  displayBold: 'Inter_600SemiBold',
  body: 'Inter_400Regular',
  bodyItalic: 'Inter_400Regular_Italic',
  bodyBold: 'Inter_600SemiBold',
};

const WIDE = 640;
const SIDEBAR = 900; // at/above this width the nav becomes a fixed left sidebar
const TEXT_MAX = 620;

function Player({ source }: { source: number }) {
  const player = useVideoPlayer(source);
  return <VideoView player={player} style={styles.fill} nativeControls />;
}

// The player (and its download) is only created after a tap, so the page loads no video up front.
function Video({ source }: { source: number }) {
  const [started, setStarted] = useState(false);
  if (started) return <Player source={source} />;
  return (
    <Pressable style={[styles.fill, styles.videoPoster]} onPress={() => setStarted(true)} accessibilityRole="button" accessibilityLabel="Lire la vidéo">
      <Text style={styles.posterPlay}>▶</Text>
    </Pressable>
  );
}

// Glue each side of a "A - B" range with no-break spaces so it only wraps at the dash.
const keepRangeParts = (date: string) =>
  date.split(' - ').map((part) => part.replace(/ /g, '\u00a0')).join(' - ');

function Bullet({ children }: { children: string }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={[styles.text, styles.bulletDash]}>–</Text>
      <Text style={[styles.text, styles.bulletText]}>{children}</Text>
    </View>
  );
}

function Card({ wide, children }: { wide: boolean; children: React.ReactNode }) {
  return <View style={[styles.entry, wide && styles.entryWide]}>{children}</View>;
}

function Entry({ entry, wide }: { entry: EntryData; wide: boolean }) {
  return (
    <Card wide={wide}>
      <Text style={[styles.date, wide && styles.dateWide]} maxFontSizeMultiplier={1.3}>
        {keepRangeParts(entry.date)}
      </Text>
      <View style={styles.entryBody}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>{entry.title}</Text>
            {entry.subtitle && <Text style={styles.subtitle}>{entry.subtitle}</Text>}
          </View>
          {entry.logo && (
            <View style={styles.logoBox}>
              <Image source={entry.logo} style={styles.fill} resizeMode="contain" />
            </View>
          )}
        </View>
        {(entry.picture || entry.video) && (
          <View style={styles.mediaBox}>
            {entry.picture && <Image source={entry.picture} style={styles.fill} resizeMode="contain" />}
            {entry.video && <Video source={entry.video} />}
          </View>
        )}
        {entry.certificate && Platform.OS === 'web' && (
          <Pressable
            onPress={() => Linking.openURL(Image.resolveAssetSource(entry.certificate!)?.uri ?? '')}
            accessibilityRole="link"
            style={({ pressed }) => [styles.certLink, pressed && styles.pressed]}
          >
            <Text style={styles.certLabel}>Voir le certificat ↗</Text>
          </Pressable>
        )}
        {entry.description && <Text style={styles.text}>{entry.description}</Text>}
        {entry.bullets?.map((bullet) => (
          <Bullet key={bullet}>{bullet}</Bullet>
        ))}
      </View>
    </Card>
  );
}

// Fades in when first laid out, staggered by index. shortcut: not scroll-triggered, upgrade with IntersectionObserver if wanted.
function FadeIn({ index, onLayout, children }: { index: number; onLayout: (y: number) => void; children: React.ReactNode }) {
  const anim = useRef(new Animated.Value(0)).current;
  const started = useRef(false);
  const start = () => {
    if (started.current) return;
    started.current = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) return anim.setValue(1);
      Animated.timing(anim, { toValue: 1, duration: 400, delay: index * 120, useNativeDriver: Platform.OS !== 'web' }).start();
    });
  };
  return (
    <Animated.View
      onLayout={(e) => {
        onLayout(e.nativeEvent.layout.y);
        start();
      }}
      style={{ opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }}
    >
      {children}
    </Animated.View>
  );
}

function Section({ section, wide }: { section: SectionData; wide: boolean }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle} accessibilityRole="header">{section.title}</Text>
      </View>
      <View style={styles.sectionBar} />
      {section.intro && <Text style={styles.intro}>{section.intro}</Text>}
      {section.entries?.map((entry) => (
        <Entry key={`${entry.title}-${entry.subtitle}`} entry={entry} wide={wide} />
      ))}
      {section.text?.map(([label, value]) => (
        <Card key={label} wide={wide}>
          <Text style={[styles.date, wide && styles.dateWide]}>{label}</Text>
          <Text style={[styles.text, styles.entryBody, styles.plain]}>{value}</Text>
        </Card>
      ))}
      {section.plain && <Text style={[styles.text, styles.plain]}>{section.plain}</Text>}
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_400Regular_Italic,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const { width, height } = useWindowDimensions();
  const wide = width >= WIDE;
  const sidebar = width >= SIDEBAR;
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionY = useRef<Record<string, number>>({}).current;
  if (!loaded) return null;

  const hero = (
    <View style={[styles.hero, sidebar && styles.heroSide]}>
      <Text style={[styles.name, sidebar && styles.nameSide]}>{name}</Text>
      <Text style={styles.tagline}>{tagline}</Text>
      <View style={[styles.links, !sidebar && styles.linksRow]}>
        {[
          { icon: 'envelope', label: email, url: `mailto:${email}` },
          { icon: 'linkedin-square', label: 'LinkedIn', url: linkedin },
        ].map(({ icon, label, url }) => (
          <Pressable
            key={icon}
            style={({ pressed, hovered }: any) => [styles.linkButton, hovered && styles.linkHover, pressed && styles.pressed]}
            onPress={() => Linking.openURL(url)}
            accessibilityRole="link"
          >
            <FontAwesome name={icon as 'envelope' | 'linkedin-square'} size={18} color={colors.title} />
            <Text style={styles.linkLabel}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
  const nav = (
    <View style={styles.nav}>
      {sections.map((section, i) => (
        <Pressable
          key={section.title}
          style={styles.navItem}
          onPress={() => {
            setMenuOpen(false);
            scrollRef.current?.scrollTo({ y: (sectionY[section.title] ?? 0) - 16, animated: true });
          }}
          accessibilityRole="link"
        >
          {({ hovered }: { hovered?: boolean } & { pressed: boolean }) => (
            <>
              <View style={[styles.dash, i === active && styles.dashActive, hovered && i !== active && styles.dashHover]} />
              <Text style={[styles.navLabel, (i === active || hovered) && styles.navLabelActive]}>{section.title}</Text>
            </>
          )}
        </Pressable>
      ))}
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.screen, sidebar && styles.screenRow]}>
        <StatusBar style="light" />
        {sidebar && (
          <View style={styles.sidebar}>
            {hero}
            {nav}
          </View>
        )}
        <ScrollView
          ref={scrollRef}
          style={styles.fill}
          // bottom padding lets the last (short) section scroll up to the top, otherwise its link can't reach it
          contentContainerStyle={[styles.content, { paddingBottom: height - 200 }]}
          scrollEventThrottle={100}
          onScroll={(e) => {
            const y = e.nativeEvent.contentOffset.y;
            setShowTop(y > 600);
            setActive(sections.reduce((a, sec, i) => ((sectionY[sec.title] ?? Infinity) <= y + 120 ? i : a), 0));
          }}
        >
          {!sidebar && hero}
          {sections.map((section, i) => (
            <FadeIn key={section.title} index={i} onLayout={(y) => (sectionY[section.title] = y)}>
              <Section section={section} wide={wide} />
            </FadeIn>
          ))}
        </ScrollView>
        {!sidebar && (
          <>
            {menuOpen && <View style={styles.menu}>{nav}</View>}
            <Pressable
              style={({ pressed }) => [styles.menuButton, pressed && styles.pressed]}
              onPress={() => setMenuOpen((o) => !o)}
              accessibilityRole="button"
              accessibilityLabel="Menu des sections"
            >
              <Text style={styles.topLabel}>{menuOpen ? '✕' : '☰'}</Text>
            </Pressable>
          </>
        )}
        {showTop && (
          <Pressable
            style={({ pressed }) => [styles.topButton, pressed && styles.pressed]}
            onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
            accessibilityRole="button"
            accessibilityLabel="Retour en haut"
          >
            <Text style={styles.topLabel}>{wide ? '↑ haut' : '↑'}</Text>
          </Pressable>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingBottom: 72, maxWidth: 1040, width: '100%', alignSelf: 'center' },

  hero: { paddingTop: 64, paddingBottom: 32, gap: 8, alignItems: 'flex-start' },
  name: { color: colors.title, fontFamily: font.display, fontSize: 48, lineHeight: 54, letterSpacing: -1.5 },
  tagline: { color: colors.muted, fontFamily: font.bodyItalic, fontSize: 18, lineHeight: 26, marginBottom: 12 },
  links: { alignSelf: 'flex-start', gap: 8 }, // buttons stretch to the widest one
  linksRow: { flexDirection: 'row', flexWrap: 'wrap' },
  linkButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    cursor: 'pointer',
  },
  linkHover: { backgroundColor: colors.accent },
  linkLabel: { color: colors.title, fontFamily: font.bodyBold, fontSize: 13 },
  pressed: { opacity: 0.6 },

  screenRow: { flexDirection: 'row' },
  sidebar: { width: 300, padding: 32, paddingTop: 56, gap: 48, borderRightWidth: 1, borderRightColor: colors.rule },
  heroSide: { paddingTop: 0, paddingBottom: 0 },
  nameSide: { fontSize: 36, lineHeight: 42 },
  nav: { gap: 4 },
  navItem: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 36, cursor: 'pointer' },
  navLabel: { color: colors.muted, fontFamily: font.body, fontSize: 14 },
  navLabelActive: { color: colors.title, fontFamily: font.bodyBold },
  dash: { width: 14, height: 2, borderRadius: 1, backgroundColor: '#444' },
  dashHover: { width: 20, backgroundColor: colors.muted },
  dashActive: { width: 28, backgroundColor: colors.accent },
  menu: {
    position: 'absolute', left: 20, bottom: 76, padding: 16, borderRadius: 14, borderWidth: 1,
    borderColor: colors.rule, backgroundColor: colors.surface, boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
  },
  menuButton: {
    position: 'absolute', left: 20, bottom: 20, minHeight: 44, paddingHorizontal: 18, justifyContent: 'center',
    borderRadius: 22, borderWidth: 1, borderColor: colors.accent, backgroundColor: colors.background,
    boxShadow: '0 4px 14px rgba(0,0,0,0.5)', cursor: 'pointer',
  },

  plain: { maxWidth: '100%' }, // full width instead of the 620px reading column
  certLink: { alignSelf: 'flex-start', cursor: 'pointer' },
  certLabel: { color: colors.link, fontFamily: font.body, fontSize: 14 },

  section: { marginTop: 56 },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', gap: 14 },
  sectionTitle: { color: colors.title, fontFamily: font.display, fontSize: 29, lineHeight: 36, letterSpacing: -0.5 },
  sectionBar: { width: 40, height: 3, borderRadius: 2, backgroundColor: colors.accent, marginTop: 8, marginBottom: 12 },
  intro: { color: colors.title, fontFamily: font.bodyItalic, fontSize: 17, lineHeight: 26, marginBottom: 8, maxWidth: TEXT_MAX },

  // Narrow: date above content. Wide: date in a left column, content on the right.
  entry: {
    padding: 20,
    gap: 6,
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.surface,
  },
  entryWide: { flexDirection: 'row', gap: 12 },
  entryBody: { flex: 1, gap: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
  headerText: { flex: 1, gap: 2 },

  date: {
    color: colors.muted,
    fontFamily: font.bodyBold,
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontVariant: ['tabular-nums'],
  },
  dateWide: { width: 150 },
  title: { color: colors.title, fontFamily: font.displayBold, fontSize: 18, lineHeight: 25 },
  subtitle: { color: colors.text, fontFamily: font.bodyItalic, fontSize: 16, lineHeight: 22 },
  text: { color: colors.text, fontFamily: font.body, fontSize: 16, lineHeight: 25, maxWidth: TEXT_MAX },
  bulletRow: { flexDirection: 'row', gap: 10 },
  bulletText: { flex: 1 },
  bulletDash: { color: colors.accent, marginTop: 2, maxWidth: undefined },

  logoBox: {
    width: 150, height: 60, padding: 6, borderRadius: 12, overflow: 'hidden',
    backgroundColor: colors.logoTile, borderWidth: 2, borderColor: colors.accent,
  },
  mediaBox: {
    width: '100%', maxWidth: 480, aspectRatio: 16 / 9, borderRadius: 16, overflow: 'hidden',
    backgroundColor: '#000', borderWidth: 2, borderColor: colors.accent,
  },
  fill: { width: '100%', height: '100%' },
  videoPoster: { alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  posterPlay: { color: colors.link, fontSize: 40 },

  topButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    minHeight: 44,
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.accent,
    backgroundColor: colors.background,
    boxShadow: '0 4px 14px rgba(0,0,0,0.5)',
    cursor: 'pointer',
  },
  topLabel: { color: colors.link, fontFamily: font.body, fontSize: 13 },
});
