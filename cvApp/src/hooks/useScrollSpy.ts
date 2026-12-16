import { useRef, useState, type ComponentRef } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';

const SHOW_BACK_TO_TOP_AFTER_PX = 600;
const ACTIVE_SECTION_LOOKAHEAD = 120; // a section becomes active this many px before it reaches the top
const SCROLL_TARGET_MARGIN = 16;
export const SCROLL_EVENT_THROTTLE_MS = 100;

export const useScrollSpy = (sectionCount: number) => {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const sectionTops = useRef<number[]>([]).current;
  const [activeSection, setActiveSection] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollTop = event.nativeEvent.contentOffset.y;
    setShowBackToTop(scrollTop > SHOW_BACK_TO_TOP_AFTER_PX);
    let lastReachedSection = 0;
    for (let index = 0; index < sectionCount; index++) {
      if ((sectionTops[index] ?? Infinity) <= scrollTop + ACTIVE_SECTION_LOOKAHEAD) lastReachedSection = index;
    }
    setActiveSection(lastReachedSection);
  };

  return {
    scrollRef,
    activeSection,
    showBackToTop,
    onScroll,
    onSectionLayout: (index: number, top: number) => {
      sectionTops[index] = top;
    },
    scrollToSection: (index: number) =>
      scrollRef.current?.scrollTo({ y: (sectionTops[index] ?? 0) - SCROLL_TARGET_MARGIN, animated: true }),
    scrollToTop: () => scrollRef.current?.scrollTo({ y: 0, animated: true }),
  };
};
