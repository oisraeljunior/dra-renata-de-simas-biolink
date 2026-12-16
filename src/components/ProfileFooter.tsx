import { useState } from 'react';
import { profileConfig } from '../data/profile';
import { trackEvent } from '../utils/analytics';

export function ProfileFooter() {
  const { footerTitle, instagramHandle, displayName } = profileConfig.identity;
  const { instagramUrl } = profileConfig.contact;
  const { profile, profilePosition } = profileConfig.images;
  const [imageError, setImageError] = useState(false);

  return (
    <footer className="mt-11 px-[22px] pb-[calc(40px+env(safe-area-inset-bottom))]">
      <div className="flex justify-center">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('click_instagram', { source: 'footer' })}
          className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-2 transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
        >
          <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/25 bg-[#36271F]">
            {!imageError ? (
              <img
                src={profile}
                alt={displayName}
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
                style={{ objectPosition: profilePosition }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[11px] font-serif-editorial text-white/80">
                RS
              </div>
            )}
          </div>

          <div className="text-left">
            <p className="text-[12px] font-semibold leading-tight text-white">
              {footerTitle}
            </p>
            <p className="mt-0.5 text-[11px] font-normal leading-tight text-white/70">
              {instagramHandle}
            </p>
          </div>
        </a>
      </div>
    </footer>
  );
}
