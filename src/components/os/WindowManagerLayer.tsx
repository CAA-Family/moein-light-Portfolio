import { lazy, Suspense, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PROJECTS, type ProjectId } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useWindowManager } from '../../context/WindowManagerContext';
import { OSWindow } from './OSWindow';
import { TerminalApp } from './TerminalApp';

const QuickContactApp = lazy(() =>
  import('./QuickContactApp').then((m) => ({ default: m.QuickContactApp }))
);
const ProjectDetailApp = lazy(() =>
  import('./ProjectDetailApp').then((m) => ({ default: m.ProjectDetailApp }))
);

function WindowFallback() {
  return (
    <div
      className="flex h-48 items-center justify-center font-mono text-xs"
      style={{ color: 'var(--text-muted)' }}
    >
      Loading...
    </div>
  );
}

export function WindowManagerLayer() {
  const { windows, closeWindow, minimizeWindow, focusWindow, setWindowTab } =
    useWindowManager();
  const { t } = useLanguage();
  const constraintsRef = useRef<HTMLDivElement>(null);

  const visibleWindows = windows.filter((w) => !w.isMinimized);

  return (
    <div
      ref={constraintsRef}
      className="pointer-events-none fixed inset-3 sm:inset-6 z-40"
    >
      <AnimatePresence>
        {visibleWindows.map((win) => {
          let displayTitle = win.title;
          if (win.kind === 'contact') {
            displayTitle = t.contact.windowTitle;
          } else if (win.kind === 'project' && win.projectId) {
            const proj = PROJECTS.find((p) => p.id === win.projectId);
            if (proj) {
              const suffix =
                win.activeTab === 'source'
                  ? t.projects.sourceTabLabel
                  : t.projects.caseStudySuffix;
              displayTitle = `${proj.name} — ${suffix}`;
            }
          }

          return (
            <OSWindow
              key={win.id}
              win={win}
              displayTitle={displayTitle}
              constraintsRef={constraintsRef}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => minimizeWindow(win.id)}
              onFocus={() => focusWindow(win.id)}
              defaultWidthClass={
                win.kind === 'project'
                  ? 'w-[min(740px,calc(100vw-24px))]'
                  : win.kind === 'terminal'
                  ? 'w-[min(620px,calc(100vw-24px))]'
                  : 'w-[min(560px,calc(100vw-24px))]'
              }
            >
              <Suspense fallback={<WindowFallback />}>
                {win.kind === 'terminal' && <TerminalApp />}
                {win.kind === 'contact' && <QuickContactApp />}
                {win.kind === 'project' && win.projectId && (
                  <ProjectDetailApp
                    projectId={win.projectId as ProjectId}
                    activeTab={win.activeTab ?? 'overview'}
                    onTabChange={(tab) => setWindowTab(win.id, tab)}
                  />
                )}
              </Suspense>
            </OSWindow>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
