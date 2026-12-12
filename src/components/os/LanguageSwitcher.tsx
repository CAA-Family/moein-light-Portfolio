import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, ChevronRight, Globe } from 'lucide-react';
import { PRIMARY_LANGUAGES, TURKIC_LANGUAGES, type LocaleId } from '../../i18n';
import { useLanguage } from '../../context/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'sidebar' | 'mobile';
}

export function LanguageSwitcher({ variant = 'sidebar' }: LanguageSwitcherProps) {
  const { locale, setLocale, language, dir, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [turkicOpen, setTurkicOpen] = useState(language.group === 'turkic');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && language.group === 'turkic') {
      setTurkicOpen(true);
    }
  }, [open, language.group]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleSelect = (id: LocaleId) => {
    setLocale(id);
    setOpen(false);
  };

  const popoverPositionClass =
    variant === 'mobile'
      ? 'top-[calc(100%+10px)] end-0 w-[270px] max-w-[calc(100vw-24px)]'
      : 'bottom-0 end-[calc(100%+14px)] w-[280px]';

  return (
    <div ref={containerRef} className="relative">
      {variant === 'sidebar' ? (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`${t.rail.languageTitle}: ${language.nativeName}`}
          className="flex w-full items-center justify-between gap-2 rounded-[14px] border px-3 py-2 text-xs font-medium transition-all hover:scale-[1.01]"
          style={{
            background: open ? 'var(--glass-bg-hover)' : 'var(--glass-bg-subtle)',
            borderColor: open ? 'var(--glass-border-strong)' : 'var(--glass-border)',
            color: 'var(--text-primary)',
          }}
        >
          <span className="flex items-center gap-2 min-w-0">
            <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span className="truncate">{language.nativeName}</span>
          </span>
          <span
            className="shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[9px] font-semibold"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--glass-border)',
              color: 'var(--accent)',
            }}
          >
            {language.shortCode}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`${t.rail.languageTitle}: ${language.nativeName}`}
          className="flex items-center gap-1 rounded-full border px-2 py-1 font-mono text-[10px] font-semibold"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
            color: 'var(--text-primary)',
          }}
        >
          <Globe className="h-3 w-3" style={{ color: 'var(--accent)' }} />
          <span>{language.shortCode}</span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 4 }}
            transition={{ duration: 0.18 }}
            className={`glass-popover-surface absolute z-50 max-h-[75vh] overflow-y-auto p-2.5 shadow-2xl ${popoverPositionClass}`}
          >
            {/* Header */}
            <div
              className="mb-2 flex items-center justify-between border-b px-2 pb-2"
              style={{ borderColor: 'var(--glass-border)' }}
            >
              <span
                className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                <Globe className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                {t.rail.languageTitle}
              </span>
              <span
                className="font-mono text-[10px]"
                style={{ color: 'var(--accent)' }}
              >
                12 · {dir.toUpperCase()}
              </span>
            </div>

            {/* Primary Languages */}
            <div className="space-y-1">
              {PRIMARY_LANGUAGES.map((lang) => {
                const active = locale === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => handleSelect(lang.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-[12px] px-2.5 py-2 text-start text-xs transition-colors"
                    style={{
                      background: active ? 'var(--glass-bg-hover)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-7 shrink-0 font-mono text-[10px] font-semibold"
                        style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        {lang.shortCode}
                      </span>
                      <span className="truncate font-medium">{lang.nativeName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {lang.dir === 'rtl' && (
                        <span
                          className="rounded px-1 py-0.5 font-mono text-[8px] font-bold"
                          style={{
                            background: 'rgba(var(--accent-rgb), 0.2)',
                            color: 'var(--accent)',
                          }}
                        >
                          RTL
                        </span>
                      )}
                      {active && <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div
              className="my-2 h-px w-full"
              style={{ background: 'var(--glass-border)' }}
            />

            {/* Expandable Nested Submenu: Turkic Languages (Türk Dilləri) */}
            <div
              onMouseEnter={() => {
                if (typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
                  setTurkicOpen(true);
                }
              }}
            >
              <button
                type="button"
                onClick={() => setTurkicOpen((prev) => !prev)}
                aria-expanded={turkicOpen}
                className="flex w-full items-center justify-between gap-2 rounded-[13px] border px-2.5 py-2 text-start transition-colors"
                style={{
                  background:
                    turkicOpen || language.group === 'turkic'
                      ? 'var(--glass-bg-hover)'
                      : 'var(--glass-bg-subtle)',
                  borderColor:
                    turkicOpen || language.group === 'turkic'
                      ? 'var(--glass-border-strong)'
                      : 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              >
                <div className="min-w-0">
                  <span className="block truncate text-xs font-semibold">
                    {t.rail.turkicGroupTitle}
                  </span>
                  <span
                    className="block truncate font-mono text-[9px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {t.rail.turkicGroupSubtitle}
                  </span>
                </div>
                {turkicOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                ) : (
                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--text-muted)' }}
                  />
                )}
              </button>

              <AnimatePresence initial={false}>
                {turkicOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div
                      className="mt-1.5 space-y-0.5 rounded-[14px] border p-1.5"
                      style={{
                        background: 'var(--glass-bg-subtle)',
                        borderColor: 'var(--glass-border)',
                      }}
                    >
                      {TURKIC_LANGUAGES.map((lang) => {
                        const active = locale === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            role="menuitemradio"
                            aria-checked={active}
                            onClick={() => handleSelect(lang.id)}
                            className="flex w-full items-center justify-between gap-2 rounded-[10px] px-2 py-1.5 text-start text-xs transition-colors"
                            style={{
                              background: active ? 'var(--glass-bg-hover)' : 'transparent',
                              color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                            }}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className="w-10 shrink-0 font-mono text-[9px] font-semibold"
                                style={{
                                  color: active ? 'var(--accent)' : 'var(--text-muted)',
                                }}
                              >
                                {lang.shortCode}
                              </span>
                              <span className="truncate font-medium">{lang.nativeName}</span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {lang.dir === 'rtl' && (
                                <span
                                  className="rounded px-1 py-0.5 font-mono text-[8px] font-bold"
                                  style={{
                                    background: 'rgba(var(--accent-rgb), 0.2)',
                                    color: 'var(--accent)',
                                  }}
                                >
                                  RTL
                                </span>
                              )}
                              {active && (
                                <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
