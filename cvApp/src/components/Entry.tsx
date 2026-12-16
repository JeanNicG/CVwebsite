import { Image, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { EntryData } from '../data/types';
import { useThemedStyles } from '../ThemeProvider';
import { common, focusRing, font, fontSize, lineHeight, radius, space, type Palette } from '../theme';
import { bodyText, textWrap, pressStyle, type PressState } from '../styleHelpers';
import { useLabels } from '../LabelsContext';
import { Card } from './Card';
import { Video } from './Video';

const LOGO_WIDTH = 150;
const LOGO_HEIGHT = 60;
const MEDIA_MAX_WIDTH = 480;
const MEDIA_ASPECT_RATIO = 16 / 9;
const NO_BREAK_SPACE = ' ';
const DATE_RANGE_SEPARATOR = ' – ';

// Glue each side of a "A - B" range with no-break spaces so it only wraps at the dash.
const keepRangeSidesTogether = (date: string) =>
  date
    .split(DATE_RANGE_SEPARATOR)
    .map((side) => side.replace(/ /g, NO_BREAK_SPACE))
    .join(DATE_RANGE_SEPARATOR);

const Bullet = ({ children }: { children: string }) => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.bulletRow}>
      <Text style={[styles.text, styles.bulletMarker]}>–</Text>
      <Text style={[styles.text, styles.bulletText]}>{children}</Text>
    </View>
  );
};

const CertificateLink = ({ certificate, label }: { certificate: NonNullable<EntryData['certificate']>; label: string }) => {
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable
      onPress={() => Linking.openURL(Image.resolveAssetSource(certificate)?.uri ?? '')}
      accessibilityRole="link"
      style={(state: PressState) => pressStyle(state, styles.focused, styles.certificateLink)}
    >
      <Text style={styles.certificateLabel}>{label}</Text>
    </Pressable>
  );
};

type Props = { entry: EntryData; wide: boolean };

export const Entry = ({ entry, wide }: Props) => {
  const styles = useThemedStyles(createStyles);
  const labels = useLabels();
  return (
    <Card
      wide={wide}
      details={
        (entry.bullets || entry.projects) && (
          <>
            {entry.bullets && (
              <View style={styles.details}>
                {entry.bullets.map((bullet) => (
                  <Bullet key={bullet}>{bullet}</Bullet>
                ))}
              </View>
            )}
            {entry.projects?.map((project) => (
              <View key={project.title} style={styles.details}>
                <Text style={[styles.text, styles.projectTitle]}>{project.title}</Text>
                {project.bullets.map((bullet) => (
                  <Bullet key={bullet}>{bullet}</Bullet>
                ))}
              </View>
            ))}
          </>
        )
      }
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>{entry.title}</Text>
          <Text style={styles.subtitle}>
            {entry.subtitle && `${entry.subtitle} · `}
            <Text style={styles.date}>{keepRangeSidesTogether(entry.date)}</Text>
          </Text>
        </View>
        {entry.logo && (
          <View style={styles.logoBox}>
            <Image source={entry.logo} style={common.fill} resizeMode="contain" />
          </View>
        )}
      </View>
      {(entry.picture || entry.video) && (
        <View style={styles.mediaBox}>
          {entry.picture && <Image source={entry.picture} style={common.fill} resizeMode="contain" />}
          {entry.video && <Video source={entry.video} label={labels.playVideo} />}
        </View>
      )}
      {entry.certificate && Platform.OS === 'web' && <CertificateLink certificate={entry.certificate} label={labels.certificate} />}
      {entry.description && <Text style={styles.text}>{entry.description}</Text>}
    </Card>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    text: { ...bodyText(colors), maxWidth: '100%' }, // full card width, not the reading column
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: space.xl },
    headerText: { flex: 1, gap: space.hair },
    title: { color: colors.title, fontFamily: font.displayBold, fontSize: fontSize.subheading, lineHeight: lineHeight.body, ...textWrap('balance') },
    subtitle: { color: colors.text, fontFamily: font.bodyItalic, fontSize: fontSize.body, lineHeight: lineHeight.compact },
    date: { color: colors.muted, fontFamily: font.body, fontVariant: ['tabular-nums'] },
    logoBox: {
      width: LOGO_WIDTH,
      height: LOGO_HEIGHT,
      padding: space.sm,
      borderRadius: radius.medium,
      overflow: 'hidden',
      backgroundColor: colors.logoTile,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.imageOutline,
    },
    mediaBox: {
      width: '100%',
      maxWidth: MEDIA_MAX_WIDTH,
      aspectRatio: MEDIA_ASPECT_RATIO,
      borderRadius: radius.medium,
      overflow: 'hidden',
      backgroundColor: colors.mediaBackdrop,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.imageOutline,
    },
    focused: focusRing(colors),
    certificateLink: { alignSelf: 'flex-start', cursor: 'pointer' },
    certificateLabel: { color: colors.link, fontFamily: font.body, fontSize: fontSize.label },
    details: { gap: space.md },
    projectTitle: { color: colors.title, fontFamily: font.bodyBold },
    bulletRow: { flexDirection: 'row', gap: space.lg },
    bulletText: { flex: 1 },
    bulletMarker: { color: colors.muted, marginTop: space.hair, maxWidth: undefined },
  });
