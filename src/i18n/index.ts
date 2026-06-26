import { useMatchStore } from '../store/matchStore';
import { en } from './en';
import { vi } from './vi';
import type { Language, Translations } from './types';

export { DEFAULT_LANGUAGE } from './types';
export type { Language, Translations };

export const translations: Record<Language, Translations> = { vi, en };

export function useTranslation() {
  const language = useMatchStore((s) => s.language);
  return { t: translations[language], language };
}
