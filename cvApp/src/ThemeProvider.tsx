import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_THEME, palettes, type Palette, type ThemeName } from './theme';
import { readSetting, saveSetting } from './storage';

const STORAGE_KEY = 'theme';

type ThemeContextValue = { themeName: ThemeName; setThemeName: (name: ThemeName) => void; colors: Palette };

const ThemeContext = createContext<ThemeContextValue | null>(null);

const isThemeName = (value: string | null): value is ThemeName => value !== null && value in palettes;

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeNameState] = useState<ThemeName>(() => {
    const savedTheme = readSetting(STORAGE_KEY);
    return isThemeName(savedTheme) ? savedTheme : DEFAULT_THEME;
  });

  const setThemeName = useCallback((name: ThemeName) => {
    setThemeNameState(name);
    saveSetting(STORAGE_KEY, name);
  }, []);

  const value = useMemo(() => ({ themeName, setThemeName, colors: palettes[themeName] }), [themeName, setThemeName]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme must be used inside ThemeProvider');
  return theme;
};

// Builds a component's styles once per theme change.
export const useThemedStyles = <Styles,>(createStyles: (colors: Palette) => Styles) => {
  const { colors } = useTheme();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
};
