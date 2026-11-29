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
    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    if (isPaused || !autoPlayRef.current) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handleNext = () => {
    autoPlayRef.current = false;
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
      aria-label="Hero Banners"
      className="relative w-full aspect-[1920/760] overflow-hidden bg-[#F4FCF7] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Sliding Track */}
      <div
        className="flex w-full h-full transition-transform duration-500 ease-out will-change-transform"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => {
          const isActive = index === current;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className="relative w-full h-full shrink-0"
            >
              <Link
                href={slide.ctaHref}
                className="relative block w-full h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--ns-green)] focus:ring-inset"
                tabIndex={isActive ? 0 : -1}
                aria-label={`Go to ${slide.title} collection`}
              >
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover w-full h-full"
                />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Slider Chevron Arrows: Left */}
      <button
        type="button"
        onClick={handlePrev}
        className="slider-arrow-btn !w-[38px] !h-[38px] sm:!w-[48px] sm:!h-[48px] md:!w-[60px] md:!h-[60px] absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 shadow-md"
        aria-label="Previous slide"
      >
        <svg
          width="11"
          height="18"
          viewBox="0 0 11 18"
          fill="none"
          className="w-2.5 h-4 sm:w-3 sm:h-5 md:w-3.5 md:h-6"
        >
          <path d="M10 17L2 9.4L10 1.8" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      {/* Slider Chevron Arrows: Right */}
      <button
        type="button"
        onClick={handleNext}
        className="slider-arrow-btn !w-[38px] !h-[38px] sm:!w-[48px] sm:!h-[48px] md:!w-[60px] md:!h-[60px] absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 shadow-md"
        aria-label="Next slide"
      >
        <svg
          width="11"
          height="18"
          viewBox="0 0 11 18"
          fill="none"
          className="w-2.5 h-4 sm:w-3 sm:h-5 md:w-3.5 md:h-6"
        >
          <path d="M1 17L9 9.4L1 1.8" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-2 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              autoPlayRef.current = false;
              setCurrent(idx);
            }}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-[6px] sm:h-[8px] md:h-[10px] rounded-full transition-all duration-300 ${
              idx === current
                ? 'w-[20px] sm:w-[26px] md:w-[30px] bg-[var(--ns-green)]'
                : 'w-[6px] sm:w-[8px] md:w-[10px] bg-[rgba(30,125,79,0.35)] hover:bg-[var(--ns-green)]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
