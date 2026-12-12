import { EN_TRANSLATIONS } from './locales/en';
import type { LocaleId, Translations } from './types';

const localeCache: Partial<Record<LocaleId, Translations>> = {
  en: EN_TRANSLATIONS,
};

export function getCachedLocale(id: LocaleId): Translations | undefined {
  return localeCache[id];
}

export async function loadLocale(id: LocaleId): Promise<Translations> {
  if (id === 'en') return EN_TRANSLATIONS;
  const cached = localeCache[id];
  if (cached) return cached;

  if (id === 'ar' || id === 'de' || id === 'fr' || id === 'es') {
    const mod = await import('./locales/primary');
    Object.assign(localeCache, mod.PRIMARY_LOCALES);
    return mod.PRIMARY_LOCALES[id];
  }

  if (id === 'tr' || id === 'az' || id === 'az-IR' || id === 'tk') {
    const mod = await import('./locales/turkicWest');
    Object.assign(localeCache, mod.TURKIC_WEST_LOCALES);
    return mod.TURKIC_WEST_LOCALES[id];
  }

  const mod = await import('./locales/turkicCentral');
  Object.assign(localeCache, mod.TURKIC_CENTRAL_LOCALES);
  return mod.TURKIC_CENTRAL_LOCALES[id];
}

export { EN_TRANSLATIONS };
export * from './languages';
export * from './types';
