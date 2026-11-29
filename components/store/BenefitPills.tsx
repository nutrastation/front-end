import Image from 'next/image';
import { BENEFIT_PILLS } from '@/lib/seed-data';

export function BenefitPills() {
  return (
    <div className="relative z-20 mt-4 sm:mt-6 md:-mt-[28px] lg:-mt-[42px] ns-container">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {BENEFIT_PILLS.map((pill) => (
          <div
            key={pill.label}
            className="flex items-center gap-3 sm:gap-3.5 bg-[var(--ns-green-50)] border-[1.5px] border-[var(--ns-green-100)] rounded-full py-2 pl-2 pr-5 sm:py-2.5 sm:pl-2.5 sm:pr-6 shadow-xs hover:border-[var(--ns-green)]/40 transition-colors"
          >
            {/* Clean SVG icon without invert filter */}
            <div className="w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] lg:w-[55px] lg:h-[55px] rounded-full overflow-hidden shrink-0 flex items-center justify-center">
              <Image
                src={pill.icon}
                alt={pill.label}
                width={55}
                height={55}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-[14px] sm:text-[16px] lg:text-[17px] font-semibold text-[var(--ns-green)] truncate">
              {pill.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
