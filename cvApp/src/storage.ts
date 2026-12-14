// Web only: other platforms have no localStorage, so settings are not persisted there.
// Reading or writing can throw (blocked cookies, full quota); a lost setting beats a crashed page.
export const readSetting = (key: string): string | null => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
};

export const saveSetting = (key: string, value: string) => {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  } catch {}
};
