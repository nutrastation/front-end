import type { Metadata } from 'next';
import { getOrderByNumber } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';
import { OrderReceipt } from '@/components/store/OrderReceipt';
import { OrderReceiptFallback } from '@/components/store/OrderReceiptFallback';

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
      <OrderReceiptFallback orderNumber={orderNumber} waNumber={waNumber} />
    );
  }

  return <OrderReceipt order={order} waNumber={waNumber} />;
}
