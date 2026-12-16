import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { profileConfig, type HomeSectionId } from '../data/profile';
import { SocialIcons } from '../components/SocialIcons';
import { ProfileHeader } from '../components/ProfileHeader';
import { ResultsCarousel } from '../components/ResultsCarousel';
import { ActionButtons } from '../components/ActionButtons';
import { GoogleReviews } from '../components/GoogleReviews';
import { ProfileFooter } from '../components/ProfileFooter';

const HOME_SCROLL_KEY = 'renata_biolink_home_scroll_y';

function HeadlineSection() {
  const { eyebrow, lines } = profileConfig.headline;

  return (
    <motion.section
      aria-label="Apresentação"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 px-[22px] text-center"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white/85">
        {eyebrow}
      </p>
      <h1
        className="mt-2.5 font-bold tracking-[-0.025em] text-white"
        style={{
          fontSize: 'clamp(30px, 8.4vw, 35px)',
          lineHeight: 1.15,
        }}
      >
        {lines[0]}
        <br />
        {lines[1]}
      </h1>
    </motion.section>
  );
}

export function Home() {
  const [bgError, setBgError] = useState(false);

  // Restaura a posição de rolagem ao retornar das páginas internas
  useEffect(() => {
    const saved = sessionStorage.getItem(HOME_SCROLL_KEY);
    if (saved) {
      const y = Number(saved);
      if (!Number.isNaN(y) && y > 0) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        });
      }
    }

    const handleScroll = () => {
      sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const sectionComponents: Record<HomeSectionId, ReactNode> = {
    social: <SocialIcons key="social" />,
    profile: <ProfileHeader key="profile" />,
    headline: <HeadlineSection key="headline" />,
    results: <ResultsCarousel key="results" />,
    actions: <ActionButtons key="actions" />,
    reviews: <GoogleReviews key="reviews" />,
    footer: <ProfileFooter key="footer" />,
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-[var(--color-brown-deep)]">
      {/* Fundo fotográfico fixo preenchendo toda a janela (mobile e desktop) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--color-brown-deep)]"
      >
        {!bgError && (
          <img
            src={profileConfig.images.background}
            alt=""
            decoding="async"
            fetchPriority="high"
            onError={() => setBgError(true)}
            className="biolink-bg-photo h-full w-full object-cover"
            style={{ objectPosition: profileConfig.images.backgroundPosition }}
          />
        )}
      </motion.div>

      {/* Camada de escurecimento progressivo vertical sobre todo o conteúdo */}
      <div
        aria-hidden="true"
        className="biolink-bg-overlay pointer-events-none absolute inset-0 z-10"
      />

      {/* Coluna única centralizada (100% mobile, máx. 480px desktop) */}
      <main className="relative z-20 mx-auto w-full max-w-[480px]">
        {profileConfig.sectionOrder.map(
          (sectionId) => sectionComponents[sectionId],
        )}
      </main>
    </div>
  );
}
