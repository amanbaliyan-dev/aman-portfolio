import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-white dark:bg-ink-950"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.span
              className="grid h-14 w-14 place-items-center rounded-2xl text-white font-bold text-xl"
              style={{ background: 'linear-gradient(135deg,#3a5cff,#7c3aed)' }}
              animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >A</motion.span>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg,#3a5cff,#7c3aed,#22d3ee)' }}
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </div>
            <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Initializing…</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
