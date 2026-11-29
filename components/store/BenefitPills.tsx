'use client';

import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';
import { BENEFIT_PILLS } from '@/lib/seed-data';

export function BenefitPills() {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: 'start',
      containScroll: false,
    },
    [
      AutoScroll({
        speed: 1.2,
        startDelay: 0,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  // Duplicating pills so the infinite loop buffer spans any screen resolution seamlessly
  const duplicatedPills = [
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
  ];

  return (
    <div className="relative z-20 -mt-[26px] sm:-mt-[30px] lg:-mt-[36px] w-full overflow-hidden select-none py-2">
      {/* Full bleed Embla viewport without any side padding */}
      <div ref={emblaRef} className="w-full overflow-hidden">
        {/* Embla slide track */}
        <div className="flex touch-pan-y cursor-grab active:cursor-grabbing">
          {duplicatedPills.map((pill, idx) => (
            <div
              key={`${pill.label}-${idx}`}
              className="shrink-0 flex-[0_0_auto] mr-3 sm:mr-4"
            >
              <div className="flex items-center gap-2.5 sm:gap-3.5 bg-[var(--ns-green-50)] border-[1.5px] border-[var(--ns-green-100)] rounded-full py-1.5 pl-1.5 pr-4 sm:py-2.5 sm:pl-2.5 sm:pr-6 shadow-md hover:border-[var(--ns-green)]/40 transition-colors whitespace-nowrap">
                {/* SVG icon */}
                <div className="w-[38px] h-[38px] sm:w-[46px] sm:h-[46px] lg:w-[52px] lg:h-[52px] rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                  <Image
                    src={pill.icon}
                    alt={pill.label}
                    width={52}
                    height={52}
                    className="w-full h-full object-contain"
                  />
                </div>
                {/* Full label without cropping */}
                <span className="text-[13.5px] sm:text-[15.5px] lg:text-[17px] font-semibold text-[var(--ns-green)] select-none whitespace-nowrap">
                  {pill.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
