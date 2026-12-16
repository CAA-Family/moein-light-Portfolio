import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Cpu, FolderKanban, Home, Mail, Palette, Sparkles } from 'lucide-react';
import { PROFILE, THEMES, type ThemeId } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { TelegramIcon, XIcon } from '../SocialIcons';
import { LanguageSwitcher } from './LanguageSwitcher';

export function StickyRightRail() {
  const { theme, setTheme, cycleTheme, themeConfig } = useTheme();
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');
  const [avatarFailed, setAvatarFailed] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'projects', label: t.nav.projects, icon: FolderKanban },
    { id: 'skills', label: t.nav.skills, icon: Cpu },
    { id: 'timeline', label: t.nav.timeline, icon: Clock },
    { id: 'contact', label: t.nav.contact, icon: Mail },
  ];

  useEffect(() => {
    const ids = ['home', 'projects', 'skills', 'timeline', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* FULL DESKTOP RIGHT RAIL GLASS SIDEBAR (Logical end-5 mirrors cleanly in RTL) */}
      <aside
        aria-label="Sidebar Navigation, Language, Theme & Contact"
        className="glass-panel shadow-2xl fixed end-5 top-1/2 z-30 hidden w-[216px] -translate-y-1/2 lg:flex flex-col gap-3.5 p-4"
      >
        {/* Top Profile Avatar */}
        <div
          className="flex flex-col items-center text-center border-b pb-3.5"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div className="relative mb-2">
            <div
              className="flex h-15 w-15 items-center justify-center rounded-full p-[2.5px] shadow-xl transition-all duration-500"
              style={{ background: themeConfig.previewGradient }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full backdrop-blur-xl"
                style={{ background: 'var(--bg-gradient)' }}
              >
                {!avatarFailed ? (
                  <img
                    src={`${import.meta.env.BASE_URL}avatar.jpg`}
                    alt={PROFILE.brand}
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <div
                      className="absolute inset-0 opacity-45"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.55), transparent 60%)',
                      }}
                    />
                    <span
                      className="relative z-10 font-sans text-lg font-extrabold tracking-tight drop-shadow"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      ML
                    </span>
                  </>
                )}
              </div>
            </div>

            <span
              title={t.hero.availability}
              className="absolute bottom-0.5 end-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-emerald-400 shadow-[0_0_10px_#34d399]"
              style={{ borderColor: 'var(--bg-base)' }}
            >
              <Sparkles className="h-2 w-2 text-[#064E3B]" />
            </span>
          </div>

          <h2
            className="text-sm font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {PROFILE.brand}
          </h2>
          <p
            dir="ltr"
            className="font-mono text-[10px]"
            style={{ color: 'var(--text-muted)' }}
          >
            @{PROFILE.handle}
          </p>
        </div>

        {/* Navigation Links with Icon + Label */}
        <nav aria-label="Section navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className="relative flex items-center gap-2.5 rounded-[13px] px-3 py-1.5 text-start text-xs font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-rail-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[13px] border"
                    style={{
                      background: 'var(--glass-bg-hover)',
                      borderColor: 'var(--glass-border-strong)',
                      boxShadow: 'inset 0 1px 0 var(--glass-inner-highlight)',
                    }}
                  />
                )}
                <Icon
                  className="relative z-10 h-4 w-4 shrink-0"
                  style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
                />
                <span className="relative z-10 truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Language Switcher with Nested Turkic Menu */}
        <div
          className="border-t pt-3"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <LanguageSwitcher variant="sidebar" />
        </div>

        {/* Visible 3-Mode Theme Switcher */}
        <div
          className="border-t pt-3"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <span
              className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              <Palette className="h-3 w-3 text-[var(--accent)]" />
              {t.rail.themeTitle}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--accent)' }}>
              {t.rail.themes[theme]}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {THEMES.map((item) => {
              const selected = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id as ThemeId)}
                  aria-pressed={selected}
                  title={t.rail.themes[item.id]}
                  className="flex flex-col items-center gap-1.5 rounded-[12px] border px-1 py-1.5 transition-all duration-200 hover:scale-[1.03]"
                  style={{
                    background: selected ? 'var(--glass-bg-hover)' : 'var(--glass-bg-subtle)',
                    borderColor: selected ? 'var(--glass-border-strong)' : 'var(--glass-border)',
                    boxShadow: selected
                      ? 'inset 0 1px 0 var(--glass-inner-highlight), 0 6px 18px -6px rgba(var(--accent-rgb), 0.45)'
                      : 'none',
                  }}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/40 shadow-sm"
                    style={{ background: item.previewGradient }}
                  />
                  <span
                    className="truncate max-w-full font-mono text-[9px] font-medium leading-none"
                    style={{
                      color: selected ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {t.rail.themes[item.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Social Icons: Telegram, X, Email */}
        <div
          className="grid grid-cols-3 gap-2 border-t pt-3"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <a
            href={PROFILE.socials.telegram}
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className="flex h-9 items-center justify-center rounded-[12px] border transition-all hover:-translate-y-0.5"
            style={{
              background: 'var(--glass-bg-subtle)',
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
            }}
          >
            <TelegramIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.socials.x}
            target="_blank"
            rel="noreferrer"
            aria-label="X (Twitter)"
            title="X"
            className="flex h-9 items-center justify-center rounded-[12px] border transition-all hover:-translate-y-0.5"
            style={{
              background: 'var(--glass-bg-subtle)',
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
            }}
          >
            <XIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={PROFILE.mailto}
            aria-label="Email"
            title={PROFILE.email}
            className="flex h-9 items-center justify-center rounded-[12px] border transition-all hover:-translate-y-0.5"
            style={{
              background: 'var(--glass-bg-subtle)',
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
            }}
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </aside>

      {/* MOBILE / TABLET CLEAN FLOATING TOP GLASS PILL */}
      <header className="pointer-events-none fixed top-3 inset-x-0 z-30 flex justify-center px-3 lg:hidden">
        <div
          className="pointer-events-auto flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 backdrop-blur-2xl shadow-2xl"
          style={{
            background: 'var(--glass-bg-hover)',
            borderColor: 'var(--glass-border-strong)',
            boxShadow: 'inset 0 1px 0 var(--glass-inner-highlight)',
          }}
        >
          <nav className="flex items-center gap-0.5" aria-label="Mobile section navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="rounded-full px-2 py-1 font-mono text-[10px] font-medium transition-colors"
                  style={{
                    background: isActive ? 'var(--glass-bg-hover)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="h-4 w-px" style={{ background: 'var(--glass-border)' }} />

          <LanguageSwitcher variant="mobile" />

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`${t.rail.themeTitle}: ${t.rail.themes[theme]}`}
            className="flex items-center gap-1 rounded-full border p-1"
            style={{
              background: 'var(--glass-bg-subtle)',
              borderColor: 'var(--glass-border)',
            }}
          >
            <span
              className="h-3.5 w-3.5 rounded-full border border-white/50"
              style={{ background: themeConfig.previewGradient }}
            />
          </button>
        </div>
      </header>
    </>
  );
}
