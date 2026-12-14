import fr from '../locales/fr.json';
import en from '../locales/en.json';
import { media } from './media';
import type { Lang, SectionData } from './types';

const locales = { fr, en };

const countOf = (items?: unknown[]) => items?.length ?? 0;

const hasSameShape = (sectionsA: SectionData[], sectionsB: SectionData[]) =>
  sectionsA.length === sectionsB.length &&
  sectionsA.every(
    (sectionA, index) =>
      countOf(sectionA.entries) === countOf(sectionsB[index].entries) && countOf(sectionA.text) === countOf(sectionsB[index].text),
  );

// Dev-only guard: both locales and the media list are matched by position, so the shapes must agree.
if (__DEV__) {
  if (!hasSameShape(fr.sections as SectionData[], en.sections as SectionData[])) throw new Error('locales/en.json does not match locales/fr.json');
  const mediaMatchesEntries = fr.sections.every((section, index) => countOf(section.entries) === countOf(media[index]));
  if (!mediaMatchesEntries) throw new Error('media in data/media.ts does not match the entries in locales/fr.json');
}

export const getCv = (lang: Lang) => {
  const { tagline, ui, sections } = locales[lang];
  return {
    tagline,
    ui,
    sections: (sections as SectionData[]).map((section, sectionIndex) => ({
      ...section,
      entries: section.entries?.map((entry, entryIndex) => ({ ...entry, ...media[sectionIndex][entryIndex] })),
    })),
  };
};
