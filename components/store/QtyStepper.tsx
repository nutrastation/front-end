'use client';

import { Minus, Plus } from 'lucide-react';

interface QtyStepperProps {
  qty: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export function QtyStepper({
  qty,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  size = 'md',
}: QtyStepperProps) {
  const isSm = size === 'sm';

  return (
    <div
      className={`inline-flex items-center justify-between border-[1.5px] border-[var(--ns-green-200)] rounded-full bg-white ${
        isSm ? 'h-[36px] px-2 min-w-[90px]' : 'h-[44px] px-3 min-w-[110px]'
      }`}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={qty <= min}
        className="w-7 h-7 flex items-center justify-center text-[var(--ns-ink)] hover:text-[var(--ns-green)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus className={isSm ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      </button>

      <span
        className={`font-semibold text-[var(--ns-ink)] select-none text-center ${
          isSm ? 'text-[13.5px] min-w-[20px]' : 'text-[15px] min-w-[24px]'
        }`}
      >
        {qty}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={qty >= max}
        className="w-7 h-7 flex items-center justify-center text-[var(--ns-ink)] hover:text-[var(--ns-green)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Increase quantity"
      >
        <Plus className={isSm ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      </button>
    </div>
  );
}
