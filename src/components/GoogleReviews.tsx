import { useState } from 'react';
import { motion } from 'framer-motion';
import { googleReviewsConfig, type GoogleReview } from '../data/reviews';
import { trackEvent } from '../utils/analytics';

function StarRow({ count, size = 14 }: { count: number; size?: number }) {
  return (
    <div
      className="inline-flex items-center gap-[3px]"
      aria-label={`${count} de 5 estrelas`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <svg
          key={index}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="var(--color-gold-star)"
          aria-hidden="true"
        >
          <path d="M12 2.4l2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17l-5.72 3.01 1.09-6.37-4.63-4.51 6.4-.93L12 2.4z" />
        </svg>
      ))}
    </div>
  );
}

const EXPAND_CHAR_THRESHOLD = 140;

function ReviewCard({ review }: { review: GoogleReview }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > EXPAND_CHAR_THRESHOLD;

  return (
    <article className="flex min-h-[158px] w-[254px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-white/20 bg-[#18100B]/70 p-4">
      <div>
        <StarRow count={review.rating} size={13} />

        <p
          className={`mt-3 text-[13.5px] font-normal leading-[1.55] text-white/92 ${
            isLong && !expanded ? 'line-clamp-5' : ''
          }`}
        >
          &ldquo;{review.text}&rdquo;
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-2 text-[12.5px] font-medium text-white/75 underline underline-offset-4 transition-colors hover:text-white"
          >
            {expanded ? 'ver menos' : 'ver mais'}
          </button>
        )}
      </div>

      <p className="mt-4 text-[13px] font-bold tracking-[0.01em] text-white">
        {review.author}
      </p>
    </article>
  );
}

export function GoogleReviews() {
  const {
    sectionTitle,
    ratingDisplay,
    totalLabel,
    profileUrl,
    viewAllLabel,
    reviews,
  } = googleReviewsConfig;

  return (
    <motion.section
      aria-labelledby="google-reviews-heading"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="mt-[52px]"
    >
      <div className="px-[22px] text-center">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('click_google_reviews', { source: 'reviews_header' })
          }
          className="group inline-flex flex-col items-center"
        >
          <h2
            id="google-reviews-heading"
            className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white/80 transition-colors group-hover:text-white"
          >
            {sectionTitle}
          </h2>

          <div className="mt-1.5 flex items-center justify-center gap-2">
            <StarRow count={5} size={14} />
            <span className="text-[14px] font-bold text-white">
              {ratingDisplay}
            </span>
            <span className="text-white/55" aria-hidden="true">
              &middot;
            </span>
            <span className="text-[13.5px] font-normal text-white/75">
              {totalLabel}
            </span>
          </div>
        </a>
      </div>

      <div
        role="region"
        aria-label="Depoimentos reais de pacientes no Google"
        className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[22px] scroll-pl-[22px] pb-1 md:[mask-image:linear-gradient(to_right,black_0%,black_88%,transparent_100%)]"
      >
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      <div className="mt-3.5 px-[22px] text-center">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('click_google_reviews', { source: 'reviews_footer_link' })
          }
          className="inline-block text-[12px] font-medium text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white/70"
        >
          {viewAllLabel}
        </a>
      </div>
    </motion.section>
  );
}
