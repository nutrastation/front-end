import Image from 'next/image';
import { BENEFIT_PILLS } from '@/lib/seed-data';

export function BenefitPills() {
  return (
    <div className="relative z-20 mt-4 sm:mt-6 lg:-mt-[28px] ns-container">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {BENEFIT_PILLS.map((pill) => (
          <div
            key={pill.label}
            className="flex items-center gap-3.5 bg-[var(--ns-green-50)] border-[1.5px] border-[var(--ns-green-100)] rounded-full py-2.5 pl-2.5 pr-6 shadow-xs hover:border-[var(--ns-green)]/40 transition-colors"
          >
            {/* 55px filled green circle icon (§4 & §5.1) */}
            <div className="w-[48px] h-[48px] sm:w-[55px] sm:h-[55px] rounded-full bg-[var(--ns-green)] flex items-center justify-center shrink-0">
              <Image
                src={pill.icon}
                alt={pill.label}
                width={26}
                height={26}
                className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] invert brightness-200"
              />
            </div>
            <span className="text-[15px] sm:text-[17px] font-semibold text-[var(--ns-green)] truncate">
              {pill.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
