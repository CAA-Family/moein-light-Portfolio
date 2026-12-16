import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

export type WindowKind = 'terminal' | 'contact' | 'project';
export type ProjectWindowTab = 'overview' | 'source';

export interface OSWindowState {
  id: string;
  kind: WindowKind;
  title: string;
  subtitle?: string;
  projectId?: string;
  activeTab?: ProjectWindowTab;
  isMinimized: boolean;
  zIndex: number;
  offsetX: number;
  offsetY: number;
}

interface WindowManagerContextValue {
  windows: OSWindowState[];
  openTerminal: () => void;
  openContact: () => void;
  openProjectWindow: (
    projectId: string,
    projectName: string,
    initialTab?: ProjectWindowTab
  ) => void;
  setWindowTab: (id: string, tab: ProjectWindowTab) => void;
  toggleAppWindow: (kind: 'terminal' | 'contact') => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  getWindow: (id: string) => OSWindowState | undefined;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function WindowManagerProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<OSWindowState[]>([]);
  const zCounter = useRef(50);

  const nextZ = useCallback(() => {
    zCounter.current += 1;
    return zCounter.current;
  }, []);

  const focusWindow = useCallback(
    (id: string) => {
      const z = nextZ();
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, zIndex: z, isMinimized: false } : w))
      );
    },
    [nextZ]
  );

  const openOrFocus = useCallback(
    (spec: Omit<OSWindowState, 'isMinimized' | 'zIndex' | 'offsetX' | 'offsetY'>) => {
      const z = nextZ();
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === spec.id);
        if (existing) {
          return prev.map((w) =>
            w.id === spec.id
              ? {
                  ...w,
                  isMinimized: false,
                  zIndex: z,
                  activeTab: spec.activeTab ?? w.activeTab,
                  subtitle: spec.subtitle ?? w.subtitle,
                }
              : w
          );
        }
        const openCount = prev.filter((w) => !w.isMinimized).length;
        const cascade = (openCount % 4) * 24;
        return [
          ...prev,
          {
            ...spec,
            isMinimized: false,
            zIndex: z,
            offsetX: cascade - 12,
            offsetY: cascade - 12,
          },
        ];
      });
    },
    [nextZ]
  );

  const openTerminal = useCallback(() => {
    openOrFocus({
      id: 'terminal',
      kind: 'terminal',
      title: 'moein@light-os:~',
      subtitle: 'zsh',
    });
  }, [openOrFocus]);

  const openContact = useCallback(() => {
    openOrFocus({
      id: 'contact',
      kind: 'contact',
      title: 'Quick Contact & Resume',
      subtitle: 'connect.app',
    });
  }, [openOrFocus]);

  const openProjectWindow = useCallback(
    (
      projectId: string,
      projectName: string,
      initialTab: ProjectWindowTab = 'overview'
    ) => {
      openOrFocus({
        id: `project-${projectId}`,
        kind: 'project',
        title: `${projectName} — Case Study`,
        subtitle: initialTab === 'source' ? 'source.info' : 'architecture.md',
        projectId,
        activeTab: initialTab,
      });
    },
    [openOrFocus]
  );

  const setWindowTab = useCallback((id: string, tab: ProjectWindowTab) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              activeTab: tab,
              subtitle: tab === 'source' ? 'source.info' : 'architecture.md',
            }
          : w
      )
    );
  }, []);

  const toggleAppWindow = useCallback(
    (kind: 'terminal' | 'contact') => {
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === kind);
        if (!existing) {
          const z = nextZ();
          const openCount = prev.filter((w) => !w.isMinimized).length;
          const cascade = (openCount % 4) * 24;
          return [
            ...prev,
            kind === 'terminal'
              ? {
                  id: 'terminal',
                  kind: 'terminal',
                  title: 'moein@light-os:~',
                  subtitle: 'zsh',
                  isMinimized: false,
                  zIndex: z,
                  offsetX: cascade - 12,
                  offsetY: cascade - 12,
                }
              : {
                  id: 'contact',
                  kind: 'contact',
                  title: 'Quick Contact & Resume',
                  subtitle: 'connect.app',
                  isMinimized: false,
                  zIndex: z,
                  offsetX: cascade - 12,
                  offsetY: cascade - 12,
                },
          ];
        }
        if (existing.isMinimized) {
          const z = nextZ();
          return prev.map((w) =>
            w.id === kind ? { ...w, isMinimized: false, zIndex: z } : w
          );
        }
        // If already open and top-most, minimize it; otherwise focus it
        const maxZ = Math.max(...prev.filter((w) => !w.isMinimized).map((w) => w.zIndex), 0);
        if (existing.zIndex === maxZ) {
          return prev.map((w) => (w.id === kind ? { ...w, isMinimized: true } : w));
        }
        const z = nextZ();
        return prev.map((w) => (w.id === kind ? { ...w, zIndex: z } : w));
      });
    },
    [nextZ]
  );

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const restoreWindow = useCallback(
    (id: string) => {
      const z = nextZ();
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, isMinimized: false, zIndex: z } : w))
      );
    },
    [nextZ]
  );

  const getWindow = useCallback(
    (id: string) => windows.find((w) => w.id === id),
    [windows]
  );

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        openTerminal,
        openContact,
        openProjectWindow,
        setWindowTab,
        toggleAppWindow,
        closeWindow,
        minimizeWindow,
        restoreWindow,
        focusWindow,
        getWindow,
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) throw new Error('useWindowManager must be used inside WindowManagerProvider');
  return ctx;
}
