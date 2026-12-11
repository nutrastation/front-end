'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Copy,
  Check,
  Share2,
  Printer,
  MessageCircle,
  ArrowRight,
  Calendar,
  Truck,
  MapPin,
  Banknote,
} from 'lucide-react';
import { StoredOrder } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';
import { trackPurchase } from '@/lib/meta-pixel';
import { STORE_CONTACT } from '@/lib/site';
import { SITE_URL } from '@/lib/site';

interface OrderReceiptProps {
  order: StoredOrder;
  waNumber: string;
}

function addWorkingDays(startDate: Date, workingDays: number): Date {
  const result = new Date(startDate);
  let added = 0;
  while (added < workingDays) {
    result.setDate(result.getDate() + 1);
    if (result.getDay() !== 0) {
      added++;
    }
  }
  return result;
}

function formatDateTimePKT(isoDate: string): string {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function formatShortDatePKT(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    day: '2-digit',
    month: 'short',
  }).format(date);
}

export function OrderReceipt({ order, waNumber }: OrderReceiptProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    trackPurchase({
      orderNumber: order.orderNumber,
      status: order.status,
      items: order.items.map((item) => ({
        id: item.productId,
        quantity: item.qty,
        itemPrice: item.unitPrice,
      })),
      value: order.total,
    });
  }, [order.orderNumber, order.status, order.items, order.total]);

  const placedDate = new Date(order.createdAt);
  const placedFormatted = formatDateTimePKT(order.createdAt);
  const estStart = formatShortDatePKT(addWorkingDays(placedDate, 2));
  const estEnd = formatShortDatePKT(addWorkingDays(placedDate, 5));

  const fullName = [order.firstName, order.lastName].filter(Boolean).join(' ');
  const fullAddress = [
    order.address,
    order.address2,
    order.city,
    order.postalCode,
  ]
    .filter(Boolean)
    .join(', ');

  const statusStyles: Record<StoredOrder['status'], string> = {
    pending: 'bg-amber-50 text-amber-800 border-amber-200',
    confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
    dispatched: 'bg-purple-50 text-purple-800 border-purple-200',
    delivered: 'bg-[var(--ns-green-50)] text-[var(--ns-green)] border-[var(--ns-green-100)]',
    cancelled: 'bg-red-50 text-red-700 border-red-200',
    returned: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  };

  const getReceiptUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return `${SITE_URL}/checkout/thank-you/${order.orderNumber}`;
  };

  const buildShareText = () => {
    const itemsText = order.items
      .map(
        (i) => `• ${i.name} (${i.variantLabel}) × ${i.qty} — ${formatPKR(i.unitPrice * i.qty)}`
      )
      .join('\n');

    return [
      `*NutraStation Order Receipt — #${order.orderNumber}*`,
      `Placed: ${placedFormatted} (PKT)`,
      `Customer: ${fullName} (${order.phone})`,
      `Address: ${fullAddress}`,
      `Est. Delivery: ${order.estimatedDelivery} (${estStart} – ${estEnd})`,
      ``,
      `*Items:*`,
      itemsText,
      ``,
      `*Pay on Delivery (COD): ${formatPKR(order.total)}*`,
      `Receipt Link: ${getReceiptUrl()}`,
    ].join('\n');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getReceiptUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleNativeShare = async () => {
    const shareUrl = getReceiptUrl();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `NutraStation Receipt #${order.orderNumber}`,
          text: `Order #${order.orderNumber} · Total COD: ${formatPKR(order.total)}`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to copy link
      }
    }
    handleCopyLink();
  };

  const handlePrint = () => {
    window.print();
  };

  const waShareHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hi NutraStation! Here is my order receipt for confirmation:\n\n${buildShareText()}`
  )}`;

  const waAnyShareHref = `https://wa.me/?text=${encodeURIComponent(buildShareText())}`;

  return (
    <div className="ns-container py-10 sm:py-14 max-w-[720px] mx-auto flex flex-col gap-6 print:py-0 print:max-w-full">
      {/* Top Confirmation Header (Hidden when printing) */}
      <div className="print:hidden flex flex-col items-center text-center gap-3">
        <div className="w-[68px] h-[68px] rounded-full border-[2.5px] border-[var(--ns-green)] bg-[var(--ns-green-50)] text-[var(--ns-green)] flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-[clamp(26px,3.2vw,36px)] font-black text-[var(--ns-ink)] leading-tight">
            Thank you, {order.firstName}!
          </h1>
          <p className="text-[15.5px] text-[var(--ns-muted)] mt-1">
            Your order is received. Below is your shareable Cash on Delivery receipt.
          </p>
        </div>

        {/* Shareable Actions Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleNativeShare}
            className="btn-primary !min-h-[42px] !px-5 text-[14px] flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Receipt</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`btn-secondary !min-h-[42px] !px-4 text-[14px] flex items-center gap-2 ${
              copied
                ? '!bg-[var(--ns-green-50)] !text-[var(--ns-green)] hover:!bg-[var(--ns-green)] hover:!text-white font-semibold'
                : ''
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <a
            href={waAnyShareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group btn-secondary !min-h-[42px] !px-4 text-[14px] flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)] group-hover:text-white transition-colors" />
            <span>Send on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-secondary !min-h-[42px] !px-4 text-[14px] flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Save PDF / Print</span>
          </button>
        </div>
      </div>

      {/* Main Order Receipt Card */}
      <div className="ns-card bg-white overflow-hidden print:border print:border-neutral-300 print:shadow-none">
        {/* Receipt Top Header */}
        <div className="px-6 py-5 sm:px-8 border-b border-[var(--ns-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--ns-green-50)]/55">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo-dark.svg"
              alt="NutraStation"
              width={132}
              height={28}
              className="w-[125px] h-auto object-contain"
            />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--ns-muted)] border-l border-[var(--ns-line)] pl-3">
              Order Receipt
            </span>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <span className="px-3 py-1 rounded-full bg-white border border-[var(--ns-line)] text-[14px] font-black text-[var(--ns-ink)] tracking-wide">
              #{order.orderNumber}
            </span>
            <span
              className={`px-3 py-1 rounded-full border text-[12px] font-bold capitalize ${
                statusStyles[order.status] || statusStyles.pending
              }`}
            >
              {order.status}
            </span>
          </div>
        </div>

        {/* Timing & Payment Summary Grid */}
        <div className="px-6 py-5 sm:px-8 border-b border-[var(--ns-line)] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[var(--ns-green)] mt-0.5 shrink-0" />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ns-muted)]">
                Order Placed
              </p>
              <p className="font-bold text-[var(--ns-ink)] mt-0.5">
                {placedFormatted} PKT
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Truck className="w-4 h-4 text-[var(--ns-green)] mt-0.5 shrink-0" />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ns-muted)]">
                Estimated Delivery Time
              </p>
              <p className="font-bold text-[var(--ns-ink)] mt-0.5">
                {order.estimatedDelivery} ({estStart} – {estEnd})
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[var(--ns-green)] mt-0.5 shrink-0" />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ns-muted)]">
                Deliver To
              </p>
              <p className="font-bold text-[var(--ns-ink)] mt-0.5">{fullName}</p>
              <p className="text-[13px] text-[var(--ns-muted-2)] leading-snug">
                {fullAddress}
              </p>
              <p className="text-[13px] font-mono text-[var(--ns-ink)] mt-0.5">
                {order.phone}
                {order.email ? ` · ${order.email}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Banknote className="w-4 h-4 text-[var(--ns-green)] mt-0.5 shrink-0" />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ns-muted)]">
                Payment Method
              </p>
              <p className="font-bold text-[var(--ns-ink)] mt-0.5">
                Cash on Delivery (COD)
              </p>
              {order.notes && (
                <p className="text-[12.5px] text-[var(--ns-muted-2)] mt-1">
                  Note: {order.notes}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Itemized Products */}
        <div className="px-6 py-5 sm:px-8 border-b border-[var(--ns-line)]">
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-[var(--ns-muted)] mb-3">
            Order Items ({order.items.length})
          </h2>

          <div className="divide-y divide-[var(--ns-line)]/70">
            {order.items.map((item, idx) => (
              <div
                key={`${item.productId}-${item.variantId}-${idx}`}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-[14.5px]"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[var(--ns-ink)] leading-snug">
                    {item.name}
                  </p>
                  <p className="text-[12.5px] text-[var(--ns-muted)]">
                    {item.variantLabel} · {formatPKR(item.unitPrice)} × {item.qty}
                  </p>
                </div>
                <span className="font-bold text-[var(--ns-ink)] shrink-0">
                  {formatPKR(item.unitPrice * item.qty)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Totals & Total COD Payable */}
        <div className="px-6 py-5 sm:px-8 flex flex-col gap-2.5 text-[14px] bg-neutral-50/50">
          <div className="flex justify-between text-[var(--ns-muted-2)]">
            <span>Subtotal</span>
            <span className="font-medium text-[var(--ns-ink)]">
              {formatPKR(order.subtotal)}
            </span>
          </div>

          {order.discount > 0 && (
            <div className="flex justify-between text-[var(--ns-green)] font-semibold">
              <span>
                Discount{order.discountCode ? ` (${order.discountCode})` : ''}
              </span>
              <span>-{formatPKR(order.discount)}</span>
            </div>
          )}

          <div className="flex justify-between text-[var(--ns-muted-2)]">
            <span>Shipping</span>
            <span className="font-medium text-[var(--ns-ink)]">
              {order.shipping === 0 ? 'Free' : formatPKR(order.shipping)}
            </span>
          </div>

          <div className="mt-2 p-4 rounded-[16px] bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] flex items-center justify-between gap-4">
            <div>
              <p className="text-[14px] font-bold text-[var(--ns-ink)]">
                Total Payable on Cash on Delivery
              </p>
              <p className="text-[12px] text-[var(--ns-muted)]">
                Pay rider in cash upon parcel arrival
              </p>
            </div>
            <span className="text-[22px] sm:text-[24px] font-black text-[var(--ns-green)] shrink-0">
              {formatPKR(order.total)}
            </span>
          </div>

          <div className="pt-3 border-t border-[var(--ns-line)] text-[12px] text-[var(--ns-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <span>
              Questions? {STORE_CONTACT.phoneDisplay} · {STORE_CONTACT.email}
            </span>
            <span>{STORE_CONTACT.address}</span>
          </div>
        </div>
      </div>

      {/* Bottom Store Navigation (Hidden when printing) */}
      <div className="print:hidden flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        <Link
          href="/"
          className="w-full sm:w-auto btn-primary !min-h-[48px] !px-8 text-[15px]"
        >
          <span>Continue shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <a
          href={waShareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-full sm:w-auto btn-secondary !min-h-[48px] !px-7 text-[15px] flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)] group-hover:text-white transition-colors" />
          <span>Confirm with NutraStation</span>
        </a>
      </div>
    </div>
  );
}
