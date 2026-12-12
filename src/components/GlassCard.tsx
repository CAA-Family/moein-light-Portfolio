import React, { useCallback, useRef } from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
}

export function GlassCard({
  children,
  className = '',
  spotlight = true,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (spotlight && cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        cardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        cardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      }
      onMouseMove?.(e);
    },
    [spotlight, onMouseMove]
  );

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (spotlight && cardRef.current) {
        cardRef.current.style.setProperty('--card-hover', '1');
      }
      onMouseEnter?.(e);
    },
    [spotlight, onMouseEnter]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (spotlight && cardRef.current) {
        cardRef.current.style.setProperty('--card-hover', '0');
      }
      onMouseLeave?.(e);
    },
    [spotlight, onMouseLeave]
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`glass-panel shadow-2xl rounded-[22px] ${
        spotlight ? 'glass-spotlight-card' : ''
      } ${className}`}
      {...rest}
    >
      <div className="relative z-[1] h-full w-full">{children}</div>
    </div>
  );
}
