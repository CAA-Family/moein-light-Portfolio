import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS, SKILL_CATEGORIES, THEMES, type ThemeId } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useWindowManager } from '../../context/WindowManagerContext';

interface TerminalLine {
  id: number;
  type: 'system' | 'command' | 'output' | 'accent' | 'error';
  content: string;
}

const QUICK_COMMANDS = ['help', 'about', 'projects', 'skills', 'contact', 'clear'];

interface TerminalAppProps {
  embedded?: boolean;
  autoFocusInput?: boolean;
}

export function TerminalApp({ embedded = false, autoFocusInput = true }: TerminalAppProps) {
  const { setTheme, theme } = useTheme();
  const { t, locale } = useLanguage();
  const { openProjectWindow, openContact } = useWindowManager();

  const buildBootLines = (): TerminalLine[] => [
    { id: 1, type: 'accent', content: t.terminal.banner },
    { id: 2, type: 'command', content: 'moein@light-os:~$ whoami' },
    { id: 3, type: 'output', content: t.terminal.whoamiOutput },
    { id: 4, type: 'system', content: t.terminal.welcomeHint },
  ];

  const [lines, setLines] = useState<TerminalLine[]>(buildBootLines);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['whoami']);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(10);

  // Refresh welcome banner seamlessly when switching language before user types
  useEffect(() => {
    if (!hasUserInteracted) {
      setLines([
        { id: 1, type: 'accent', content: t.terminal.banner },
        { id: 2, type: 'command', content: 'moein@light-os:~$ whoami' },
        { id: 3, type: 'output', content: t.terminal.whoamiOutput },
        { id: 4, type: 'system', content: t.terminal.welcomeHint },
      ]);
    }
  }, [locale, hasUserInteracted, t]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const pushLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHasUserInteracted(true);
    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(' ');

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLines([
        {
          id: nextId.current++,
          type: 'system',
          content: t.terminal.cleared,
        },
      ]);
      return;
    }

    const commandEcho: Omit<TerminalLine, 'id'> = {
      type: 'command',
      content: `moein@light-os:~$ ${trimmed}`,
    };

    switch (cmd) {
      case 'help':
        pushLines([
          commandEcho,
          { type: 'output', content: t.terminal.helpOutput },
        ]);
        break;

      case 'about':
      case 'whoami':
        pushLines([
          commandEcho,
          {
            type: 'output',
            content: [
              `${PROFILE.brand} — ${t.hero.swapDefault}`,
              `Status   : ● ${t.hero.availability}`,
              `Location : ${PROFILE.location}`,
              t.terminal.aboutFocus,
            ].join('\n'),
          },
        ]);
        break;

      case 'projects':
        pushLines([
          commandEcho,
          {
            type: 'output',
            content: [
              t.terminal.projectsHeader,
              ...PROJECTS.map(
                (p, i) =>
                  `  0${i + 1}. ${p.name.padEnd(18)} — ${t.projects.items[p.id].tagline}`
              ),
              '',
              t.terminal.projectsTip,
            ].join('\n'),
          },
        ]);
        break;

      case 'skills':
        pushLines([
          commandEcho,
          {
            type: 'output',
            content: SKILL_CATEGORIES.map(
              (cat) =>
                `[${t.skills.categories[cat.key]}]\n  ${cat.skills
                  .map((s) => s.name)
                  .join(' · ')}`
            ).join('\n\n'),
          },
        ]);
        break;

      case 'contact':
        pushLines([
          commandEcho,
          {
            type: 'output',
            content: [
              `Email    : ${PROFILE.email}`,
              `Telegram : ${PROFILE.socials.telegram}`,
              `X        : ${PROFILE.socials.x}`,
              `GitHub   : ${PROFILE.socials.github}`,
              '',
              t.terminal.contactTip,
            ].join('\n'),
          },
        ]);
        break;

      case 'theme': {
        if (!arg) {
          pushLines([
            commandEcho,
            {
              type: 'output',
              content: `${t.terminal.themeCurrent}: ${t.rail.themes[theme]} (${theme})\nOptions: sunset | emerald | light`,
            },
          ]);
          break;
        }
        const match = THEMES.find(
          (item) =>
            item.id === arg ||
            item.label.toLowerCase() === arg ||
            item.shortLabel.toLowerCase() === arg
        );
        if (match) {
          setTheme(match.id as ThemeId);
          pushLines([
            commandEcho,
            {
              type: 'accent',
              content: `${t.terminal.themeSwitched} "${t.rail.themes[match.id]}".`,
            },
          ]);
        } else {
          pushLines([
            commandEcho,
            { type: 'error', content: t.terminal.themeUnknown },
          ]);
        }
        break;
      }

      case 'open': {
        if (!arg) {
          pushLines([
            commandEcho,
            { type: 'error', content: t.terminal.openUsage },
          ]);
          break;
        }
        if (arg === 'contact' || arg === 'resume') {
          openContact();
          pushLines([
            commandEcho,
            { type: 'accent', content: t.terminal.openContactOk },
          ]);
          break;
        }
        const proj = PROJECTS.find(
          (p) =>
            p.id === arg ||
            p.name.toLowerCase() === arg ||
            p.name.toLowerCase().replace(/[\s.-]/g, '') === arg.replace(/[\s.-]/g, '')
        );
        if (proj) {
          openProjectWindow(proj.id, proj.name);
          pushLines([
            commandEcho,
            { type: 'accent', content: `${t.terminal.openProjectOk} ${proj.name}.` },
          ]);
        } else {
          pushLines([
            commandEcho,
            { type: 'error', content: t.terminal.openNotFound },
          ]);
        }
        break;
      }

      default:
        pushLines([
          commandEcho,
          { type: 'error', content: t.terminal.unknownCmd },
        ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={`flex ${
        embedded ? 'h-[355px] sm:h-[385px]' : 'h-[390px] sm:h-[420px]'
      } flex-col font-mono text-xs sm:text-[13px]`}
      style={{ background: 'var(--terminal-bg)' }}
    >
      {/* Quick command pills */}
      <div
        className="flex flex-wrap items-center gap-1.5 border-b px-4 py-2.5"
        style={{ borderColor: 'var(--glass-border)' }}
      >
        <span
          className="me-1 text-[10px] uppercase tracking-wider"
          style={{ color: 'var(--text-muted)' }}
        >
          {t.terminal.runLabel}
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            dir="ltr"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
              inputRef.current?.focus();
            }}
            className="rounded-lg border px-2 py-0.5 text-[11px] transition-all hover:scale-105"
            style={{
              borderColor: 'var(--glass-border)',
              background: 'var(--glass-bg-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div
        ref={outputRef}
        className="flex-1 space-y-2.5 overflow-y-auto px-4 py-3.5 leading-relaxed text-start"
      >
        {lines.map((line) => (
          <pre
            key={line.id}
            dir={line.type === 'command' ? 'ltr' : undefined}
            className="whitespace-pre-wrap break-words font-mono"
            style={{
              color:
                line.type === 'command'
                  ? 'var(--text-primary)'
                  : line.type === 'accent'
                  ? 'var(--accent)'
                  : line.type === 'error'
                  ? '#fb7185'
                  : line.type === 'system'
                  ? 'var(--text-muted)'
                  : 'var(--text-secondary)',
              fontWeight: line.type === 'command' || line.type === 'accent' ? 600 : 400,
            }}
          >
            {line.content}
          </pre>
        ))}
      </div>

      {/* Prompt Input (LTR shell syntax preserved) */}
      <form
        dir="ltr"
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t px-4 py-3"
        style={{
          borderColor: 'var(--glass-border)',
          background: 'var(--glass-bg-subtle)',
        }}
      >
        <span className="shrink-0 font-semibold" style={{ color: 'var(--accent)' }}>
          <span className="hidden sm:inline">moein@light-os:</span>~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocusInput}
          spellCheck={false}
          autoComplete="off"
          placeholder={t.terminal.placeholder}
          aria-label="Terminal command input"
          className="w-full bg-transparent focus:outline-none"
          style={{ color: 'var(--text-primary)' }}
        />
      </form>
    </div>
  );
}
