'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Play, X, ShoppingBag } from 'lucide-react';
import { UGC_REELS, UGCReel, PRODUCTS } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';

export function ReelsRail() {
  const [activeReel, setActiveReel] = useState<UGCReel | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCartStore();

  const handleScroll = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const scrollAmount = direction === 'left' ? -320 : 320;
    railRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const getReelProduct = (slug: string) => {
    return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  };

  return (
    <section className="py-20 bg-[var(--ns-green-50)] border-y border-[var(--ns-green-100)]">
      <div className="ns-container">
        {/* Header (§5.1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
              Real routines, real glow
            </h2>
            <p className="text-[17px] text-[var(--ns-muted)] mt-1">
              Tag @nutrastation on Instagram or TikTok to be featured.
            </p>
          </div>

          {/* Navigation Arrows (§4: 60px circle) */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="slider-arrow-btn !w-[50px] !h-[50px]"
              aria-label="Scroll reels left"
            >
              <svg width="10" height="16" viewBox="0 0 11 18" fill="none">
                <path d="M10 17L2 9.4L10 1.8" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="slider-arrow-btn !w-[50px] !h-[50px]"
              aria-label="Scroll reels right"
            >
              <svg width="10" height="16" viewBox="0 0 11 18" fill="none">
                <path d="M1 17L9 9.4L1 1.8" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal Snap Rail of 9:16 cards (§5.1) */}
        <div
          ref={railRef}
          className="flex items-center gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
        >
          {UGC_REELS.map((reel) => {
            const product = getReelProduct(reel.productSlug);

            return (
              <div
                key={reel.id}
                onClick={() => setActiveReel(reel)}
                className="group relative w-[240px] sm:w-[280px] aspect-[9/16] shrink-0 ns-card overflow-hidden cursor-pointer snap-start transition-transform hover:-translate-y-1 shadow-sm"
              >
                {/* Poster image */}
                <Image
                  src={reel.posterUrl}
                  alt={reel.caption}
                  fill
                  className="object-cover group-hover:scale-104 transition-transform duration-500"
                />

                {/* Dark gradient for text visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Product chip top-left */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[12px] font-bold text-[var(--ns-ink)] shadow-xs">
                    {product.name}
                  </span>
                </div>

                {/* Play Button Centre */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-[var(--ns-green)] text-[var(--ns-green)] group-hover:text-white flex items-center justify-center transition-all shadow-md group-hover:scale-110">
                    <Play className="w-6 h-6 fill-current stroke-none ml-1" />
                  </div>
                </div>

                {/* Handle + Caption Bottom */}
                <div className="absolute bottom-4 inset-x-4 z-10 text-white">
                  <p className="text-[14px] font-bold">{reel.handle}</p>
                  <p className="text-[12.5px] opacity-90 line-clamp-2 mt-0.5">
                    {reel.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reel Modal Player */}
      {activeReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="relative w-full max-w-[420px] aspect-[9/16] bg-black rounded-[30px] overflow-hidden shadow-2xl flex flex-col justify-between">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Poster / Video display */}
            <div className="relative w-full h-full">
              <Image
                src={activeReel.posterUrl}
                alt={activeReel.caption}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
            </div>

            {/* Overlay Info & Mini Product Row */}
            <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col gap-3.5 z-10">
              <div className="text-white">
                <p className="text-[15px] font-bold">{activeReel.handle}</p>
                <p className="text-[13px] opacity-90 mt-0.5">{activeReel.caption}</p>
              </div>

              {/* Add to cart mini row */}
              {(() => {
                const prod = getReelProduct(activeReel.productSlug);
                const variant = prod.variants[0];

                return (
                  <div className="bg-white/95 backdrop-blur-md rounded-[20px] p-3 flex items-center justify-between gap-3 shadow-lg">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative w-11 h-11 rounded-[10px] overflow-hidden bg-white border border-[var(--ns-line)] shrink-0">
                        <Image
                          src={prod.imageUrl}
                          alt={prod.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-bold text-[var(--ns-ink)] truncate">
                          {prod.name}
                        </p>
                        <p className="text-[12.5px] text-[var(--ns-muted)]">
                          {formatPKR(variant.price)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        addItem({
                          id: prod.id,
                          slug: prod.slug,
                          name: prod.name,
                          subtitle: prod.subtitle,
                          variantId: variant.id,
                          variantLabel: variant.label,
                          unitPrice: variant.price,
                          imageUrl: prod.imageUrl,
                          isCombo: prod.isCombo,
                        });
                        setActiveReel(null);
                      }}
                      className="px-4 py-2 rounded-full bg-[var(--ns-green)] text-white text-[13px] font-semibold hover:bg-[var(--ns-green-hover)] flex items-center gap-1.5 shrink-0"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to cart</span>
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
