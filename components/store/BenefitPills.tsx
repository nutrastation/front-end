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

  // Duplicating pills so the infinite loop buffer spans any mobile/tablet width seamlessly
  const mobilePills = [
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
    ...BENEFIT_PILLS,
  ];

  return (
    <div className="relative z-20 -mt-[26px] sm:-mt-[28px] lg:-mt-[32px] w-full select-none py-1 pointer-events-auto">
      {/* 1. Desktop Mode (>= 1024px): 5 icons centered at the bottom of the hero, overlapping, NO shadows */}
      <div className="hidden lg:block w-full">
        <div className="ns-container">
          <div className="grid grid-cols-5 items-center gap-3.5 max-w-[1220px] mx-auto">
            {BENEFIT_PILLS.map((pill) => (
              <div
                key={pill.label}
                className="flex items-center gap-3 bg-[var(--ns-green-50)] border-[1.5px] border-[var(--ns-green-100)] rounded-full py-2 pl-2 pr-5 hover:border-[var(--ns-green)]/40 transition-colors whitespace-nowrap"
              >
                <div className="w-[44px] h-[44px] xl:w-[48px] xl:h-[48px] rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                  <Image
                    src={pill.icon}
                    alt={pill.label}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[14px] xl:text-[15.5px] font-semibold text-[var(--ns-green)] select-none whitespace-nowrap">
                  {pill.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Mobile Responsive Mode (< 1024px): Infinite carousel mode, full bleed, NO shadows */}
      <div className="block lg:hidden w-full overflow-hidden">
        <div ref={emblaRef} className="w-full overflow-hidden">
          <div className="flex touch-pan-y cursor-grab active:cursor-grabbing">
            {mobilePills.map((pill, idx) => (
              <div
                key={`${pill.label}-${idx}`}
                className="shrink-0 flex-[0_0_auto] mr-2.5 sm:mr-3.5"
              >
                <div className="flex items-center gap-2.5 bg-[var(--ns-green-50)] border-[1.5px] border-[var(--ns-green-100)] rounded-full py-1.5 pl-1.5 pr-4 hover:border-[var(--ns-green)]/40 transition-colors whitespace-nowrap">
                  <div className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                    <Image
                      src={pill.icon}
                      alt={pill.label}
                      width={42}
                      height={42}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[13.5px] sm:text-[14px] font-semibold text-[var(--ns-green)] select-none whitespace-nowrap">
                    {pill.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
