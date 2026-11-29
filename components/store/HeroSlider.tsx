'use client';

import { useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { HERO_SLIDES } from '@/lib/seed-data';

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 35,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Autoplay with pause on hover/interaction
  useEffect(() => {
    if (!emblaApi) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [emblaApi]);

  // Duplicating 2 slides into 4 allows seamless infinite loop gliding in either direction
  const slides = [...HERO_SLIDES, ...HERO_SLIDES];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero Banners"
      className="relative w-full aspect-[720/1082] md:aspect-[1920/760] overflow-hidden bg-[#F4FCF7] select-none"
    >
      {/* Embla Viewport */}
      <div ref={emblaRef} className="w-full h-full overflow-hidden">
        {/* Embla Container */}
        <div className="flex w-full h-full touch-pan-y">
          {slides.map((slide, index) => (
            <div
              key={`${slide.id}-${index}`}
              className="relative w-full h-full shrink-0 flex-[0_0_100%] min-w-0"
            >
              <Link
                href={slide.ctaHref}
                className="relative block w-full h-full cursor-pointer focus:outline-none"
                aria-label={`Go to ${slide.title} collection`}
              >
                {/* Desktop Banner (>= 768px) */}
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 768px) 100vw, 0vw"
                  className="hidden md:block object-cover w-full h-full"
                />

                {/* Mobile Banner (< 768px) */}
                {slide.mobileImageUrl && (
                  <Image
                    src={slide.mobileImageUrl}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 767px) 100vw, 0vw"
                    className="block md:hidden object-cover w-full h-full"
                  />
                )}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Slider Chevron Arrows: Left */}
      <button
        type="button"
        onClick={scrollPrev}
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
        onClick={scrollNext}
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
    </div>
  );
}
