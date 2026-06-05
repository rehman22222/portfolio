import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function PreLoader({ onComplete }) {
  const [leaving, setLeaving] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const hold = prefersReducedMotion ? 80 : 360;
    const exitTimer = window.setTimeout(() => {
      setLeaving(true);
      window.setTimeout(onComplete, prefersReducedMotion ? 80 : 220);
    }, hold);

    return () => window.clearTimeout(exitTimer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed inset-0 z-[10000] grid place-items-center bg-ion text-obsidian"
        >
          <div className="w-full min-w-[240px] max-w-xs px-6">
            <div className="mb-4 flex items-center justify-between font-mono text-sm">
              <span>Abdul Rehman</span>
              <span>Portfolio</span>
            </div>
            <div className="h-px overflow-hidden bg-obsidian/18">
              <motion.div
                className="h-full bg-obsidian"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.34, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
