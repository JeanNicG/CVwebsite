import { createContext, useContext } from 'react';
import type { getCv } from './data/cv';

type Labels = ReturnType<typeof getCv>['ui'];

export const LabelsContext = createContext<Labels | null>(null);

export const useLabels = () => {
  const labels = useContext(LabelsContext);
  if (!labels) throw new Error('useLabels must be used inside LabelsContext');
  return labels;
};
