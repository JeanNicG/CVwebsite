import { useEffect, useRef, useState } from 'react';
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
import { StatusBar } from 'expo-status-bar';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_400Regular_Italic,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { email, name, sections, tagline, type EntryData, type SectionData } from './cvData';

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
  mono: 'Inter_400Regular',
};

const WIDE = 640;
const TEXT_MAX = 620;

function Video({ source }: { source: number }) {
  const player = useVideoPlayer(source);
  return <VideoView player={player} style={styles.fill} nativeControls />;
}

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
        {entry.date}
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
        {entry.description && <Text style={styles.text}>{entry.description}</Text>}
        {entry.bullets?.map((bullet) => (
          <Bullet key={bullet}>{bullet}</Bullet>
        ))}
      </View>
    </Card>
  );
}

// Fades in on mount, staggered by index. shortcut: not scroll-triggered, upgrade with IntersectionObserver if wanted.
function FadeIn({ index, onLayout, children }: { index: number; onLayout: (y: number) => void; children: React.ReactNode }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) return anim.setValue(1);
      Animated.timing(anim, { toValue: 1, duration: 400, delay: index * 120, useNativeDriver: Platform.OS !== 'web' }).start();
    });
  }, [anim, index]);
  return (
    <Animated.View
      onLayout={(e) => onLayout(e.nativeEvent.layout.y)}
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
          <Text style={[styles.text, styles.entryBody]}>{value}</Text>
        </Card>
      ))}
      {section.plain && <Text style={styles.text}>{section.plain}</Text>}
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
  const wide = useWindowDimensions().width >= WIDE;
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [showTop, setShowTop] = useState(false);
  const sectionY = useRef<Record<string, number>>({}).current;
  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="light" />
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.content}
          scrollEventThrottle={100}
          onScroll={(e) => setShowTop(e.nativeEvent.contentOffset.y > 600)}
          stickyHeaderIndices={[1]}
        >
          <View style={styles.hero}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.tagline}>{tagline}</Text>
            <Pressable
              style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
              onPress={() => Linking.openURL(`mailto:${email}`)}
              accessibilityRole="link"
            >
              <Text style={styles.linkLabel}>{email}</Text>
            </Pressable>
          </View>
          <View style={styles.nav}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navRow}>
              {sections.map((section) => (
                <Pressable
                  key={section.title}
                  style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
                  onPress={() => scrollRef.current?.scrollTo({ y: (sectionY[section.title] ?? 0) - 56, animated: true })}
                  accessibilityRole="link"
                >
                  <Text style={styles.chipLabel}>{section.title}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
          {sections.map((section, i) => (
            <FadeIn key={section.title} index={i} onLayout={(y) => (sectionY[section.title] = y)}>
              <Section section={section} wide={wide} />
            </FadeIn>
          ))}
        </ScrollView>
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
  content: { padding: 24, paddingBottom: 72, maxWidth: 880, width: '100%', alignSelf: 'center' },

  hero: { paddingTop: 64, paddingBottom: 32, gap: 8, alignItems: 'flex-start' },
  name: { color: colors.title, fontFamily: font.display, fontSize: 48, lineHeight: 54, letterSpacing: -1.5 },
  tagline: { color: colors.muted, fontFamily: font.bodyItalic, fontSize: 18, lineHeight: 26, marginBottom: 12 },
  linkButton: {
    minHeight: 36,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: colors.accent,
    cursor: 'pointer',
  },
  linkLabel: { color: colors.title, fontFamily: font.bodyBold, fontSize: 13 },
  pressed: { opacity: 0.6 },

  nav: { backgroundColor: colors.background, borderBottomWidth: 1, borderBottomColor: colors.rule },
  navRow: { gap: 8, paddingVertical: 8 },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.rule,
    cursor: 'pointer',
  },
  chipLabel: { color: colors.text, fontFamily: font.body, fontSize: 13 },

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
  entryWide: { flexDirection: 'row', gap: 24 },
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
  topLabel: { color: colors.link, fontFamily: font.mono, fontSize: 13 },
});
