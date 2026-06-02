import { motion } from 'framer-motion';

/**
 * AI-inspired hero background:
 * - Grid overlay
 * - Soft animated gradient blobs
 * - Floating SVG "neural" lines + nodes
 */
export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Grid */}
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [background-size:42px_42px] opacity-60 mask-fade-b" />

      {/* Blobs */}
      <motion.div
        className="absolute -top-20 -left-20 h-[480px] w-[480px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle at center, rgba(91,128,255,.55), transparent 60%)' }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 right-[-120px] h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle at center, rgba(124,58,237,.5), transparent 60%)' }}
        animate={{ x: [0, -30, 30, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-160px] left-1/3 h-[460px] w-[460px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle at center, rgba(34,211,238,.35), transparent 60%)' }}
        animate={{ x: [0, 50, -10, 0], y: [0, -10, -40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Neural mesh */}
      <svg className="absolute inset-0 h-full w-full opacity-[.45] dark:opacity-[.55]" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="line" x1="0" x2="1">
            <stop offset="0" stopColor="#5b80ff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7c3aed" stopOpacity=".6" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          'M 0 200 Q 300 100 600 250 T 1200 180',
          'M 0 420 Q 300 360 600 480 T 1200 400',
          'M 0 620 Q 300 540 600 660 T 1200 580',
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="url(#line)"
            strokeWidth="1.2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2 + i * 0.4, delay: i * 0.2, ease: 'easeOut' }}
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = (i * 97) % 1200;
          const cy = (i * 53) % 800;
          return (
            <motion.circle
              key={`n${i}`}
              cx={cx}
              cy={cy}
              r="2.4"
              fill="#8aa9ff"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0.2, 0.9] }}
              transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.15 }}
            />
          );
        })}
      </svg>

      {/* Noise */}
      <div className="absolute inset-0 bg-noise opacity-[.05] mix-blend-overlay" />
    </div>
  );
}
