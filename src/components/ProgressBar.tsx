import { motion } from 'framer-motion';

interface ProgressBarProps {
  /** Valor entre 0 e 100 */
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-[3px] w-full overflow-hidden rounded-full bg-white/15"
    >
      <motion.div
        className="h-full rounded-full bg-[var(--color-rose-burnt)]"
        initial={false}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
