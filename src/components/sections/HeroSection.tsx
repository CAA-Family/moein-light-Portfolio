import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ExternalLink, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useWindowManager } from '../../context/WindowManagerContext';
import { GlassCard } from '../GlassCard';
import { TerminalApp } from '../os/TerminalApp';

export function HeroSection() {
  const [swapped, setSwapped] = useState(false);
  const { openContact, openTerminal } = useWindowManager();
  const { t } = useLanguage();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[86vh] flex-col justify-center pt-20 pb-14 sm:pt-16 sm:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-center">
        {/* LEFT (start): Interactive Terminal Window Open by Default */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-2 lg:order-1"
        >
          <GlassCard className="overflow-hidden p-0">
            <div
              className="flex items-center justify-between border-b px-4 py-3"
              style={{
                borderColor: 'var(--glass-border)',
                background: 'var(--glass-bg-subtle)',
              }}
            >
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FF5F56] shadow-sm" />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E] shadow-sm" />
                <span className="h-3 w-3 rounded-full bg-[#27C93F] shadow-sm" />
              </div>

              <div dir="ltr" className="flex items-center gap-2">
                <span
                  className="font-mono text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  moein@light-os:~
                </span>
                <span
                  className="hidden sm:inline-block rounded-md border px-1.5 py-0.5 font-mono text-[10px]"
                  style={{
                    borderColor: 'var(--glass-border)',
                    background: 'var(--glass-bg-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  zsh
                </span>
              </div>

              <button
                type="button"
                onClick={openTerminal}
                title="Open floating draggable Terminal"
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[10px] transition-colors hover:scale-105"
                style={{
                  borderColor: 'var(--glass-border)',
                  background: 'var(--glass-bg-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>{t.hero.floatBtn}</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </button>
            </div>

            <TerminalApp embedded autoFocusInput={false} />
          </GlassCard>
        </motion.div>

        {/* RIGHT (end): Availability Pill, Hover-Swap Headline & Glass CTAs */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start text-start">
          {/* Availability Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 backdrop-blur-2xl shadow-xl"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--glass-border)',
              boxShadow: 'inset 0 1px 0 var(--glass-inner-highlight)',
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            </span>
            <span
              className="font-mono text-xs font-medium tracking-wide"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.hero.availability}
            </span>
            <span
              className="hidden sm:inline font-mono text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              · {PROFILE.brand}
            </span>
          </motion.div>

          {/* Main Headline with Interactive Hover Text Swap */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="w-full space-y-2.5"
          >
            <p
              className="font-mono text-xs uppercase tracking-[0.18em]"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.hero.kicker}
            </p>

            <h1
              className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight leading-[1.15]"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="block">{t.hero.headlineTop}</span>

              <span
                onMouseEnter={() => setSwapped(true)}
                onMouseLeave={() => setSwapped(false)}
                onClick={() => setSwapped((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSwapped((prev) => !prev);
                  }
                }}
                aria-label="Hover or click to swap headline phrase"
                className="group relative mt-3 inline-flex min-h-[1.35em] max-w-full cursor-pointer items-center rounded-[18px] border px-4 py-2 backdrop-blur-2xl shadow-xl transition-all duration-300 hover:scale-[1.01] focus:outline-none"
                style={{
                  background: 'var(--glass-bg)',
                  borderColor: swapped ? 'var(--glass-border-strong)' : 'var(--glass-border)',
                  boxShadow:
                    'inset 0 1px 0 var(--glass-inner-highlight), 0 14px 36px -10px rgba(var(--accent-rgb), 0.25)',
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {!swapped ? (
                    <motion.span
                      key={`default-${t.hero.swapDefault}`}
                      initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent text-2xl sm:text-3xl xl:text-[36px] leading-snug"
                    >
                      {t.hero.swapDefault}
                    </motion.span>
                  ) : (
                    <motion.span
                      key={`active-${t.hero.swapActive}`}
                      initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="bg-gradient-to-r from-[var(--accent)] via-[var(--text-primary)] to-[var(--accent-3)] bg-clip-text text-transparent text-2xl sm:text-3xl xl:text-[32px] leading-snug"
                    >
                      {t.hero.swapActive}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </h1>

            <div className="pt-1">
              <span
                className="font-mono text-[11px] tracking-wide"
                style={{ color: swapped ? 'var(--accent)' : 'var(--text-muted)' }}
              >
                {swapped ? t.hero.hintActive : t.hero.hintDefault}
              </span>
            </div>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.hero.subheadline}
          </motion.p>

          {/* Two Frosted Glass CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={openContact}
              className="group relative inline-flex items-center gap-2.5 rounded-[18px] border px-6 py-3.5 text-sm font-semibold backdrop-blur-2xl shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
              style={{
                background:
                  'linear-gradient(135deg, rgba(var(--accent-rgb), 0.34), rgba(var(--accent-2-rgb), 0.28))',
                borderColor: 'var(--glass-border-strong)',
                color: 'var(--text-primary)',
                boxShadow:
                  'inset 0 1px 0 var(--glass-inner-highlight), 0 14px 36px -8px rgba(var(--accent-rgb), 0.42)',
              }}
            >
              <Sparkles className="h-4 w-4 text-[var(--accent)] transition-transform duration-300 group-hover:rotate-12" />
              <span>{t.hero.ctaStart}</span>
            </button>

            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2 rounded-[18px] border px-6 py-3.5 text-sm font-medium backdrop-blur-2xl shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'var(--glass-bg)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-primary)',
                boxShadow: 'inset 0 1px 0 var(--glass-inner-highlight)',
              }}
            >
              <span>{t.hero.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
