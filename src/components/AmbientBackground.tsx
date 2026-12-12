import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 24,
    restDelta: 0.001,
  });

  // Smooth scroll-linked parallax trajectories for vivid mesh orbs
  const orb1Y = useTransform(smoothProgress, [0, 1], ['-5%', '22%']);
  const orb1X = useTransform(smoothProgress, [0, 1], ['-4%', '10%']);

  const orb2Y = useTransform(smoothProgress, [0, 1], ['6%', '-18%']);
  const orb2X = useTransform(smoothProgress, [0, 1], ['4%', '-12%']);

  const orb3Y = useTransform(smoothProgress, [0, 1], ['18%', '-14%']);
  const orb3X = useTransform(smoothProgress, [0, 1], ['-6%', '12%']);

  const orb4Y = useTransform(smoothProgress, [0, 1], ['-8%', '16%']);
  const orb4X = useTransform(smoothProgress, [0, 1], ['6%', '-8%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-[background] duration-700"
      style={{ background: 'var(--bg-gradient)' }}
    >
      {/* Top atmospheric luminous wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% -12%, rgba(255, 255, 255, 0.14), transparent 72%)',
        }}
      />

      {/* Orb 1 — Warm Sunset Orange / Primary (top-left) */}
      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute -top-[14%] -left-[8%] h-[60vw] max-h-[740px] min-h-[380px] w-[60vw] max-w-[740px] min-w-[380px]"
      >
        <div
          className="ambient-orb animate-orb-a h-full w-full rounded-full blur-[110px] sm:blur-[135px]"
          style={{
            background: 'radial-gradient(circle at 42% 42%, var(--orb-1) 0%, transparent 68%)',
            opacity: 'var(--orb-opacity-1)',
          }}
        />
      </motion.div>

      {/* Orb 2 — Vivid Magenta / Violet (center-right) */}
      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute top-[12%] -right-[10%] h-[64vw] max-h-[820px] min-h-[400px] w-[64vw] max-w-[820px] min-w-[400px]"
      >
        <div
          className="ambient-orb animate-orb-b h-full w-full rounded-full blur-[115px] sm:blur-[145px]"
          style={{
            background: 'radial-gradient(circle at 52% 48%, var(--orb-2) 0%, transparent 68%)',
            opacity: 'var(--orb-opacity-2)',
          }}
        />
      </motion.div>

      {/* Orb 3 — Luminous Sky Blue (bottom-left / center) */}
      <motion.div
        style={{ x: orb3X, y: orb3Y }}
        className="absolute -bottom-[16%] left-[12%] h-[60vw] max-h-[760px] min-h-[380px] w-[64vw] max-w-[820px] min-w-[380px]"
      >
        <div
          className="ambient-orb animate-orb-c h-full w-full rounded-full blur-[115px] sm:blur-[140px]"
          style={{
            background: 'radial-gradient(circle at 50% 50%, var(--orb-3) 0%, transparent 70%)',
            opacity: 'var(--orb-opacity-3)',
          }}
        />
      </motion.div>

      {/* Orb 4 — Soft Mid-Hero Sunset Bridge Glow so the center never feels flat */}
      <motion.div
        style={{ x: orb4X, y: orb4Y }}
        className="absolute top-[36%] left-[26%] h-[42vw] max-h-[520px] min-h-[260px] w-[42vw] max-w-[520px] min-w-[260px]"
      >
        <div
          className="ambient-orb animate-orb-b h-full w-full rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, var(--orb-1) 0%, var(--orb-2) 55%, transparent 75%)',
            opacity: 0.32,
          }}
        />
      </motion.div>

      {/* Subtle fine grain */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
