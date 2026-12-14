// Web only: other platforms have no localStorage, so settings are not persisted there.
export const readSetting = (key: string): string | null => (typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null);

export const saveSetting = (key: string, value: string) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
};
