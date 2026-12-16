import { motion } from 'framer-motion';
import { profileConfig } from '../data/profile';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M9.5 8.8c-.2-.5-.4-.5-.7-.5h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 4.9 4.3 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.3-.1-.1-.2-.2-.5-.3l-1.8-.9c-.2-.1-.4-.2-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.7-1.7Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
      <path d="m4.2 6.8 7.8 5.8 7.8-5.8" />
    </svg>
  );
}

export function SocialIcons() {
  const { instagramUrl, defaultWhatsappMessage, email } = profileConfig.contact;
  const whatsappUrl = buildWhatsappUrl(defaultWhatsappMessage);
  const hasEmail = Boolean(email && email.trim().length > 0);

  return (
    <motion.nav
      aria-label="Redes sociais e contato"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-center gap-3 pt-[calc(24px+env(safe-area-inset-top))]"
    >
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram da Dra. Renata de Simas"
        onClick={() => trackEvent('click_instagram', { source: 'top_bar' })}
        className="flex h-[39px] w-[39px] items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-[6px] transition-all duration-150 hover:bg-white/25 active:scale-95"
      >
        <InstagramIcon />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp"
        onClick={() => trackEvent('click_whatsapp', { source: 'top_bar' })}
        className="flex h-[39px] w-[39px] items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-[6px] transition-all duration-150 hover:bg-white/25 active:scale-95"
      >
        <WhatsappIcon />
      </a>

      {hasEmail && (
        <a
          href={`mailto:${email.trim()}`}
          aria-label="Enviar e-mail"
          onClick={() => trackEvent('click_email', { source: 'top_bar' })}
          className="flex h-[39px] w-[39px] items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-[6px] transition-all duration-150 hover:bg-white/25 active:scale-95"
        >
          <EmailIcon />
        </a>
      )}
    </motion.nav>
  );
}
