import React, { useState } from 'react';
import { Check, Copy, Download, Mail, Sparkles } from 'lucide-react';
import { PROFILE, RESUME_TEXT } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { TelegramIcon, XIcon } from '../SocialIcons';

export function QuickContactApp() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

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

  const handleDownloadResume = () => {
    const blob = new Blob([RESUME_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Moein_Light_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="p-5 sm:p-6 space-y-5 text-start">
      {/* Quick Actions Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="flex items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-start transition-all hover:scale-[1.01]"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <div className="min-w-0">
            <p
              className="font-mono text-[10px] uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.contact.oneClickEmail}
            </p>
            <p
              dir="ltr"
              className="truncate text-sm font-semibold text-start"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.email}
            </p>
          </div>
          <span
            className="flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-medium"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
            }}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                {t.contact.copied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                {t.contact.copyBtn}
              </>
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={handleDownloadResume}
          className="flex items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-start transition-all hover:scale-[1.01]"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <div className="min-w-0">
            <p
              className="font-mono text-[10px] uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.contact.cvLabel}
            </p>
            <p
              className="truncate text-sm font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.contact.resumeTitle}
            </p>
          </div>
          <span
            className="flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium"
            style={{
              background: 'rgba(var(--accent-rgb), 0.22)',
              borderColor: 'var(--glass-border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                {t.contact.savedBtn}
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                {t.contact.downloadBtn}
              </>
            )}
          </span>
        </button>
      </div>

      {/* Contact Form */}
      {sent ? (
        <div className="rounded-[18px] border border-emerald-400/35 bg-emerald-500/15 p-6 text-center space-y-3">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/20 text-emerald-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <h4 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            {t.contact.sentTitle}
          </h4>
          <p
            className="text-xs leading-relaxed max-w-sm mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.contact.sentBody}
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="mt-1 inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 font-mono text-xs transition-colors"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
            }}
          >
            {t.contact.sendAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                className="mb-1.5 block font-mono text-[11px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.contact.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="w-full rounded-[14px] border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div>
              <label
                className="mb-1.5 block font-mono text-[11px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.contact.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="w-full rounded-[14px] border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          </div>

          <div>
            <label
              className="mb-1.5 block font-mono text-[11px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.contact.messageLabel}
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.messagePlaceholder}
              className="w-full resize-none rounded-[14px] border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
              style={{
                background: 'var(--input-bg)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.socials.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                style={{
                  background: 'var(--glass-bg-subtle)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                Telegram
              </a>
              <a
                href={PROFILE.socials.x}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                style={{
                  background: 'var(--glass-bg-subtle)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              >
                <XIcon className="h-3 w-3" />
                X
              </a>
              <a
                href={PROFILE.mailto}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                style={{
                  background: 'var(--glass-bg-subtle)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              >
                <Mail className="h-3.5 w-3.5" />
                {t.contact.emailMe}
              </a>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-[14px] border px-4 py-2.5 text-xs font-semibold shadow-lg transition-all hover:-translate-y-0.5"
              style={{
                background:
                  'linear-gradient(135deg, rgba(var(--accent-rgb), 0.36), rgba(var(--accent-2-rgb), 0.30))',
                borderColor: 'var(--glass-border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Mail className="h-3.5 w-3.5" />
              {t.contact.sendBtn}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
