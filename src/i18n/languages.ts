import type { LanguageOption, LocaleId } from './types';

export const PRIMARY_LANGUAGES: LanguageOption[] = [
  {
    id: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortCode: 'EN',
    dir: 'ltr',
    group: 'primary',
  },
  {
    id: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortCode: 'AR',
    dir: 'rtl',
    group: 'primary',
  },
  {
    id: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortCode: 'DE',
    dir: 'ltr',
    group: 'primary',
  },
  {
    id: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    shortCode: 'FR',
    dir: 'ltr',
    group: 'primary',
  },
  {
    id: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortCode: 'ES',
    dir: 'ltr',
    group: 'primary',
  },
];

export const TURKIC_LANGUAGES: LanguageOption[] = [
  {
    id: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    shortCode: 'TR',
    dir: 'ltr',
    group: 'turkic',
  },
  {
    id: 'az',
    nativeName: 'Azərbaycanca',
    englishName: 'North Azerbaijani',
    shortCode: 'AZ',
    dir: 'ltr',
    group: 'turkic',
  },
  {
    id: 'az-IR',
    nativeName: 'آذربایجان تورکجه‌سی',
    englishName: 'South Azerbaijani',
    shortCode: 'AZ-IR',
    dir: 'rtl',
    group: 'turkic',
  },
  {
    id: 'kk',
    nativeName: 'Қазақша',
    englishName: 'Kazakh',
    shortCode: 'KK',
    dir: 'ltr',
    group: 'turkic',
  },
  {
    id: 'uz',
    nativeName: 'Oʻzbekcha',
    englishName: 'Uzbek',
    shortCode: 'UZ',
    dir: 'ltr',
    group: 'turkic',
  },
  {
    id: 'tk',
    nativeName: 'Türkmençe',
    englishName: 'Turkmen',
    shortCode: 'TK',
    dir: 'ltr',
    group: 'turkic',
  },
  {
    id: 'ky',
    nativeName: 'Кыргызча',
    englishName: 'Kyrgyz',
    shortCode: 'KY',
    dir: 'ltr',
    group: 'turkic',
  },
];

export const ALL_LANGUAGES: LanguageOption[] = [
  ...PRIMARY_LANGUAGES,
  ...TURKIC_LANGUAGES,
];

export function getLanguageOption(id: LocaleId): LanguageOption {
  return ALL_LANGUAGES.find((l) => l.id === id) ?? PRIMARY_LANGUAGES[0];
}
