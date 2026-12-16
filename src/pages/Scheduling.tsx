import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profileConfig } from '../data/profile';
import { BackButton } from '../components/BackButton';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function Scheduling() {
  const { title, description, buttonLabel, backLabel, autoRedirectMs } =
    profileConfig.scheduling;
  const whatsappUrl = buildWhatsappUrl(
    profileConfig.contact.schedulingWhatsappMessage,
  );
  const [redirectTriggered, setRedirectTriggered] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const timer = window.setTimeout(() => {
      setRedirectTriggered(true);
      trackEvent('click_whatsapp', { source: 'scheduling_auto_redirect' });
      // Redirecionamento seguro compatível com navegadores internos (Instagram iOS/Android)
      window.location.assign(whatsappUrl);
    }, autoRedirectMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [autoRedirectMs, whatsappUrl]);

  return (
    <div className="internal-page-bg relative min-h-dvh w-full overflow-x-clip text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-[22px] pt-[calc(20px+env(safe-area-inset-top))] pb-[calc(32px+env(safe-area-inset-bottom))]">
        <header className="flex items-center">
          <BackButton ariaLabel="Voltar para a página principal" />
        </header>

        <main className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
              ATENDIMENTO PERSONALIZADO
            </p>

            <h1 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white">
              {title}
            </h1>

            <p className="mx-auto mt-3.5 max-w-[320px] text-[14.5px] font-normal leading-[1.6] text-white/80">
              {description}
            </p>

            {/* Indicador discreto de redirecionamento */}
            <div className="mx-auto mt-6 h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full bg-[var(--color-rose-burnt)]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: autoRedirectMs / 1000,
                  ease: 'easeInOut',
                }}
              />
            </div>

            <div className="mt-8 flex flex-col gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('click_whatsapp', { source: 'scheduling_manual' })
                }
                className="flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-off-white)] px-6 py-3.5 text-center text-[12px] font-bold uppercase tracking-[1px] text-[var(--color-brown-text)] transition-all duration-150 hover:bg-[var(--color-off-white-hover)] active:scale-[0.98]"
              >
                {buttonLabel}
              </a>

              <Link
                to="/"
                className="py-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
              >
                {backLabel}
              </Link>
            </div>

            {redirectTriggered && (
              <p className="mt-4 text-[12px] text-white/55">
                Caso o aplicativo não abra automaticamente, toque em abrir
                WhatsApp acima.
              </p>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
