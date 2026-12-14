'use client';

import { useState } from 'react';

interface OrderStatusSelectorProps {
  orderId: string;
  currentStatus: string;
}

const STATUSES = [
  'pending',
  'confirmed',
  'dispatched',
  'delivered',
  'cancelled',
  'returned',
];

export function OrderStatusSelector({
  orderId,
  currentStatus,
}: OrderStatusSelectorProps) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus);
    setLoading(true);

    try {
      await fetch('/api/orders/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[13px] font-semibold text-[var(--ns-muted)]">
        Status:
      </span>
      <select
        value={status}
        disabled={loading}
        onChange={(e) => handleStatusChange(e.target.value)}
        className="h-[42px] px-4 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[14px] font-semibold text-[var(--ns-ink)] outline-none focus:border-[var(--ns-green)] cursor-pointer capitalize shadow-xs"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}
