import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070B]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-cyanGlow/50 bg-electric/15 shadow-[0_0_45px_-6px_rgba(0,217,255,0.65)]"
            >
              <span className="font-display text-lg font-bold tracking-[0.16em] text-white">
                RM
              </span>
            </motion.div>

            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-cyanGlow/90">
              Initializing Portfolio
            </p>

            <div className="mt-4 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-electric to-cyanGlow"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
