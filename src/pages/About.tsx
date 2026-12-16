import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profileConfig } from '../data/profile';
import { BackButton } from '../components/BackButton';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function About() {
  const { identity, images, about, contact } = profileConfig;
  const { credentials } = about;
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const whatsappUrl = buildWhatsappUrl(contact.aboutWhatsappMessage);

  const hasMetrics =
    Boolean(credentials.yearsExperience?.trim()) ||
    Boolean(credentials.patientsCount?.trim());

  const hasEducation = Boolean(credentials.education?.length);
  const hasSpecializations = Boolean(credentials.specializations?.length);
  const hasRecognitions = Boolean(credentials.recognitions?.length);
  const hasMentoringExp = Boolean(credentials.mentoringExperience?.trim());
  const hasAnyCredentials =
    hasMetrics ||
    hasEducation ||
    hasSpecializations ||
    hasRecognitions ||
    hasMentoringExp;

  return (
    <div className="internal-page-bg relative min-h-dvh w-full overflow-x-clip text-white">
      <div className="mx-auto w-full max-w-[480px] px-[22px] pt-[calc(20px+env(safe-area-inset-top))] pb-[calc(44px+env(safe-area-inset-bottom))]">
        {/* 1. Botão de voltar */}
        <header className="flex items-center">
          <BackButton ariaLabel="Voltar para a página principal" />
        </header>

        <main className="mt-6">
          {/* 2. Fotografia profissional de destaque */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[22px] bg-[#36271F]"
          >
            {!imageError ? (
              <img
                src={images.about}
                alt={`Retrato profissional de ${identity.displayName}`}
                width={720}
                height={774}
                loading="eager"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
                style={{ objectPosition: images.aboutPosition }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#49362B] to-[#211711]">
                <span className="font-serif-editorial text-5xl font-medium tracking-[0.14em] text-[#FAF6EF]/70">
                  RS
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#211711]/85 via-[#211711]/25 to-transparent"
            />
          </motion.div>

          {/* 3. Frase de posicionamento */}
          <motion.blockquote
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif-editorial mt-7 text-[25px] font-medium italic leading-[1.3] text-[#FAF6EF]"
          >
            &ldquo;{about.quote}&rdquo;
          </motion.blockquote>

          {/* 4. Nome e identificação profissional */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 border-b border-white/12 pb-5"
          >
            <h1 className="text-[14px] font-bold uppercase tracking-[1px] text-white">
              {identity.name}
            </h1>
            <p className="mt-1 text-[11.5px] font-normal uppercase tracking-[0.8px] text-white/75">
              {identity.specialty}
            </p>
            {identity.registration.trim().length > 0 && (
              <p className="mt-0.5 text-[11px] font-normal uppercase tracking-[0.6px] text-white/65">
                {identity.registration}
              </p>
            )}
          </motion.div>

          {/* 5. Breve apresentação */}
          <motion.section
            aria-label="Apresentação profissional"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 space-y-4 text-[14.5px] font-normal leading-[1.68] text-white/85"
          >
            {about.bioParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.section>

          {/* 6. Diferenciais profissionais */}
          <motion.section
            aria-labelledby="differentials-heading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8"
          >
            <h2
              id="differentials-heading"
              className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[var(--color-rose-burnt)]"
            >
              {about.differentialsTitle}
            </h2>

            <ul className="mt-3.5 divide-y divide-white/10 rounded-[18px] border border-white/12 bg-white/[0.04] px-4">
              {about.differentials.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-3.5 text-[14px] font-medium text-white/90"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-rose-burnt)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Estrutura futura para credenciais — exibida apenas quando houver dados confirmados */}
          {hasAnyCredentials && (
            <section
              aria-label="Trajetória e formação"
              className="mt-8 space-y-5"
            >
              {hasMetrics && (
                <div className="grid grid-cols-2 gap-3">
                  {credentials.yearsExperience?.trim() && (
                    <div className="rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                      <p className="font-serif-editorial text-[28px] font-semibold leading-none text-white">
                        {credentials.yearsExperience}
                      </p>
                      <p className="mt-1.5 text-[11px] uppercase tracking-[0.8px] text-white/65">
                        Anos de experiência
                      </p>
                    </div>
                  )}
                  {credentials.patientsCount?.trim() && (
                    <div className="rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                      <p className="font-serif-editorial text-[28px] font-semibold leading-none text-white">
                        {credentials.patientsCount}
                      </p>
                      <p className="mt-1.5 text-[11px] uppercase tracking-[0.8px] text-white/65">
                        Pacientes atendidos
                      </p>
                    </div>
                  )}
                </div>
              )}

              {hasEducation && (
                <div className="rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[1.4px] text-[var(--color-rose-burnt)]">
                    FORMAÇÃO
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-white/85">
                    {credentials.education?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {hasSpecializations && (
                <div className="rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[1.4px] text-[var(--color-rose-burnt)]">
                    ESPECIALIZAÇÕES
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-white/85">
                    {credentials.specializations?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {hasRecognitions && (
                <div className="rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[1.4px] text-[var(--color-rose-burnt)]">
                    RECONHECIMENTOS
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-white/85">
                    {credentials.recognitions?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {hasMentoringExp && (
                <div className="rounded-[16px] border border-white/12 bg-white/[0.04] p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[1.4px] text-[var(--color-rose-burnt)]">
                    DOCÊNCIA E MENTORIA
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-white/85">
                    {credentials.mentoringExperience}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* 7. Botão de agendamento */}
          <div className="mt-9">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', { source: 'about_cta' })
              }
              className="flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-rose-burnt)] px-6 py-3.5 text-center text-[12px] font-bold uppercase tracking-[1px] text-white transition-all duration-150 hover:bg-[var(--color-rose-burnt-hover)] active:scale-[0.98]"
            >
              {about.ctaLabel}
            </a>
          </div>
        </main>
      </div>
    </div>
  );
}
