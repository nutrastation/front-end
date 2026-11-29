import Image from 'next/image';
import { BENEFIT_PILLS } from '@/lib/seed-data';

export function BenefitPills() {
  return (
    <div className="relative z-20 -mt-[28px] sm:-mt-[32px] lg:-mt-[38px] w-full">
      <div className="ns-container">
        {/* Horizontal sliding row on mobile/tablet, full 5-col grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-5 items-center gap-3 sm:gap-3.5 overflow-x-auto lg:overflow-visible pb-2.5 lg:pb-0 scrollbar-none snap-x snap-mandatory touch-pan-x">
          {BENEFIT_PILLS.map((pill) => (
            <div
              key={pill.label}
              className="shrink-0 snap-start flex items-center gap-3 sm:gap-3.5 bg-[var(--ns-green-50)] border-[1.5px] border-[var(--ns-green-100)] rounded-full py-2 pl-2 pr-5 sm:py-2.5 sm:pl-2.5 sm:pr-6 shadow-md hover:border-[var(--ns-green)]/40 transition-colors whitespace-nowrap"
            >
              {/* Clean SVG icon without invert filter */}
              <div className="w-[42px] h-[42px] sm:w-[48px] sm:h-[48px] lg:w-[54px] lg:h-[54px] rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                <Image
                  src={pill.icon}
                  alt={pill.label}
                  width={54}
                  height={54}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[14px] sm:text-[15.5px] lg:text-[17px] font-semibold text-[var(--ns-green)] select-none">
                {pill.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
