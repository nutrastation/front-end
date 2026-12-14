'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PackageSearch, MessageCircle, CheckCircle2, Truck, Clock } from 'lucide-react';
import { formatPKR } from '@/lib/format';

interface TrackedOrderSummary {
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled' | 'returned';
  city: string;
  estimatedDelivery: string;
  total: number;
  createdAt: string;
  itemsCount: number;
  items: { name: string; variantLabel: string; qty: number }[];
}

const STATUS_LABELS: Record<TrackedOrderSummary['status'], string> = {
  pending: 'Pending WhatsApp Confirmation',
  confirmed: 'Confirmed — Preparing Dispatch',
  dispatched: 'Dispatched with Courier',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  returned: 'Returned',
};

export function TrackOrderClient({ waNumber }: { waNumber: string }) {
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<TrackedOrderSummary | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, phone }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Order not found.');
      } else {
        setResult(data.order);
      }
    } catch {
      setError('Connection error. Please try again or contact WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        className="ns-card p-6 sm:p-8 bg-white flex flex-col gap-4 shadow-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="track-order-number"
              className="text-[13.5px] font-semibold text-[var(--ns-ink)]"
            >
              Order Number
            </label>
            <input
              id="track-order-number"
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. NS1005"
              className="h-[48px] px-4 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[15px] uppercase outline-none focus:border-[var(--ns-green)]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="track-order-phone"
              className="text-[13.5px] font-semibold text-[var(--ns-ink)]"
            >
              Mobile Number Used at Checkout
            </label>
            <input
              id="track-order-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 0300 1234567"
              className="h-[48px] px-4 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[15px] outline-none focus:border-[var(--ns-green)]"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700 font-medium">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary !min-h-[50px] text-[15.5px] flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <PackageSearch className="w-5 h-5" />
          <span>{loading ? 'Checking order...' : 'Track Order Status'}</span>
        </button>
      </form>

      {result && (
        <div className="ns-card p-6 sm:p-8 bg-[var(--ns-green-50)]/60 border-[var(--ns-green-100)] flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <p className="text-[13px] font-semibold text-[var(--ns-green)] uppercase tracking-wider">
                Order #{result.orderNumber}
              </p>
              <h2 className="text-[22px] font-black text-[var(--ns-ink)] mt-0.5 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[var(--ns-green)]" />
                <span>{STATUS_LABELS[result.status]}</span>
              </h2>
            </div>

            <Link
              href={`/checkout/thank-you/${result.orderNumber}`}
              className="btn-secondary !min-h-[40px] !px-4 text-[13.5px]"
            >
              View Receipt
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[14px]">
            <div className="rounded-[14px] bg-white border border-[var(--ns-line)] p-3.5 flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
              <div>
                <p className="text-[12px] text-[var(--ns-muted)]">Destination</p>
                <p className="font-bold text-[var(--ns-ink)]">{result.city}</p>
              </div>
            </div>
            <div className="rounded-[14px] bg-white border border-[var(--ns-line)] p-3.5 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
              <div>
                <p className="text-[12px] text-[var(--ns-muted)]">Estimated Delivery</p>
                <p className="font-bold text-[var(--ns-ink)]">{result.estimatedDelivery}</p>
              </div>
            </div>
            <div className="rounded-[14px] bg-white border border-[var(--ns-line)] p-3.5">
              <p className="text-[12px] text-[var(--ns-muted)]">Cash on Delivery Total</p>
              <p className="font-bold text-[var(--ns-ink)]">{formatPKR(result.total)}</p>
            </div>
          </div>

          <div className="rounded-[14px] bg-white border border-[var(--ns-line)] p-4 text-[14px]">
            <p className="font-bold text-[var(--ns-ink)] mb-2">
              Items ({result.itemsCount})
            </p>
            <ul className="flex flex-col gap-1 text-[var(--ns-muted-2)]">
              {result.items.map((item, idx) => (
                <li key={idx}>
                  {item.qty} × {item.name} ({item.variantLabel})
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="ns-card p-6 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-[17px] font-bold text-[var(--ns-ink)]">
            Need courier tracking ID or urgent update?
          </h3>
          <p className="text-[13.5px] text-[var(--ns-muted)] mt-0.5">
            Message us on WhatsApp with your order number for live dispatch &amp; courier tracking details.
          </p>
        </div>
        <a
          href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
            'Assalam-o-Alaikum NutraStation! Please share the tracking update for my order.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary !min-h-[44px] !px-5 text-[14px] flex items-center gap-2 shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)]" />
          <span>WhatsApp Order Help</span>
        </a>
      </div>
    </div>
  );
}
