import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileUser, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useWindowManager } from '../../context/WindowManagerContext';
import { GlassCard } from '../GlassCard';
import { TelegramIcon, XIcon } from '../SocialIcons';

export function TimelineContactSection() {
  const [copied, setCopied] = useState(false);
  const { openContact } = useWindowManager();
  const { t } = useLanguage();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const el = document.createElement('textarea');
      el.value = PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pb-36 sm:pb-44 text-start">
      {/* Timeline Section (Logical ms-/border-s/ps- mirrors cleanly in RTL) */}
      <section id="timeline" className="py-18 sm:py-24 scroll-mt-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div className="space-y-2">
            <span
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent)' }}
            >
              {t.timeline.kicker}
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.timeline.title}
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.timeline.subtitle}
          </p>
        </motion.div>

        <div
          className="relative ms-2 sm:ms-4 border-s ps-7 sm:ps-10 space-y-6"
          style={{ borderColor: 'var(--glass-border-strong)' }}
        >
          {t.timeline.items.map((item, idx) => (
            <motion.div
              key={`${item.year}-${idx}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="relative"
            >
              <span
                className="absolute -start-[35px] sm:-start-[47px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border"
                style={{
                  borderColor: idx === 0 ? 'var(--accent)' : 'var(--glass-border-strong)',
                  background: 'var(--bg-base)',
                  boxShadow: idx === 0 ? '0 0 16px var(--accent)' : 'none',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    background: idx === 0 ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                />
              </span>

              <GlassCard className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: 'var(--accent)' }}
                    >
                      {item.year}
                    </span>
                    <span
                      className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                      style={{
                        background: 'var(--glass-bg-subtle)',
                        borderColor: 'var(--glass-border)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.org}
                  </span>
                </div>

                <h3
                  className="text-base sm:text-lg font-semibold mb-1.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.role}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.summary}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Compact Glass Contact Box (Telegram, X, Email mailto + Copy Email) */}
      <section id="contact" className="pt-8 sm:pt-12 scroll-mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <GlassCard className="p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex flex-wrap items-center gap-2 font-mono text-xs font-semibold">
                  <span style={{ color: 'var(--accent)' }}>{t.contact.kicker}</span>
                  <span style={{ color: 'var(--text-muted)' }}>·</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {t.contact.statusOpen}
                  </span>
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.contact.title}
                </h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                {/* Copy Email & Quick Form CTAs */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2.5 rounded-[16px] border px-4 py-3 font-mono text-xs sm:text-sm font-semibold shadow-lg transition-all hover:-translate-y-0.5"
                    style={{
                      background: 'var(--glass-bg-hover)',
                      borderColor: 'var(--glass-border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span className="text-emerald-400">{t.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                        <span dir="ltr">{PROFILE.email}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={openContact}
                    className="inline-flex items-center justify-center gap-2 rounded-[16px] border px-4 py-3 font-mono text-xs font-medium transition-all hover:-translate-y-0.5"
                    style={{
                      background: 'var(--glass-bg-subtle)',
                      borderColor: 'var(--glass-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <FileUser className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <span>{t.contact.quickFormBtn}</span>
                  </button>
                </div>

                {/* Focused Direct Links: Telegram, X, Email mailto */}
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={PROFILE.socials.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                    style={{
                      background: 'var(--glass-bg-subtle)',
                      borderColor: 'var(--glass-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <TelegramIcon className="h-3.5 w-3.5" />
                    <span>Telegram</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.socials.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                    style={{
                      background: 'var(--glass-bg-subtle)',
                      borderColor: 'var(--glass-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <XIcon className="h-3 w-3" />
                    <span>X</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.mailto}
                    className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                    style={{
                      background: 'var(--glass-bg-subtle)',
                      borderColor: 'var(--glass-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{t.contact.emailMe}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  );
}
