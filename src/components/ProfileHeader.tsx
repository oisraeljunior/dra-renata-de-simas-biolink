import { useState } from 'react';
import { motion } from 'framer-motion';
import { profileConfig } from '../data/profile';

export function ProfileHeader() {
  const { name, specialty, registration, displayName } = profileConfig.identity;
  const { profile, profilePosition } = profileConfig.images;
  const [imageError, setImageError] = useState(false);

  return (
    <header className="mt-6 px-[22px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto aspect-square overflow-hidden rounded-full bg-[#36271F]"
        style={{ width: 'clamp(216px, 70vw, 280px)' }}
      >
        {!imageError ? (
          <img
            src={profile}
            alt={`Retrato profissional de ${displayName}`}
            width={560}
            height={560}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
            style={{ objectPosition: profilePosition }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#49362B] to-[#211711]">
            <span className="font-serif-editorial text-4xl font-medium tracking-[0.12em] text-[#FAF6EF]/75">
              RS
            </span>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="mt-[18px] text-center"
      >
        <p className="text-[13px] font-bold uppercase tracking-[0.8px] text-white leading-tight">
          {name}
        </p>
        <p className="mt-[3px] text-[11px] font-normal uppercase tracking-[0.6px] text-white/85 leading-tight">
          {specialty}
        </p>
        {registration.trim().length > 0 && (
          <p className="mt-[2px] text-[10.5px] font-normal uppercase tracking-[0.5px] text-white/75 leading-tight">
            {registration}
          </p>
        )}
      </motion.div>
    </header>
  );
}
