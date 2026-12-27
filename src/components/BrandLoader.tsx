import { motion } from 'framer-motion';
import { SkLogo } from './SkLogo';

export function BrandLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-primary)] gap-4"
      aria-label="Loading SK portfolio"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <SkLogo size={64} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.25 }}
        className="flex flex-col items-center gap-1"
      >
        <span className="font-display text-[13px] font-semibold tracking-[0.22em] text-[var(--text-primary)]">
          SK
        </span>
        <span className="text-[12px] text-[var(--text-tertiary)]">
          Kiruthikkumar S
        </span>
      </motion.div>
    </motion.div>
  );
}
