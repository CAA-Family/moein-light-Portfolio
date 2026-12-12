import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  Clock,
  Cpu,
  FileCode2,
  FileUser,
  FolderKanban,
  Palette,
  Terminal,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useWindowManager } from '../../context/WindowManagerContext';

interface DockAppProps {
  mouseX: MotionValue<number>;
  label: string;
  sublabel?: string;
  gradientClass: string;
  isActive?: boolean;
  isMinimized?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function DockAppButton({
  mouseX,
  label,
  sublabel,
  gradientClass,
  isActive = false,
  isMinimized = false,
  onClick,
  children,
}: DockAppProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-125, 0, 125], [46, 62, 46]);
  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 230, damping: 18 });

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-12 whitespace-nowrap rounded-xl border border-white/20 px-2.5 py-1 text-center shadow-xl backdrop-blur-xl"
            style={{
              background: 'var(--tooltip-bg)',
              color: 'var(--tooltip-text)',
            }}
          >
            <span className="block font-mono text-[11px] font-semibold leading-tight">
              {label}
            </span>
            {sublabel && (
              <span className="block font-mono text-[9px] opacity-75">
                {sublabel}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileTap={{ scale: 0.9 }}
        aria-label={label}
        className={`relative flex items-center justify-center rounded-[15px] border border-white/35 bg-gradient-to-br text-white shadow-lg transition-shadow hover:shadow-xl ${gradientClass}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0.5 top-0.5 h-[42%] rounded-t-[13px] bg-gradient-to-b from-white/40 to-transparent"
        />
        <span className="relative z-10 drop-shadow-sm">{children}</span>
      </motion.button>

      <span
        className={`mt-1 h-1.5 w-1.5 rounded-full transition-all duration-300 ${
          isActive
            ? 'bg-[var(--accent)] opacity-100 shadow-[0_0_8px_var(--accent)]'
            : isMinimized
            ? 'bg-white/70 opacity-100'
            : 'opacity-0'
        }`}
      />
    </div>
  );
}

export function FloatingDock() {
  const mouseX = useMotionValue(Infinity);
  const { cycleTheme, theme } = useTheme();
  const { t } = useLanguage();
  const { windows, toggleAppWindow, restoreWindow, minimizeWindow } = useWindowManager();

  const terminalWin = windows.find((w) => w.id === 'terminal');
  const contactWin = windows.find((w) => w.id === 'contact');
  const projectWindows = windows.filter((w) => w.kind === 'project');

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pointer-events-none fixed bottom-4 sm:bottom-5 inset-x-0 z-50 flex justify-center px-3">
      <motion.nav
        dir="ltr"
        aria-label="macOS Glass App Dock"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 24 }}
        className="glass-dock-surface pointer-events-auto flex items-end gap-2 sm:gap-2.5 px-3 sm:px-4 pt-2.5 pb-1.5 shadow-2xl"
      >
        <DockAppButton
          mouseX={mouseX}
          label={t.dock.projectsLabel}
          sublabel={t.dock.projectsSub}
          gradientClass="from-sky-400 via-blue-500 to-indigo-600"
          onClick={() => scrollTo('projects')}
        >
          <FolderKanban className="h-5 w-5" />
        </DockAppButton>

        <DockAppButton
          mouseX={mouseX}
          label={t.dock.terminalLabel}
          sublabel={t.dock.terminalSub}
          gradientClass="from-slate-700 via-indigo-900 to-purple-900"
          isActive={Boolean(terminalWin && !terminalWin.isMinimized)}
          isMinimized={Boolean(terminalWin?.isMinimized)}
          onClick={() => toggleAppWindow('terminal')}
        >
          <Terminal className="h-5 w-5 text-emerald-300" />
        </DockAppButton>

        <DockAppButton
          mouseX={mouseX}
          label={t.dock.skillsLabel}
          sublabel={t.dock.skillsSub}
          gradientClass="from-fuchsia-500 via-purple-500 to-violet-700"
          onClick={() => scrollTo('skills')}
        >
          <Cpu className="h-5 w-5" />
        </DockAppButton>

        <DockAppButton
          mouseX={mouseX}
          label={t.dock.timelineLabel}
          sublabel={t.dock.timelineSub}
          gradientClass="from-amber-400 via-orange-500 to-rose-500"
          onClick={() => scrollTo('timeline')}
        >
          <Clock className="h-5 w-5" />
        </DockAppButton>

        <DockAppButton
          mouseX={mouseX}
          label={t.dock.contactLabel}
          sublabel={t.dock.contactSub}
          gradientClass="from-emerald-400 via-teal-500 to-cyan-600"
          isActive={Boolean(contactWin && !contactWin.isMinimized)}
          isMinimized={Boolean(contactWin?.isMinimized)}
          onClick={() => toggleAppWindow('contact')}
        >
          <FileUser className="h-5 w-5" />
        </DockAppButton>

        <DockAppButton
          mouseX={mouseX}
          label={t.dock.themeLabel}
          sublabel={`${t.dock.themeSubPrefix}: ${t.rail.themes[theme]}`}
          gradientClass="from-rose-400 via-fuchsia-500 to-sky-500"
          onClick={cycleTheme}
        >
          <Palette className="h-5 w-5" />
        </DockAppButton>

        <AnimatePresence>
          {projectWindows.length > 0 && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="flex items-end gap-2 sm:gap-2.5 overflow-visible"
            >
              <div
                className="mb-3 h-8 w-px"
                style={{ background: 'var(--glass-border-strong)' }}
              />
              {projectWindows.map((win) => (
                <DockAppButton
                  key={win.id}
                  mouseX={mouseX}
                  label={win.title}
                  sublabel={win.isMinimized ? t.dock.restoreHint : t.dock.openHint}
                  gradientClass="from-orange-400 via-pink-500 to-purple-600"
                  isActive={!win.isMinimized}
                  isMinimized={win.isMinimized}
                  onClick={() =>
                    win.isMinimized ? restoreWindow(win.id) : minimizeWindow(win.id)
                  }
                >
                  <FileCode2 className="h-5 w-5" />
                </DockAppButton>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
