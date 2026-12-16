import { useEffect, useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { Asset } from 'expo-asset';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useTheme, useThemedStyles } from '../ThemeProvider';
import { common, focusRing, type Palette } from '../theme';
import { pressStyle, type PressState } from '../styleHelpers';

const PLAY_ICON_SIZE = 40;
const PLAY_ICON_OPTICAL_SHIFT = 4; // a triangle's visual center sits left of its geometric center
const PLAY_BADGE_PADDING = 16; // keeps the icon legible on top of the poster
const FOCUS_RING_INSET = 4; // drawn inside: the media box clips anything outside it

// Warms the HTTP cache once the browser is idle, so the tap plays from cache instead of waiting on the network.
const usePrefetch = (source: number) => {
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const controller = new AbortController();
    const prefetch = () => {
      const { uri } = Asset.fromModule(source);
      fetch(uri, { signal: controller.signal, priority: 'low' } as RequestInit).catch(() => {});
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const handle = idle ? idle(prefetch) : window.setTimeout(prefetch, 2000);
    return () => {
      controller.abort();
      if (!idle) window.clearTimeout(handle);
    };
  }, [source]);
};

const Player = ({ source }: { source: number }) => {
  const player = useVideoPlayer(source, (videoPlayer) => videoPlayer.play());
  return <VideoView player={player} style={common.fill} nativeControls />;
};

// The player is only created after a tap; the file is prefetched at idle so the page itself stays light.
export const Video = ({ source, poster, label }: { source: number; poster?: ImageSourcePropType; label: string }) => {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const [hasStarted, setHasStarted] = useState(false);
  usePrefetch(source);
  if (hasStarted) return <Player source={source} />;
  return (
    <Pressable
      style={(state: PressState) => pressStyle(state, styles.focused, common.fill, styles.poster)}
      onPress={() => setHasStarted(true)}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {poster && <Image source={poster} style={styles.posterImage} resizeMode="contain" />}
      <View style={styles.playBadge}>
        <FontAwesome name="play" size={PLAY_ICON_SIZE} color={colors.link} style={styles.playIcon} />
      </View>
    </Pressable>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    poster: { alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
    posterImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
    playBadge: { padding: PLAY_BADGE_PADDING, borderRadius: PLAY_BADGE_PADDING * 4, backgroundColor: 'rgba(0, 0, 0, 0.55)' },
    playIcon: { marginLeft: PLAY_ICON_OPTICAL_SHIFT },
    focused: { ...focusRing(colors), outlineOffset: -FOCUS_RING_INSET },
  });
