'use client';

import { useRef } from 'react';
import { UGC_REELS } from '@/lib/seed-data';

export function ReelsRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const scrollAmount = direction === 'left' ? -340 : 340;
    railRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-[var(--ns-green-50)] border-y border-[var(--ns-green-100)]">
      <div className="ns-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
              Real routines, real glow
            </h2>
            <p className="text-[17px] text-[var(--ns-muted)] mt-1">
              Watch authentic skincare and wellness rituals from @nutrastation.co on Instagram.
            </p>
          </div>

          {/* Action Links & Navigation Arrows */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/nutrastation.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !min-h-[46px] !px-4 text-[14px] flex items-center gap-2"
            >
              <svg className="w-4 h-4 text-[var(--ns-green)] fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span>@nutrastation.co</span>
            </a>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="slider-arrow-btn !w-[46px] !h-[46px]"
                aria-label="Scroll reels left"
              >
                <svg width="10" height="16" viewBox="0 0 11 18" fill="none">
                  <path d="M10 17L2 9.4L10 1.8" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="slider-arrow-btn !w-[46px] !h-[46px]"
                aria-label="Scroll reels right"
              >
                <svg width="10" height="16" viewBox="0 0 11 18" fill="none">
                  <path d="M1 17L9 9.4L1 1.8" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Snap Rail of 10 Embedded Instagram Reels (NO text overlay) */}
        <div
          ref={railRef}
          className="flex items-center gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
        >
          {UGC_REELS.map((reel, index) => (
            <div
              key={reel.id}
              className="relative w-[300px] sm:w-[328px] h-[520px] sm:h-[560px] shrink-0 rounded-[24px] border border-[var(--ns-line)] bg-white overflow-hidden snap-start shadow-xs flex items-center justify-center"
            >
              <iframe
                src={`https://www.instagram.com/reel/${reel.reelId}/embed/`}
                className="w-full h-full border-0"
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title={`NutraStation Instagram Reel ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
