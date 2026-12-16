import { useRef, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Platform } from 'react-native';

const FADE_DURATION_MS = 400;
const STAGGER_DELAY_MS = 120;
const SLIDE_DISTANCE_PX = 8;

type Props = { index: number; onLayout: (top: number) => void; children: ReactNode };

// Fades in when first laid out, staggered by index. shortcut: not scroll-triggered, upgrade with IntersectionObserver if wanted.
export const FadeIn = ({ index, onLayout, children }: Props) => {
  const progress = useRef(new Animated.Value(0)).current;
  const hasStarted = useRef(false);

  const startOnce = async () => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    if (await AccessibilityInfo.isReduceMotionEnabled()) return progress.setValue(1);
    Animated.timing(progress, {
      toValue: 1,
      duration: FADE_DURATION_MS,
      delay: index * STAGGER_DELAY_MS,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [SLIDE_DISTANCE_PX, 0] });

  return (
    <Animated.View
      onLayout={(event) => {
        onLayout(event.nativeEvent.layout.y);
        startOnce();
      }}
      style={{ opacity: progress, transform: [{ translateY }] }}
    >
      {children}
    </Animated.View>
  );
};
