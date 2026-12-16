import fr from '../locales/fr.json';
import en from '../locales/en.json';
import { media } from './media';
import type { Lang, SectionData } from './types';

const locales = { fr, en };

export const getCv = (lang: Lang) => {
  const { tagline, ui, sections } = locales[lang];
  return {
    tagline,
    ui,
    sections: (sections as SectionData[]).map((section) => ({
      ...section,
      entries: section.entries?.map((entry) => ({ ...entry, ...media[entry.id] })),
    })),
  };
};
