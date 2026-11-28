'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HERO_SLIDES } from '@/lib/seed-data';

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const autoPlayRef = useRef(true);

  const slides = HERO_SLIDES;

  useEffect(() => {
    // Respect reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    if (isPaused || !autoPlayRef.current) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handleNext = () => {
    autoPlayRef.current = false; // Stop after manual navigation (§4)
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    autoPlayRef.current = false;
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero Highlights"
      className="relative w-full h-[clamp(500px,46vw,660px)] overflow-hidden bg-[#F4FCF7] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, index) => {
        const isActive = index === current;

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background image & composited radial gradient (§4) */}
            <div className="absolute inset-0">
              <Image
                src={slide.imageUrl}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover object-[80%_0] md:object-[70%_50%]"
              />

              {/* Desktop left gradient for text readability */}
              <div
                className="hidden md:block absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, #C9E9D6 0%, rgba(201,233,214,0.6) 28%, rgba(201,233,214,0) 48%)',
                }}
              />

              {/* Mobile bottom-up gradient for text legibility */}
              <div
                className="md:hidden absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.85) 60%)',
                }}
              />
            </div>

            {/* Slide Content */}
            <div className="ns-container relative h-full flex flex-col justify-end md:justify-center pb-20 md:pb-0 z-20">
              <div
                className="max-w-[560px] flex flex-col items-start gap-4"
                aria-live="polite"
              >
                {/* Eyebrow pill (§4) */}
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[var(--ns-green-100)] text-[14px] font-semibold text-[var(--ns-green)] shadow-xs">
                  {slide.eyebrow}
                </span>

                {/* Title */}
                <h1 className="text-[clamp(36px,5vw,68px)] font-black text-[var(--ns-ink)] leading-[1.08] tracking-[-0.015em] text-balance">
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className="text-[clamp(16px,1.8vw,22px)] text-[var(--ns-ink)]/85 leading-relaxed font-normal">
                  {slide.subtitle}
                </p>

                {/* Primary Button */}
                <Link
                  href={slide.ctaHref}
                  className="btn-primary !min-h-[56px] !px-8 text-[18px] mt-2 shadow-sm"
                >
                  {slide.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slider Chevron Arrows (§4: 60px circle, 1.5px border, green chevron) - Hidden on mobile */}
      <button
        type="button"
        onClick={handlePrev}
        className="hidden md:flex slider-arrow-btn absolute left-6 top-1/2 -translate-y-1/2 z-30"
        aria-label="Previous slide"
      >
        <svg width="11" height="18" viewBox="0 0 11 18" fill="none">
          <path d="M10 17L2 9.4L10 1.8" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="hidden md:flex slider-arrow-btn absolute right-6 top-1/2 -translate-y-1/2 z-30"
        aria-label="Next slide"
      >
        <svg width="11" height="18" viewBox="0 0 11 18" fill="none">
          <path d="M1 17L9 9.4L1 1.8" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      {/* Dots: centred 60px from bottom (§4: 10px dots, active becomes 30px pill) */}
      <div className="absolute bottom-[24px] md:bottom-[44px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              autoPlayRef.current = false;
              setCurrent(idx);
            }}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-[10px] rounded-full transition-all duration-300 ${
              idx === current
                ? 'w-[30px] bg-[var(--ns-green)]'
                : 'w-[10px] bg-[rgba(30,125,79,0.28)] hover:bg-[var(--ns-green)]/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
