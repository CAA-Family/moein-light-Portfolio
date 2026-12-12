import { useEffect, useRef, useState } from 'react';

const CLICKABLE_SELECTOR = 'a, button, [role="button"], input[type="submit"], summary';

export function CursorSpotlight() {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const blobRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return;

    const blob = blobRef.current;
    const dot = dotRef.current;
    if (!blob || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let blobX = -100;
    let blobY = -100;
    let angle = 0;
    let currentStretch = 0;
    let currentSquash = 0;
    let hoverScale = 1;
    let isHoveringClickable = false;
    let isVisible = false;
    let lastTime = performance.now();

    const setVisibility = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      const opacity = visible ? '1' : '0';
      blob.style.opacity = opacity;
      dot.style.opacity = opacity;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        blobX = mouseX;
        blobY = mouseY;
        setVisibility(true);
      }

      const target = e.target as Element | null;
      isHoveringClickable = Boolean(target?.closest(CLICKABLE_SELECTOR));
    };

    const handleMouseLeave = () => {
      isHoveringClickable = false;
      setVisibility(false);
    };

    const handleMouseEnter = () => {
      if (mouseX > -50 && mouseY > -50) {
        setVisibility(true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let rafId = 0;

    const animate = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      // Frame-rate-normalized lerp (~0.15 at 60fps)
      const frameScale = dt / 16.6667;
      const lerp = 1 - Math.pow(1 - 0.15, frameScale);

      // Velocity / delta between mouse and outer blob
      const vx = mouseX - blobX;
      const vy = mouseY - blobY;

      blobX += vx * lerp;
      blobY += vy * lerp;

      const speed = Math.hypot(vx, vy);

      // Update direction angle only while meaningfully moving to avoid rest jitter
      if (speed > 0.4) {
        angle = Math.atan2(vy, vx);
      }

      // Velocity-based capsule squash & stretch (max scaleX ~ 1.6, min scaleY ~ 0.75)
      const targetStretch = Math.min(speed * 0.0115, 0.6);
      const targetSquash = Math.min(speed * 0.0048, 0.25);

      const deformLerp = 1 - Math.pow(1 - 0.24, frameScale);
      currentStretch += (targetStretch - currentStretch) * deformLerp;
      currentSquash += (targetSquash - currentSquash) * deformLerp;

      // Smooth 1.3x tactile scale when hovering clickable elements
      const targetHoverScale = isHoveringClickable ? 1.3 : 1;
      const hoverLerp = 1 - Math.pow(1 - 0.18, frameScale);
      hoverScale += (targetHoverScale - hoverScale) * hoverLerp;

      const scaleX = (1 + currentStretch) * hoverScale;
      const scaleY = (1 - currentSquash) * hoverScale;

      // Outer 40x40 blob: translate3d centered (-20px) + rotate + elastic squash & stretch
      blob.style.transform = `translate3d(${(blobX - 20).toFixed(2)}px, ${(blobY - 20).toFixed(2)}px, 0) rotate(${angle.toFixed(4)}rad) scaleX(${scaleX.toFixed(4)}) scaleY(${scaleY.toFixed(4)})`;

      // Inner 8x8 dot: exact mouse tracking (-4px) with near-zero lag
      dot.style.transform = `translate3d(${(mouseX - 4).toFixed(2)}px, ${(mouseY - 4).toFixed(2)}px, 0)`;

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <>
      {/* Outer 40x40 Elastic Difference Blob */}
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-10 w-10 rounded-full border border-white/80 bg-white mix-blend-difference will-change-transform transition-opacity duration-200"
        style={{
          opacity: 0,
          transformOrigin: 'center center',
        }}
      />

      {/* Inner 8x8 Exact-Tracking Difference Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-white mix-blend-difference will-change-transform transition-opacity duration-150"
        style={{
          opacity: 0,
          transformOrigin: 'center center',
        }}
      />
    </>
  );
}
