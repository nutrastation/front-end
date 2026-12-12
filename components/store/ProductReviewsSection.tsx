'use client';

import { useMemo, useState } from 'react';
import { Star, CheckCircle2, MessageSquarePlus, X } from 'lucide-react';
import type { StoredProductReview } from '@/lib/reviews-store';

interface ProductReviewsSectionProps {
  productId: string;
  productSlug: string;
  productName: string;
  initialReviews: StoredProductReview[];
}

const RATING_LABELS: Record<number, string> = {
  1: 'Needs improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very good',
  5: 'Loved it!',
};

function formatReviewDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function StarRow({
  rating,
  size = 'sm',
}: {
  rating: number;
  size?: 'sm' | 'md';
}) {
  const cls = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${cls} ${
            star <= Math.round(rating)
              ? 'text-[var(--ns-star)] fill-[var(--ns-star)]'
              : 'text-zinc-200 fill-zinc-200'
          }`}
        />
      ))}
    </div>
  );
}

export function ProductReviewsSection({
  productId,
  productSlug,
  productName,
  initialReviews,
}: ProductReviewsSectionProps) {
  const [reviews, setReviews] = useState<StoredProductReview[]>(initialReviews);
  const [formOpen, setFormOpen] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'lowest'>('recent');
  const [visibleCount, setVisibleCount] = useState(6);

  // Form state
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const stats = useMemo(() => {
    const total = reviews.length;
    const breakdown: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;

    for (const r of reviews) {
      const clamped = Math.min(5, Math.max(1, Math.round(r.rating)));
      breakdown[clamped] = (breakdown[clamped] || 0) + 1;
      sum += clamped;
    }

    const average = total > 0 ? sum / total : 0;
    return { total, breakdown, average };
  }, [reviews]);

  const displayedReviews = useMemo(() => {
    let list = [...reviews];
    if (ratingFilter !== null) {
      list = list.filter((r) => Math.round(r.rating) === ratingFilter);
    }
    if (sortBy === 'highest') {
      list.sort(
        (a, b) =>
          b.rating - a.rating ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sortBy === 'lowest') {
      list.sort(
        (a, b) =>
          a.rating - b.rating ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else {
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    return list;
  }, [reviews, ratingFilter, sortBy]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (city.trim().length < 2) {
      setErrorMsg('Please enter your city.');
      return;
    }
    if (body.trim().length < 10) {
      setErrorMsg('Please write at least 10 characters about your experience.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          productSlug,
          productName,
          name: name.trim(),
          city: city.trim(),
          rating,
          title: title.trim(),
          body: body.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.review) {
        setErrorMsg(data.error || 'Could not submit your review. Please try again.');
        return;
      }

      setReviews((prev) => [data.review as StoredProductReview, ...prev]);
      setRatingFilter(null);
      setName('');
      setCity('');
      setTitle('');
      setBody('');
      setRating(5);
      setFormOpen(false);
      setSuccessMsg('Thank you! Your review has been published.');
    } catch {
      setErrorMsg('Network error while submitting review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeStars = hoverRating || rating;

  return (
    <section
      id="customer-reviews"
      className="my-20 pt-12 border-t border-[var(--ns-line)]"
    >
      {/* Header + Write a review toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-[26px] sm:text-[30px] font-black text-[var(--ns-ink)]">
            Customer Reviews
          </h2>
          <p className="text-[14.5px] text-[var(--ns-muted)] mt-0.5">
            Real feedback from NutraStation customers on {productName}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormOpen((prev) => !prev);
            setErrorMsg('');
          }}
          className={`${
            formOpen ? 'btn-secondary' : 'btn-primary'
          } !min-h-[44px] !px-6 text-[14.5px] self-start sm:self-auto flex items-center gap-2`}
        >
          {formOpen ? (
            <>
              <X className="w-4 h-4" />
              <span>Cancel review</span>
            </>
          ) : (
            <>
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a review</span>
            </>
          )}
        </button>
      </div>

      {/* Confirmation Banner */}
      {successMsg && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-[16px] border border-emerald-200 bg-[var(--ns-green-50)] px-5 py-3.5 text-[14px] font-medium text-[var(--ns-green)] ns-item-reveal">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMsg('')}
            aria-label="Dismiss confirmation"
            className="p-1 rounded-full hover:bg-[var(--ns-green-100)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Rating Summary + Star Distribution Box */}
      <div className="ns-card p-6 sm:p-8 bg-white grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
        <div className="md:col-span-5 flex items-center gap-5 md:border-r md:border-[var(--ns-line)] md:pr-6">
          <div className="text-[44px] sm:text-[50px] font-black leading-none text-[var(--ns-ink)] tabular-nums">
            {stats.total > 0 ? stats.average.toFixed(1) : '0.0'}
          </div>
          <div className="flex flex-col gap-1">
            <StarRow rating={stats.average} size="md" />
            <p className="text-[14px] font-medium text-[var(--ns-muted)]">
              {stats.total === 0
                ? 'No reviews yet — be the first!'
                : `Based on ${stats.total} review${stats.total === 1 ? '' : 's'}`}
            </p>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col gap-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = stats.breakdown[star] || 0;
            const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
            const isActiveFilter = ratingFilter === star;

            return (
              <button
                key={star}
                type="button"
                disabled={count === 0}
                onClick={() =>
                  setRatingFilter((prev) => (prev === star ? null : star))
                }
                className={`flex items-center gap-3 text-[13px] text-left rounded-lg px-2 py-0.5 transition-colors ${
                  count > 0 ? 'cursor-pointer hover:bg-[var(--ns-green-50)]/70' : 'opacity-60 cursor-default'
                } ${isActiveFilter ? 'bg-[var(--ns-green-50)] font-semibold' : ''}`}
              >
                <span className="w-10 font-medium text-[var(--ns-ink)] shrink-0">
                  {star} star
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-zinc-100 overflow-hidden">
                  <div
                    className="h-full bg-[var(--ns-star)] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-8 text-right text-[var(--ns-muted)] tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Inline Review Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="ns-card p-6 sm:p-8 bg-[var(--ns-green-50)]/45 border-[var(--ns-green-100)] mb-8 flex flex-col gap-5 ns-item-reveal"
        >
          <div>
            <h3 className="text-[20px] font-black text-[var(--ns-ink)]">
              Write a review for {productName}
            </h3>
            <p className="text-[13.5px] text-[var(--ns-muted)] mt-0.5">
              Your review helps other customers across Pakistan choose with confidence.
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          {/* Interactive Star Picker */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13.5px] font-semibold text-[var(--ns-ink)]">
              Rating <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-3">
              <div
                className="flex items-center gap-1"
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5 stars`}
                    className="p-1 transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        star <= activeStars
                          ? 'text-[var(--ns-star)] fill-[var(--ns-star)]'
                          : 'text-zinc-300 fill-zinc-100'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-[13.5px] font-semibold text-[var(--ns-green)]">
                {RATING_LABELS[activeStars]}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="review-name"
                className="text-[13.5px] font-semibold text-[var(--ns-ink)]"
              >
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                id="review-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ayesha Khan"
                className="h-[46px] px-4 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[14.5px] focus:border-[var(--ns-green)] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="review-city"
                className="text-[13.5px] font-semibold text-[var(--ns-ink)]"
              >
                City <span className="text-red-500">*</span>
              </label>
              <input
                id="review-city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Lahore, Karachi, Islamabad"
                className="h-[46px] px-4 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[14.5px] focus:border-[var(--ns-green)] outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="review-title"
              className="text-[13.5px] font-semibold text-[var(--ns-ink)]"
            >
              Review Title{' '}
              <span className="text-[var(--ns-muted)] font-normal">(optional)</span>
            </label>
            <input
              id="review-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your review a quick headline"
              className="h-[46px] px-4 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[14.5px] focus:border-[var(--ns-green)] outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="review-body"
              className="text-[13.5px] font-semibold text-[var(--ns-ink)]"
            >
              Your Review <span className="text-red-500">*</span>
            </label>
            <textarea
              id="review-body"
              rows={4}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share how you used it, texture, results, or delivery experience..."
              className="p-4 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[14.5px] focus:border-[var(--ns-green)] outline-none resize-y"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-5 h-[44px] rounded-full text-[14px] font-semibold text-[var(--ns-muted)] hover:text-[var(--ns-ink)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary !min-h-[46px] !px-7 text-[15px] disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit review'}
            </button>
          </div>
        </form>
      )}

      {/* Active Rating Filter / Sort Bar */}
      {reviews.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-muted)]">
            <span>
              Showing {Math.min(visibleCount, displayedReviews.length)} of{' '}
              {displayedReviews.length} review
              {displayedReviews.length === 1 ? '' : 's'}
            </span>
            {ratingFilter !== null && (
              <button
                type="button"
                onClick={() => setRatingFilter(null)}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] px-3 py-0.5 text-[12.5px] font-semibold text-[var(--ns-green)] hover:bg-[var(--ns-green-100)] cursor-pointer"
              >
                <span>{ratingFilter} star filter</span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {reviews.length > 1 && (
            <select
              aria-label="Sort reviews"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'recent' | 'highest' | 'lowest')
              }
              className="h-[38px] px-3.5 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[13.5px] font-medium text-[var(--ns-ink)] outline-none focus:border-[var(--ns-green)] cursor-pointer"
            >
              <option value="recent">Most recent</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          )}
        </div>
      )}

      {/* Review Cards Grid */}
      {displayedReviews.length === 0 ? (
        <div className="ns-card p-8 bg-[var(--ns-green-50)]/35 border-[var(--ns-green-100)] text-center flex flex-col items-center gap-3">
          <p className="text-[16px] font-bold text-[var(--ns-ink)]">
            {ratingFilter !== null
              ? `No ${ratingFilter}-star reviews yet.`
              : `Be the first to review ${productName}`}
          </p>
          <p className="text-[14px] text-[var(--ns-muted)] max-w-[420px]">
            Have you tried {productName}? Share your experience with fellow NutraStation customers.
          </p>
          {!formOpen && ratingFilter === null && (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="mt-1 btn-secondary !min-h-[42px] !px-6 text-[14px]"
            >
              Write the first review
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {displayedReviews.slice(0, visibleCount).map((rev) => (
              <article
                key={rev.id}
                className="ns-card p-6 bg-white flex flex-col justify-between gap-4 ns-item-reveal"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={rev.rating} />
                    <span className="text-[12px] text-[var(--ns-muted)]">
                      {formatReviewDate(rev.createdAt)}
                    </span>
                  </div>

                  {rev.title && (
                    <h4 className="text-[16px] font-bold text-[var(--ns-ink)]">
                      {rev.title}
                    </h4>
                  )}

                  <p className="text-[15px] text-[var(--ns-muted-2)] leading-relaxed">
                    {rev.body}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--ns-line)] flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-[var(--ns-ink)]">
                    {rev.name}
                    {rev.city ? ` · ${rev.city}` : ''}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] font-medium text-[11.5px]">
                    Customer
                  </span>
                </div>
              </article>
            ))}
          </div>

          {displayedReviews.length > visibleCount && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="btn-secondary !min-h-[44px] !px-7 text-[14.5px]"
              >
                Load more reviews
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
