import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { getOrderByNumber } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';
import { OrderStatusSelector } from './OrderStatusSelector';

interface OrderDetailProps {
  params: Promise<{ id: string }>;
}

export const revalidate = 0;

export default async function AdminOrderDetailPage({ params }: OrderDetailProps) {
  const { id } = await params;
  const order = await getOrderByNumber(id);

  if (!order) {
    notFound();
  }

  const waConfirmUrl = `https://wa.me/${order.phone.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Assalam-o-Alaikum ${order.firstName}! This is NutraStation customer service.\n\nWe are confirming your order #${order.orderNumber}:\nTotal: ${formatPKR(
      order.total
    )} (Cash on Delivery)\nDelivery Address: ${order.address}, ${order.city}.\n\nPlease reply to confirm so we may dispatch your parcel today!`
  )}`;

  return (
    <div className="flex flex-col gap-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--ns-muted)] hover:text-[var(--ns-green)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to orders</span>
        </Link>

        {/* WhatsApp Confirm Button (§9) */}
        <a
          href={waConfirmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary !min-h-[46px] !px-6 text-[14.5px] flex items-center gap-2 self-start sm:self-auto bg-[var(--ns-whatsapp)] hover:brightness-105 border-none"
        >
          <MessageCircle className="w-4 h-4 fill-white stroke-none" />
          <span>Confirm on WhatsApp</span>
        </a>
      </div>

      {/* Main Order Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--ns-line)]">
        <div>
          <span className="text-[13px] font-bold text-[var(--ns-green)] uppercase tracking-wider">
            Cash on Delivery Order
          </span>
          <h1 className="text-[28px] font-black text-[var(--ns-ink)] mt-0.5">
            Order #{order.orderNumber}
          </h1>
          <p className="text-[14px] text-[var(--ns-muted)]">
            Placed on {new Date(order.createdAt).toLocaleString('en-PK')}
          </p>
        </div>

        {/* Interactive Status Selector */}
        <OrderStatusSelector
          orderId={order.id}
          currentStatus={order.status}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
        {/* Left: Items list & Breakdown */}
        <div className="flex flex-col gap-6">
          <div className="ns-card p-6 bg-white flex flex-col gap-4 shadow-xs">
            <h2 className="text-[17px] font-bold text-[var(--ns-ink)]">
              Order Items ({order.items.length})
            </h2>

            <div className="divide-y divide-[var(--ns-line)]">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[10px] bg-[var(--ns-green-50)] text-[var(--ns-green)] flex items-center justify-center font-bold text-[14px]">
                      {item.qty}x
                    </div>
                    <div>
                      <p className="font-bold text-[15px] text-[var(--ns-ink)]">
                        {item.name}
                      </p>
                      <p className="text-[13px] text-[var(--ns-muted)]">
                        {item.variantLabel} · {formatPKR(item.unitPrice)} each
                      </p>
                    </div>
                  </div>

                  <span className="font-bold text-[15px] text-[var(--ns-ink)]">
                    {formatPKR(item.unitPrice * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals Breakdown */}
            <div className="pt-4 border-t border-[var(--ns-line)] flex flex-col gap-2 text-[14px]">
              <div className="flex justify-between text-[var(--ns-muted)]">
                <span>Subtotal</span>
                <span>{formatPKR(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[var(--ns-green)] font-semibold">
                  <span>Discount</span>
                  <span>-{formatPKR(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--ns-muted)]">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? 'FREE' : formatPKR(order.shipping)}</span>
              </div>
              <div className="flex justify-between text-[18px] font-black text-[var(--ns-ink)] pt-2 border-t border-[var(--ns-line)]">
                <span>Total Due on Delivery</span>
                <span>{formatPKR(order.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Customer & Delivery Info */}
        <div className="flex flex-col gap-6">
          <div className="ns-card p-6 bg-white flex flex-col gap-4 shadow-xs">
            <h2 className="text-[17px] font-bold text-[var(--ns-ink)]">
              Customer Information
            </h2>

            <div className="flex flex-col gap-3 text-[14px]">
              <p className="font-bold text-[16px] text-[var(--ns-ink)]">
                {order.firstName} {order.lastName || ''}
              </p>

              <div className="flex items-center gap-2.5 text-[var(--ns-muted-2)]">
                <Phone className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                <span className="font-mono">{order.phone}</span>
              </div>

              {order.email && (
                <div className="flex items-center gap-2.5 text-[var(--ns-muted-2)]">
                  <Mail className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                  <span>{order.email}</span>
                </div>
              )}

              <div className="flex items-start gap-2.5 text-[var(--ns-muted-2)] pt-2 border-t border-[var(--ns-line)]">
                <MapPin className="w-4 h-4 text-[var(--ns-green)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[var(--ns-ink)]">{order.address}</p>
                  {order.address2 && <p>{order.address2}</p>}
                  <p>
                    {order.city} {order.postalCode ? `- ${order.postalCode}` : ''}
                  </p>
                  <p className="text-[12px] text-[var(--ns-muted)]">Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
