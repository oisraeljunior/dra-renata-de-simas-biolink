import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  buildProcedureWhatsappMessage,
  procedures,
  resultsSectionConfig,
  type ProcedureItem,
} from '../data/procedures';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

function ProcedureCard({ procedure }: { procedure: ProcedureItem }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const whatsappUrl = buildWhatsappUrl(buildProcedureWhatsappMessage(procedure));

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver mais sobre ${procedure.name} no WhatsApp`}
      onClick={() => trackEvent('click_result', { source: 'results_carousel' })}
      className="group block w-[154px] shrink-0 snap-start transition-transform duration-150 active:scale-[0.98]"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[14px] border border-white/10 bg-[#2C1F18]">
        {/* Placeholder editorial neutro exibido apenas enquanto a fotografia real não estiver presente */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#3D2C22] via-[#2C1F18] to-[#1D140F] px-3 text-center"
        >
          <div className="pointer-events-none absolute inset-y-4 left-1/2 w-px bg-white/10" />
          <span className="font-serif-editorial text-[22px] font-medium tracking-[0.14em] text-[#DCC6B9]/45">
            RS
          </span>
          <span className="mt-2 text-[9px] font-medium uppercase tracking-[1.6px] text-white/35">
            Antes · Depois
          </span>
        </div>

        {!failed && (
          <img
            src={procedure.image}
            alt={procedure.alt}
            width={320}
            height={320}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`relative z-10 h-full w-full object-cover transition-all duration-300 group-hover:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              objectPosition: procedure.objectPosition ?? 'center',
            }}
          />
        )}
      </div>

      <p className="font-serif-editorial mt-2.5 text-center text-[17px] font-semibold leading-[1.2] tracking-[0.01em] text-white">
        {procedure.name}
      </p>
    </a>
  );
}

export function ResultsCarousel() {
  return (
    <motion.section
      aria-labelledby="results-heading"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="mt-7"
    >
      <h2
        id="results-heading"
        className="mb-3 px-[22px] text-[11px] font-semibold uppercase tracking-[1.5px] text-white/80"
      >
        {resultsSectionConfig.title}
      </h2>

      <div
        role="region"
        aria-label="Carrossel de resultados de procedimentos"
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-[22px] scroll-pl-[22px] pb-1 md:[mask-image:linear-gradient(to_right,black_0%,black_88%,transparent_100%)]"
      >
        {procedures.map((procedure) => (
          <ProcedureCard key={procedure.id} procedure={procedure} />
        ))}
      </div>
    </motion.section>
  );
}
