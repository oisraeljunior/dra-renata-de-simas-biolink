import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profileConfig } from '../data/profile';
import { trackEvent } from '../utils/analytics';

export function ActionButtons() {
  return (
    <section aria-label="Ações principais" className="mt-6 px-[22px]">
      <div className="flex flex-col gap-[14px]">
        {profileConfig.actionButtons.map((button, index) => {
          const isPrimary = button.variant === 'primary';

          return (
            <motion.div
              key={button.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.26 + index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={button.to}
                onClick={() =>
                  trackEvent(button.trackingEvent, { source: 'home_actions' })
                }
                className={
                  isPrimary
                    ? 'flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-rose-burnt)] px-6 py-3.5 text-center text-[12px] font-bold uppercase leading-[1.35] tracking-[1px] text-white transition-all duration-150 hover:bg-[var(--color-rose-burnt-hover)] active:scale-[0.98] active:brightness-95'
                    : 'flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-off-white)] px-6 py-3.5 text-center text-[12px] font-bold uppercase leading-[1.35] tracking-[1px] text-[var(--color-brown-text)] transition-all duration-150 hover:bg-[var(--color-off-white-hover)] active:scale-[0.98] active:brightness-95'
                }
              >
                {button.label}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
