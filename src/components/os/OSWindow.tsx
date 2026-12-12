import React, { useState } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { OSWindowState } from '../../context/WindowManagerContext';

interface OSWindowProps {
  win: OSWindowState;
  displayTitle: string;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  defaultWidthClass?: string;
  children: React.ReactNode;
}

export function OSWindow({
  win,
  displayTitle,
  constraintsRef,
  onClose,
  onMinimize,
  onFocus,
  defaultWidthClass = 'w-[min(640px,calc(100vw-24px))]',
  children,
}: OSWindowProps) {
  const dragControls = useDragControls();
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.08}
      dragConstraints={constraintsRef}
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 36 }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      onPointerDown={onFocus}
      style={{
        zIndex: win.zIndex,
        marginLeft: typeof window !== 'undefined' && window.innerWidth >= 640 ? win.offsetX : 0,
        marginTop: typeof window !== 'undefined' && window.innerWidth >= 640 ? win.offsetY : 0,
      }}
      className={`pointer-events-auto fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col overflow-hidden glass-window-surface shadow-2xl transition-[width,max-height] duration-300 ${
        expanded
          ? 'w-[min(860px,calc(100vw-24px))] max-h-[82vh]'
          : `${defaultWidthClass} max-h-[76vh]`
      }`}
      role="dialog"
      aria-label={displayTitle}
    >
      {/* Draggable macOS-style Frosted Title Bar */}
      <div
        onPointerDown={(e) => {
          onFocus();
          dragControls.start(e);
        }}
        className="flex select-none items-center justify-between border-b px-4 py-3 cursor-grab active:cursor-grabbing"
        style={{
          borderColor: 'var(--glass-border)',
          background: 'var(--glass-bg-subtle)',
        }}
      >
        <div
          className="group flex items-center gap-2"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${displayTitle}`}
            title="Close"
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F56] text-[#4D0000] shadow-sm transition-transform hover:scale-110 focus:outline-none"
          >
            <X
              className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100"
              strokeWidth={3}
            />
          </button>
          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${displayTitle}`}
            title="Minimize"
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FFBD2E] text-[#5C3D00] shadow-sm transition-transform hover:scale-110 focus:outline-none"
          >
            <Minus
              className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100"
              strokeWidth={3}
            />
          </button>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Restore window size' : 'Expand window size'}
            title={expanded ? 'Compact' : 'Expand'}
            className="hidden sm:flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#27C93F] text-[#004D0F] shadow-sm transition-transform hover:scale-110 focus:outline-none"
          >
            {expanded ? (
              <Minimize2
                className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100"
                strokeWidth={3}
              />
            ) : (
              <Maximize2
                className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100"
                strokeWidth={3}
              />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-hidden px-3">
          <span
            className="truncate font-mono text-xs font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {displayTitle}
          </span>
          {win.subtitle && (
            <span
              className="hidden sm:inline-block rounded-md border px-1.5 py-0.5 font-mono text-[10px]"
              style={{
                borderColor: 'var(--glass-border)',
                background: 'var(--glass-bg-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {win.subtitle}
            </span>
          )}
        </div>

        <div
          className="w-12 text-end font-mono text-[10px]"
          style={{ color: 'var(--text-muted)' }}
        >
          {t.contact.dragHint}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">{children}</div>
    </motion.div>
  );
}
