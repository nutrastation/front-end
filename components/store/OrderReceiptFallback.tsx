'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle, SearchX } from 'lucide-react';
import type { StoredOrder } from '@/lib/orders-store';
import { OrderReceipt } from './OrderReceipt';

interface OrderReceiptFallbackProps {
  orderNumber: string;
  waNumber: string;
}

export function OrderReceiptFallback({
  orderNumber,
  waNumber,
}: OrderReceiptFallbackProps) {
  const [cachedOrder, setCachedOrder] = useState<StoredOrder | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const normalized = orderNumber.trim().toUpperCase();
      const raw =
        sessionStorage.getItem(`ns_last_order_${normalized}`) ||
        sessionStorage.getItem(`ns_last_order_${orderNumber}`);
      if (raw) {
        setCachedOrder(JSON.parse(raw) as StoredOrder);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setChecked(true);
    }
  }, [orderNumber]);

  if (!checked) {
    return (
      <div className="ns-container py-20 max-w-[560px] mx-auto flex flex-col items-center text-center gap-4">
        <div className="w-10 h-10 rounded-full border-3 border-[var(--ns-green)] border-t-transparent animate-spin" />
        <p className="text-[15px] text-[var(--ns-muted)]">
          Loading order receipt #{orderNumber.toUpperCase()}...
        </p>
      </div>
    );
  }

  if (cachedOrder) {
    return <OrderReceipt order={cachedOrder} waNumber={waNumber} />;
  }

  return (
    <div className="ns-container py-20 max-w-[560px] mx-auto flex flex-col items-center text-center gap-6">
      <div className="w-[72px] h-[72px] rounded-full border-2 border-[var(--ns-line)] bg-white text-[var(--ns-muted)] flex items-center justify-center">
        <SearchX className="w-8 h-8" />
      </div>
      <div>
        <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
          Receipt #{orderNumber.toUpperCase()} not found
        </h1>
        <p className="text-[15.5px] text-[var(--ns-muted)] mt-2">
          We couldn&apos;t locate this order receipt. If you just placed an order, please contact us on WhatsApp with your order number.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <Link href="/" className="btn-primary !min-h-[48px] !px-7 text-[15px]">
          <span>Back to home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
            `Hi NutraStation! I need help checking order #${orderNumber}.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary !min-h-[48px] !px-7 text-[15px] flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)]" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
