'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  MapPin,
  User,
  Phone,
  Mail,
  StickyNote,
  Package,
  Banknote,
  Truck,
  Calendar,
} from 'lucide-react';
import { StoredOrder } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ORDER_STATUS_CONFIG,
  ORDER_STATUS_LIST,
  formatOrderDateTimePKT,
  getProductImage,
  getTotalUnits,
  buildCustomerWhatsAppUrl,
} from './order-helpers';

interface OrderDetailContentProps {
  order: StoredOrder;
  onStatusUpdated?: (orderId: string, nextStatus: StoredOrder['status']) => void;
  showFullPageLink?: boolean;
}

export function OrderDetailContent({
  order,
  onStatusUpdated,
  showFullPageLink = false,
}: OrderDetailContentProps) {
  const [status, setStatus] = useState<StoredOrder['status']>(order.status);
  const [savingStatus, setSavingStatus] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const statusMeta = ORDER_STATUS_CONFIG[status] || ORDER_STATUS_CONFIG.pending;
  const totalUnits = getTotalUnits(order);
  const fullName = [order.firstName, order.lastName].filter(Boolean).join(' ');

  const handleStatusChange = async (nextStatus: StoredOrder['status']) => {
    setStatus(nextStatus);
    setSavingStatus(true);
    setSavedNotice(false);

    try {
      const res = await fetch('/api/orders/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order.id, status: nextStatus }),
      });

      if (res.ok) {
        setSavedNotice(true);
        onStatusUpdated?.(order.id, nextStatus);
        setTimeout(() => setSavedNotice(false), 2000);
      }
    } finally {
      setSavingStatus(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(order.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Action & Meta Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-zinc-200/90 rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-[18px] font-bold tracking-tight text-zinc-950">
              #{order.orderNumber}
            </span>
            <Badge variant={statusMeta.badgeVariant}>
              <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
              {statusMeta.label}
            </Badge>
            <Badge variant="outline">Cash on Delivery</Badge>
          </div>
          <div className="flex items-center gap-x-3 gap-y-1 flex-wrap text-[12.5px] text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Placed {formatOrderDateTimePKT(order.createdAt)} PKT
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="inline-flex items-center gap-1">
              <Truck className="w-3.5 h-3.5" />
              Est. {order.estimatedDelivery}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" asChild>
            <Link
              href={`/checkout/thank-you/${order.orderNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Receipt</span>
            </Link>
          </Button>

          {showFullPageLink && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/adminportal/${order.orderNumber}`}>
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Full Page</span>
              </Link>
            </Button>
          )}

          <Button variant="primary" size="sm" asChild>
            <a
              href={buildCustomerWhatsAppUrl(order)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Customer</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Main Shopify 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-4 items-start">
        {/* Left Column: Ordered Items + Payment Summary */}
        <div className="flex flex-col gap-4">
          {/* Items Ordered Card */}
          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-zinc-500" />
                <CardTitle>Ordered Products</CardTitle>
              </div>
              <Badge variant="secondary">
                {order.items.length} product{order.items.length === 1 ? '' : 's'} · {totalUnits} unit
                {totalUnits === 1 ? '' : 's'}
              </Badge>
            </CardHeader>

            <CardContent className="p-0">
              <div className="divide-y divide-zinc-100 border-t border-zinc-100">
                {order.items.map((item, idx) => {
                  const thumb = getProductImage(item.productId);
                  return (
                    <div
                      key={`${item.productId}-${item.variantId}-${idx}`}
                      className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-11 h-11 rounded-lg border border-zinc-200 bg-white overflow-hidden shrink-0 flex items-center justify-center">
                          {thumb ? (
                            <Image
                              src={thumb}
                              alt={item.name}
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          ) : (
                            <Package className="w-4 h-4 text-zinc-400" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-zinc-900 leading-snug">
                            {item.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                            <span className="inline-flex items-center px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 text-[11.5px] font-medium">
                              {item.variantLabel}
                            </span>
                            <span className="text-[12px] text-zinc-500 tabular-nums">
                              {formatPKR(item.unitPrice)} each
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200/70 text-[12.5px] font-bold text-zinc-900 tabular-nums">
                          × {item.qty}
                        </span>
                        <span className="text-[13.5px] font-bold text-zinc-950 min-w-[78px] text-right tabular-nums">
                          {formatPKR(item.unitPrice * item.qty)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Payment Summary Card */}
          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2">
                <Banknote className="w-4 h-4 text-zinc-500" />
                <CardTitle>Payment Summary</CardTitle>
              </div>
              <Badge variant="warning">Collect on Delivery</Badge>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5 text-[13px]">
              <Separator className="mb-1" />
              <div className="flex justify-between text-zinc-600">
                <span>
                  Subtotal ({totalUnits} unit{totalUnits === 1 ? '' : 's'})
                </span>
                <span className="font-medium text-zinc-900 tabular-nums">
                  {formatPKR(order.subtotal)}
                </span>
              </div>

              {order.discount > 0 && (
                <div className="flex justify-between text-[var(--ns-green)] font-medium">
                  <span>
                    Discount{order.discountCode ? ` (${order.discountCode})` : ''}
                  </span>
                  <span className="tabular-nums">-{formatPKR(order.discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-zinc-600">
                <span>Shipping (Standard Courier)</span>
                <span className="font-medium text-zinc-900 tabular-nums">
                  {order.shipping === 0 ? 'Free' : formatPKR(order.shipping)}
                </span>
              </div>

              <Separator className="my-1" />

              <div className="flex items-center justify-between pt-0.5">
                <div>
                  <p className="text-[14px] font-bold text-zinc-950">
                    Total to Collect (COD)
                  </p>
                  <p className="text-[11.5px] text-zinc-500">
                    Cash on Delivery · Pakistan
                  </p>
                </div>
                <span className="text-[18px] font-black text-[var(--ns-green)] tabular-nums">
                  {formatPKR(order.total)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Order Fulfillment Status + Customer & Checkout Info */}
        <div className="flex flex-col gap-4">
          {/* Fulfillment / Status Control Card */}
          <Card>
            <CardHeader className="pb-2.5 flex flex-row items-center justify-between space-y-0">
              <CardTitle>Order Status</CardTitle>
              {savedNotice && (
                <span className="text-[11.5px] font-semibold text-[var(--ns-green)]">
                  Saved ✓
                </span>
              )}
              {savingStatus && (
                <span className="text-[11.5px] text-zinc-400">Updating...</span>
              )}
            </CardHeader>
            <CardContent>
              <Select
                value={status}
                onValueChange={(val) =>
                  handleStatusChange(val as StoredOrder['status'])
                }
                disabled={savingStatus}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select order status" />
                </SelectTrigger>
                <SelectContent>
                  {ORDER_STATUS_LIST.map((s) => (
                    <SelectItem key={s} value={s}>
                      {ORDER_STATUS_CONFIG[s].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Customer Contact Card (All Checkout Contact Fields) */}
          <Card>
            <CardHeader className="pb-2.5 flex flex-row items-center gap-2 space-y-0">
              <User className="w-4 h-4 text-zinc-500" />
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-[13px]">
              <Separator />

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Full Name
                </p>
                <p className="font-semibold text-zinc-900 mt-0.5">{fullName}</p>
                <p className="text-[11.5px] text-zinc-500">
                  First: {order.firstName} · Last: {order.lastName || '—'}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Mobile Number
                </p>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-zinc-900">
                    <Phone className="w-3.5 h-3.5 text-zinc-400" />
                    {order.phone}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-zinc-500 hover:text-zinc-900 px-2 py-0.5 rounded border border-zinc-200 bg-zinc-50 cursor-pointer"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3 h-3 text-[var(--ns-green)]" />
                        <span className="text-[var(--ns-green)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Email Address
                </p>
                <p className="inline-flex items-center gap-1.5 text-zinc-800 mt-0.5 break-all">
                  <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{order.email || 'Not provided'}</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address Card (All Checkout Address Fields) */}
          <Card>
            <CardHeader className="pb-2.5 flex flex-row items-center gap-2 space-y-0">
              <MapPin className="w-4 h-4 text-zinc-500" />
              <CardTitle>Delivery Address</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 text-[13px]">
              <Separator className="mb-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Street Address
                </p>
                <p className="font-medium text-zinc-900 mt-0.5 leading-snug">
                  {order.address}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Apartment / Area / Landmark
                </p>
                <p className="text-zinc-700 mt-0.5">
                  {order.address2 || 'Not provided'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    City
                  </p>
                  <p className="font-semibold text-zinc-900 mt-0.5">{order.city}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Postal Code
                  </p>
                  <p className="font-mono text-zinc-800 mt-0.5">
                    {order.postalCode || '—'}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Country
                </p>
                <p className="text-zinc-700 mt-0.5">Pakistan</p>
              </div>
            </CardContent>
          </Card>

          {/* Customer Delivery Notes Card */}
          <Card>
            <CardHeader className="pb-2.5 flex flex-row items-center gap-2 space-y-0">
              <StickyNote className="w-4 h-4 text-zinc-500" />
              <CardTitle>Order Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Separator className="mb-2.5" />
              {order.notes ? (
                <div className="rounded-lg bg-amber-50/70 border border-amber-200/80 p-3 text-[13px] text-amber-950 leading-relaxed">
                  {order.notes}
                </div>
              ) : (
                <p className="text-[13px] text-zinc-400 italic">
                  No special delivery instructions entered by customer.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
