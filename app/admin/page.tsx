import Link from 'next/link';
import {
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { getAllOrders } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';

export const revalidate = 0; // Dynamic admin dashboard

export default async function AdminOverviewPage() {
  const orders = await getAllOrders();

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const confirmedOrders = orders.filter((o) => o.status === 'confirmed');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
            Store Overview
          </h1>
          <p className="text-[15px] text-[var(--ns-muted)] mt-1">
            Real-time orders, cash-on-delivery tracking, and catalogue health.
          </p>
        </div>

        <Link
          href="/admin/orders"
          className="btn-primary !min-h-[44px] !px-5 text-[14px] self-start sm:self-auto"
        >
          View all orders
        </Link>
      </div>

      {/* KPI Cards (§9) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Orders */}
        <div className="ns-card p-5 bg-white flex flex-col justify-between gap-3 shadow-xs">
          <div className="flex items-center justify-between text-[var(--ns-muted)]">
            <span className="text-[13px] font-semibold uppercase tracking-wider">
              Total Orders
            </span>
            <ShoppingBag className="w-4 h-4 text-[var(--ns-green)]" />
          </div>
          <div className="text-[32px] font-black text-[var(--ns-ink)]">
            {totalOrders}
          </div>
          <p className="text-[12px] text-[var(--ns-muted)]">
            Sequential format: NS1001+
          </p>
        </div>

        {/* Card 2: Pending COD */}
        <div className="ns-card p-5 bg-white flex flex-col justify-between gap-3 shadow-xs border-amber-200 bg-amber-50/20">
          <div className="flex items-center justify-between text-amber-700">
            <span className="text-[13px] font-semibold uppercase tracking-wider">
              Pending COD
            </span>
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-[32px] font-black text-amber-900">
            {pendingOrders.length}
          </div>
          <p className="text-[12px] text-amber-700">
            Requires WhatsApp confirmation
          </p>
        </div>

        {/* Card 3: Dispatched / Confirmed */}
        <div className="ns-card p-5 bg-white flex flex-col justify-between gap-3 shadow-xs">
          <div className="flex items-center justify-between text-[var(--ns-green)]">
            <span className="text-[13px] font-semibold uppercase tracking-wider">
              Confirmed / In Transit
            </span>
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="text-[32px] font-black text-[var(--ns-ink)]">
            {confirmedOrders.length}
          </div>
          <p className="text-[12px] text-[var(--ns-muted)]">
            2–5 working days nationwide
          </p>
        </div>

        {/* Card 4: Revenue */}
        <div className="ns-card p-5 bg-white flex flex-col justify-between gap-3 shadow-xs">
          <div className="flex items-center justify-between text-[var(--ns-muted)]">
            <span className="text-[13px] font-semibold uppercase tracking-wider">
              COD Volume
            </span>
            <TrendingUp className="w-4 h-4 text-[var(--ns-green)]" />
          </div>
          <div className="text-[28px] font-black text-[var(--ns-ink)]">
            {formatPKR(totalRevenue)}
          </div>
          <p className="text-[12px] text-[var(--ns-muted)]">
            Gross Cash on Delivery
          </p>
        </div>
      </div>

      {/* Recent Orders Table (§9) */}
      <div className="ns-card p-6 bg-white flex flex-col gap-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-[var(--ns-line)] pb-4">
          <h2 className="text-[18px] font-bold text-[var(--ns-ink)]">
            Recent Orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-[13.5px] font-semibold text-[var(--ns-green)] hover:underline flex items-center gap-1"
          >
            <span>View full table</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="py-12 text-center text-[var(--ns-muted)]">
            <p className="text-[15px]">No orders placed yet.</p>
            <p className="text-[13px] mt-1">
              Orders submitted through the storefront will appear here instantly.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="border-b border-[var(--ns-line)] text-[var(--ns-muted)] text-[12.5px] uppercase tracking-wider">
                  <th className="py-3 px-2">Order</th>
                  <th className="py-3 px-2">Customer</th>
                  <th className="py-3 px-2">City</th>
                  <th className="py-3 px-2">Total</th>
                  <th className="py-3 px-2">Status</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ns-line)]">
                {orders.slice(0, 5).map((order) => {
                  const waConfirmUrl = `https://wa.me/${order.phone.replace(
                    /[^0-9]/g,
                    ''
                  )}?text=${encodeURIComponent(
                    `Hi ${order.firstName}! This is NutraStation customer care confirming your order #${order.orderNumber} of ${formatPKR(
                      order.total
                    )} to ${order.city}. Should we dispatch your parcel?`
                  )}`;

                  return (
                    <tr key={order.id} className="hover:bg-neutral-50/70">
                      <td className="py-3.5 px-2 font-bold text-[var(--ns-ink)]">
                        <Link
                          href={`/admin/orders/${order.orderNumber}`}
                          className="hover:text-[var(--ns-green)] hover:underline"
                        >
                          #{order.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3.5 px-2">
                        <p className="font-semibold text-[var(--ns-ink)]">
                          {order.firstName} {order.lastName || ''}
                        </p>
                        <p className="text-[12px] text-[var(--ns-muted)]">
                          {order.phone}
                        </p>
                      </td>
                      <td className="py-3.5 px-2 font-medium">{order.city}</td>
                      <td className="py-3.5 px-2 font-bold text-[var(--ns-green)]">
                        {formatPKR(order.total)}
                      </td>
                      <td className="py-3.5 px-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold capitalize ${
                            order.status === 'delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : order.status === 'confirmed'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={waConfirmUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-whatsapp)] hover:bg-[var(--ns-green-100)] transition-colors"
                            title="Confirm on WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4 fill-current stroke-none" />
                          </a>
                          <Link
                            href={`/admin/orders/${order.orderNumber}`}
                            className="text-[13px] font-semibold text-[var(--ns-green)] hover:underline"
                          >
                            Details
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
