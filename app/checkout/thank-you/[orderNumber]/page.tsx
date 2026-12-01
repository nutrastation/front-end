import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle, SearchX } from 'lucide-react';
import { getOrderByNumber } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';
import { OrderReceipt } from '@/components/store/OrderReceipt';

export const dynamic = 'force-dynamic';

interface ThankYouProps {
  params: Promise<{ orderNumber: string }>;
}

export async function generateMetadata({
  params,
}: ThankYouProps): Promise<Metadata> {
  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber);

  if (!order) {
    return {
      title: `Order #${orderNumber.toUpperCase()} Receipt`,
    };
  }

  return {
    title: `Order #${order.orderNumber} Receipt · ${formatPKR(order.total)}`,
    description: `NutraStation Cash on Delivery order receipt for #${order.orderNumber} — ${order.items.length} item(s), Total ${formatPKR(order.total)}, Delivery in ${order.estimatedDelivery}.`,
    openGraph: {
      title: `NutraStation Order Receipt #${order.orderNumber}`,
      description: `Pay on Delivery (COD): ${formatPKR(order.total)} · Est. Delivery: ${order.estimatedDelivery}`,
    },
  };
}

export default async function ThankYouPage({ params }: ThankYouProps) {
  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber);
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  if (!order) {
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

  return <OrderReceipt order={order} waNumber={waNumber} />;
}
