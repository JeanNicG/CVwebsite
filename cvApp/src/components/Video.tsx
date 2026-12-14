import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { colors, common, fontSize } from '../theme';

const Player = ({ source }: { source: number }) => {
  const player = useVideoPlayer(source);
  return <VideoView player={player} style={common.fill} nativeControls />;
};

// The player (and its download) is only created after a tap, so the page loads no video up front.
export const Video = ({ source }: { source: number }) => {
  const [hasStarted, setHasStarted] = useState(false);
  if (hasStarted) return <Player source={source} />;
  return (
    <Pressable
      style={[common.fill, styles.poster]}
      onPress={() => setHasStarted(true)}
      accessibilityRole="button"
      accessibilityLabel="Lire la vidéo"
    >
      <Text style={styles.playGlyph}>▶</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  poster: { alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  playGlyph: { color: colors.link, fontSize: fontSize.glyph },
});
