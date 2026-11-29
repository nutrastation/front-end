import { Star } from 'lucide-react';
import { REVIEWS } from '@/lib/seed-data';

export function ReviewsSection() {
  return (
    <section className="py-20 bg-[var(--ns-section-soft)] border-y border-[var(--ns-line)]">
      <div className="ns-container">
        {/* Header (§5.1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
              Loved across Pakistan
            </h2>
            <p className="text-[18px] text-[var(--ns-muted)] mt-1">
              From Karachi to Peshawar, real routines with real ingredients.
            </p>
          </div>

          {/* Right rating summary */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-[44px] font-black leading-none text-[var(--ns-ink)]">
              5.0
            </span>
            <div>
              <div className="flex items-center gap-1 text-[var(--ns-star)]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current stroke-current" />
                ))}
              </div>
              <p className="text-[13.5px] text-[var(--ns-muted)] font-medium mt-0.5">
                Turmeric Powder, 6 reviews
              </p>
            </div>
          </div>
        </div>

        {/* 3 Outlined White Review Cards (§5.1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="ns-card p-7 flex flex-col justify-between gap-6 shadow-xs"
            >
              <div className="flex flex-col gap-4">
                {/* Gold Stars */}
                <div className="flex items-center gap-1 text-[var(--ns-star)]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current stroke-current" />
                  ))}
                </div>

                {/* Quote (Regular weight) */}
                <p className="text-[16px] sm:text-[17px] font-normal text-[var(--ns-ink)] leading-relaxed">
                  &ldquo;{review.body}&rdquo;
                </p>
              </div>

              {/* Author & Product */}
              <div className="pt-4 border-t border-[var(--ns-line)] flex items-center justify-between text-[13.5px]">
                <span className="font-semibold text-[var(--ns-ink)]">
                  {review.name} · {review.city}
                </span>
                <span className="text-[var(--ns-green)] font-medium">
                  {review.productName}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
