import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
// Per-weight paths: the package root pulls every weight into the build.
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_400Regular_Italic } from '@expo-google-fonts/inter/400Regular_Italic';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { FadeIn } from './components/FadeIn';
import { FLOATING_BUTTON_HEIGHT, FLOATING_BUTTON_MARGIN, FloatingButton } from './components/FloatingButton';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Section } from './components/Section';
import { Settings } from './components/Settings';
import { getCv } from './data/cv';
import { LabelsContext } from './LabelsContext';
import { useLang } from './hooks/useLang';
import { SCROLL_EVENT_THROTTLE_MS, useScrollSpy } from './hooks/useScrollSpy';
import { ThemeProvider, useThemedStyles } from './ThemeProvider';
import { borderWidth, common, layout, radius, shadow, space, type Palette } from './theme';

const SIDEBAR_PADDING_TOP = 56;
const SIDEBAR_GAP = 48;
// Bottom padding = viewport height minus this, so the last (short) section can scroll up to the top.
const LAST_SECTION_VISIBLE_HEIGHT = 200;
const MENU_GAP_ABOVE_BUTTON = space.xl;

const CvScreen = () => {
  const styles = useThemedStyles(createStyles);
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_400Regular_Italic,
    Inter_600SemiBold,
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_700Bold,
  });
  const { width, height } = useWindowDimensions();
  const wide = width >= layout.wideBreakpoint;
  const sidebar = width >= layout.sidebarBreakpoint;
  const { lang, toggleLang } = useLang();
  const { tagline, sections, ui } = useMemo(() => getCv(lang), [lang]);
  const scroll = useScrollSpy(sections.length);
  const [menuOpen, setMenuOpen] = useState(false);
  if (!fontsLoaded && !fontError) return null; // on a font error, fall back to system fonts

  const settings = <Settings lang={lang} onToggleLang={toggleLang} themeLabels={ui.themes} />;
  const nav = (
    <Nav
      titles={sections.map((section) => section.title)}
      activeIndex={scroll.activeSection}
      onSelect={(index) => {
        setMenuOpen(false);
        scroll.scrollToSection(index);
      }}
    />
  );

  return (
    <LabelsContext.Provider value={ui}>
      <SafeAreaView style={[styles.screen, sidebar && styles.screenRow]}>
        {sidebar && (
          <View style={styles.sidebar}>
            <View style={styles.sidebarTop}>
              <Hero tagline={tagline} sidebar />
              {nav}
            </View>
            {settings}
          </View>
        )}
        <ScrollView
          ref={scroll.scrollRef}
          style={common.fill}
          contentContainerStyle={[styles.content, { paddingBottom: height - LAST_SECTION_VISIBLE_HEIGHT }]}
          scrollEventThrottle={SCROLL_EVENT_THROTTLE_MS}
          onScroll={scroll.onScroll}
        >
          {!sidebar && (
            <Hero tagline={tagline} sidebar={false}>
              {settings}
            </Hero>
          )}
          {sections.map((section, index) => (
            <FadeIn key={section.title} index={index} onLayout={(top) => scroll.onSectionLayout(index, top)}>
              <Section section={section} wide={wide} />
            </FadeIn>
          ))}
        </ScrollView>
        {!sidebar && (
          <>
            {menuOpen && <View style={styles.menu}>{nav}</View>}
            <FloatingButton side="left" icon={menuOpen ? 'times' : 'bars'} accessibilityLabel={ui.menu} onPress={() => setMenuOpen((isOpen) => !isOpen)} />
          </>
        )}
        {scroll.showBackToTop && (
          <FloatingButton side="right" icon="arrow-up" label={wide ? ui.topShort : undefined} accessibilityLabel={ui.top} onPress={scroll.scrollToTop} />
        )}
      </SafeAreaView>
    </LabelsContext.Provider>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <CvScreen />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    screenRow: { flexDirection: 'row' },
    content: { padding: space.huge, maxWidth: layout.contentMaxWidth, width: '100%', alignSelf: 'center' },
    sidebar: {
      width: layout.sidebarWidth,
      padding: space.jumbo,
      paddingTop: SIDEBAR_PADDING_TOP,
      justifyContent: 'space-between',
      borderRightWidth: borderWidth.thin,
      borderRightColor: colors.rule,
    },
    sidebarTop: { gap: SIDEBAR_GAP },
    menu: {
      position: 'absolute',
      left: FLOATING_BUTTON_MARGIN,
      bottom: FLOATING_BUTTON_MARGIN + FLOATING_BUTTON_HEIGHT + MENU_GAP_ABOVE_BUTTON,
      padding: space.xxl,
      borderRadius: radius.large,
      borderWidth: borderWidth.thin,
      borderColor: colors.rule,
      backgroundColor: colors.surface,
      boxShadow: shadow.popover(colors),
    },
  });
