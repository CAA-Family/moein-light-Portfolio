import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ALL_LANGUAGES,
  EN_TRANSLATIONS,
  getCachedLocale,
  getLanguageOption,
  loadLocale,
  type LanguageOption,
  type LocaleId,
  type Translations,
} from '../i18n';

interface LanguageContextValue {
  locale: LocaleId;
  setLocale: (id: LocaleId) => void;
  language: LanguageOption;
  dir: 'ltr' | 'rtl';
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'moein-light-locale';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleId>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY) as LocaleId | null;
    if (saved && ALL_LANGUAGES.some((l) => l.id === saved)) return saved;
    return 'en';
  });

  const [translations, setTranslations] = useState<Translations>(
    () => getCachedLocale(locale) ?? EN_TRANSLATIONS
  );

  const language = useMemo(() => getLanguageOption(locale), [locale]);

  useEffect(() => {
    let cancelled = false;
    const cached = getCachedLocale(locale);
    if (cached) {
      setTranslations(cached);
    } else {
      loadLocale(locale).then((loaded) => {
        if (!cancelled) {
          setTranslations(loaded);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [locale]);

  useEffect(() => {
    document.documentElement.dir = language.dir;
    document.documentElement.lang = language.id;
    try {
      window.localStorage.setItem(STORAGE_KEY, language.id);
    } catch {
      // Ignore storage restrictions
    }
  }, [language]);

  const setLocale = (id: LocaleId) => {
    setLocaleState(id);
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        language,
        dir: language.dir,
        t: translations,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
