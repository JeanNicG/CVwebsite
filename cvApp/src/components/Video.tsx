import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useTheme, useThemedStyles } from '../ThemeProvider';
import { common, focusRing, type Palette } from '../theme';
import { pressStyle, type PressState } from '../styleHelpers';

const PLAY_ICON_SIZE = 40;

const Player = ({ source }: { source: number }) => {
  const player = useVideoPlayer(source);
  return <VideoView player={player} style={common.fill} nativeControls />;
};

// The player (and its download) is only created after a tap, so the page loads no video up front.
export const Video = ({ source, label }: { source: number; label: string }) => {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const [hasStarted, setHasStarted] = useState(false);
  if (hasStarted) return <Player source={source} />;
  return (
    <Pressable
      style={(state: PressState) => pressStyle(state, styles.focused, common.fill, styles.poster)}
      onPress={() => setHasStarted(true)}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <FontAwesome name="play" size={PLAY_ICON_SIZE} color={colors.link} style={styles.playIcon} />
    </Pressable>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    poster: { alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
    playIcon: { marginLeft: 4 }, // a triangle's visual center sits left of its geometric center
    focused: { ...focusRing(colors), outlineOffset: -4 },
  });
