'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Tag, Sparkles, Truck } from 'lucide-react';
import { CartItem } from '@/lib/cart-store';
import { PricingResult } from '@/lib/pricing';
import { formatPKR } from '@/lib/format';
import { validateDiscountCode } from '@/lib/data/products';

interface OrderSummaryProps {
  items: CartItem[];
  totals: PricingResult;
  discountCode: string;
  onApplyDiscount: (code: string, value: number, type: 'fixed' | 'percent') => void;
  onRemoveDiscount: () => void;
}

export function OrderSummary({
  items,
  totals,
  discountCode,
  onApplyDiscount,
  onRemoveDiscount,
}: OrderSummaryProps) {
  const [codeInput, setCodeInput] = useState(discountCode || '');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const res = await validateDiscountCode(codeInput.trim());
    setLoading(false);

    if (res.valid) {
      onApplyDiscount(
        codeInput.trim().toUpperCase(),
        res.value || 0,
        res.type || 'fixed'
      );
      setSuccessMsg(
        res.type === 'percent'
          ? `${res.value}% discount applied!`
          : `Rs ${res.value} discount applied!`
      );
    } else {
      setErrorMsg(res.message || 'Invalid discount code');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Line Items (§5.4: 66px thumb with qty bubble) */}
      <div className="flex flex-col divide-y divide-[var(--ns-green-100)] max-h-[360px] overflow-y-auto pr-1">
        {items.map((item) => (
          <div key={item.variantId} className="py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-[66px] h-[66px] rounded-[14px] bg-white border border-[var(--ns-line)] overflow-hidden shrink-0">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--ns-green)] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {item.qty}
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-[14.5px] font-bold text-[var(--ns-ink)] truncate">
                  {item.name}
                </p>
                <p className="text-[12.5px] text-[var(--ns-muted)]">
                  {item.variantLabel}
                </p>
              </div>
            </div>

            <div className="text-[15px] font-semibold text-[var(--ns-ink)] shrink-0">
              {formatPKR(item.unitPrice * item.qty)}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Discount Code Form */}
      <div className="pt-2 border-t border-[var(--ns-green-100)]">
        <form onSubmit={handleApply} className="flex gap-2">
          <div className="relative flex-1">
            <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--ns-muted)]" />
            <input
              type="text"
              placeholder="Enter discount code"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              className="w-full h-[46px] pl-10 pr-3 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[14px] uppercase tracking-wider outline-none focus:border-[var(--ns-green)]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !codeInput.trim()}
            className="h-[46px] px-5 rounded-[12px] bg-[var(--ns-green)] text-white text-[14px] font-semibold hover:bg-[var(--ns-green-hover)] disabled:opacity-50 transition-colors shrink-0"
          >
            {loading ? 'Checking...' : 'Apply'}
          </button>
        </form>

        {errorMsg && (
          <p className="text-[12.5px] text-red-600 font-medium mt-1.5">{errorMsg}</p>
        )}
        {successMsg && (
          <p className="text-[12.5px] text-[var(--ns-green)] font-semibold mt-1.5 flex items-center justify-between">
            <span>{successMsg}</span>
            <button
              type="button"
              onClick={() => {
                onRemoveDiscount();
                setCodeInput('');
                setSuccessMsg('');
              }}
              className="text-red-600 hover:underline text-[12px]"
            >
              Remove
            </button>
          </p>
        )}
      </div>

      {/* 3. Free delivery nudge if not unlocked */}
      {!totals.freeDeliveryUnlocked && (
        <div className="flex items-center gap-2 p-3 rounded-[12px] bg-white border border-[var(--ns-green-100)] text-[13px] text-[var(--ns-green)] font-medium">
          <Truck className="w-4 h-4 shrink-0" />
          <span>
            Add <strong>Rs. {new Intl.NumberFormat('en-PK').format(totals.amountAwayFromFreeDelivery)}</strong> more for FREE delivery on orders Rs. 1,999+!
          </span>
        </div>
      )}

      {/* 4. Breakdown Totals */}
      <div className="flex flex-col gap-2.5 pt-4 border-t border-[var(--ns-green-100)] text-[14.5px]">
        <div className="flex items-center justify-between text-[var(--ns-muted)]">
          <span>Subtotal</span>
          <span className="font-semibold text-[var(--ns-ink)]">
            {formatPKR(totals.subtotal)}
          </span>
        </div>

        {/* Buy-4-get-1 discount row */}
        {totals.buy4get1Discount > 0 && (
          <div className="flex items-center justify-between text-[var(--ns-green)]">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Buy 4, Get 1 Free</span>
            </span>
            <span className="font-semibold">
              -{formatPKR(totals.buy4get1Discount)}
            </span>
          </div>
        )}

        {/* Discount code amount if any */}
        {totals.discountCodeAmount > 0 && (
          <div className="flex items-center justify-between text-[var(--ns-green)] font-medium">
            <span>Promo Code ({discountCode})</span>
            <span className="font-semibold">
              -{formatPKR(totals.discountCodeAmount)}
            </span>
          </div>
        )}

        {/* Shipping method */}
        <div className="flex items-center justify-between text-[var(--ns-muted)]">
          <span>Delivery (2–5 working days)</span>
          <span className="font-semibold text-[var(--ns-ink)]">
            {totals.shipping === 0 ? (
              <span className="text-[var(--ns-green)] uppercase text-[13px]">
                FREE
              </span>
            ) : (
              formatPKR(totals.shipping)
            )}
          </span>
        </div>

        {/* Total line (§5.4: PKR label + 24px/600) */}
        <div className="flex items-baseline justify-between pt-4 border-t border-[var(--ns-green-200)] mt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[18px] font-bold text-[var(--ns-ink)]">Total</span>
            <span className="text-[13px] text-[var(--ns-muted)] font-medium">PKR</span>
          </div>
          <span className="text-[26px] font-black text-[var(--ns-ink)]">
            {formatPKR(totals.total)}
          </span>
        </div>
      </div>
    </div>
  );
}
