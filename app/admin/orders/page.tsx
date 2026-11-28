import Link from 'next/link';
import { getAllOrders } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';
import { MessageCircle } from 'lucide-react';

export const revalidate = 0;

export default async function AdminOrdersPage() {
  const orders = await getAllOrders();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
            Orders ({orders.length})
          </h1>
          <p className="text-[15px] text-[var(--ns-muted)]">
            Manage customer deliveries, confirmations, and fulfillment.
          </p>
        </div>
      </div>

      <div className="ns-card p-6 bg-white flex flex-col gap-4 shadow-xs">
        {orders.length === 0 ? (
          <div className="py-16 text-center text-[var(--ns-muted)]">
            <p className="text-[16px] font-semibold">No orders yet.</p>
            <p className="text-[14px] mt-1">
              New Cash on Delivery orders from the storefront will automatically appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="border-b border-[var(--ns-line)] text-[var(--ns-muted)] text-[12px] uppercase tracking-wider">
                  <th className="py-3 px-3">Order #</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Phone</th>
                  <th className="py-3 px-3">City</th>
                  <th className="py-3 px-3">Total</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ns-line)]">
                {orders.map((order) => {
                  const dateStr = new Date(order.createdAt).toLocaleDateString(
                    'en-PK',
                    {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    }
                  );

                  const waUrl = `https://wa.me/${order.phone.replace(
                    /[^0-9]/g,
                    ''
                  )}?text=${encodeURIComponent(
                    `Hi ${order.firstName}! NutraStation order #${order.orderNumber} for ${formatPKR(
                      order.total
                    )} to ${order.city}. Confirming delivery address: ${order.address}.`
                  )}`;

                  return (
                    <tr key={order.id} className="hover:bg-neutral-50/70">
                      <td className="py-3.5 px-3 font-bold text-[var(--ns-ink)]">
                        <Link
                          href={`/admin/orders/${order.orderNumber}`}
                          className="hover:text-[var(--ns-green)] hover:underline"
                        >
                          #{order.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3.5 px-3 text-[13px] text-[var(--ns-muted)] whitespace-nowrap">
                        {dateStr}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-[var(--ns-ink)]">
                        {order.firstName} {order.lastName || ''}
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[13px]">
                        {order.phone}
                      </td>
                      <td className="py-3.5 px-3 font-medium">{order.city}</td>
                      <td className="py-3.5 px-3 font-bold text-[var(--ns-green)]">
                        {formatPKR(order.total)}
                      </td>
                      <td className="py-3.5 px-3">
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
                      <td className="py-3.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-whatsapp)] hover:bg-[var(--ns-green-100)] transition-colors"
                            title="Confirm on WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4 fill-current stroke-none" />
                          </a>
                          <Link
                            href={`/admin/orders/${order.orderNumber}`}
                            className="px-3 py-1 rounded-full border border-[var(--ns-green)] text-[12.5px] font-semibold text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-colors"
                          >
                            Manage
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
