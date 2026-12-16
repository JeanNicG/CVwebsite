import type { ImageSourcePropType } from 'react-native';

export type Lang = 'fr' | 'en';

export type EntryData = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  bullets?: string[];
  projects?: { title: string; bullets: string[] }[];
  date: string;
  logo?: ImageSourcePropType;
  picture?: ImageSourcePropType;
  video?: number;
  videoPoster?: ImageSourcePropType; // still shown behind the play button until the video starts
  certificate?: number;
};

export type SectionData = {
  title: string;
  intro?: string;
  entries?: EntryData[];
  text?: [label: string, value: string][];
  plain?: string;
};

export type Media = Pick<EntryData, 'logo' | 'picture' | 'video' | 'videoPoster' | 'certificate'>;
