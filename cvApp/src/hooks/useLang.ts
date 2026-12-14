import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import type { Lang } from '../data/types';
import { readSetting, saveSetting } from '../storage';

const STORAGE_KEY = 'lang';

const isLang = (value: string | null): value is Lang => value === 'fr' || value === 'en';

const detectInitialLang = (): Lang => {
  const savedLang = readSetting(STORAGE_KEY);
  if (isLang(savedLang)) return savedLang;
  const browserLocale = Intl.DateTimeFormat().resolvedOptions().locale;
  return browserLocale.startsWith('fr') ? 'fr' : 'en';
};

export const useLang = () => {
  const [lang, setLang] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.lang = lang; // screen readers and translate prompts
    saveSetting(STORAGE_KEY, lang);
  }, [lang]);

  const toggleLang = () => setLang((current) => (current === 'fr' ? 'en' : 'fr'));
  return { lang, toggleLang };
};
