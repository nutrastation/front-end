import Link from 'next/link';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import { getOrderByNumber } from '@/lib/orders-store';
import { formatPKR } from '@/lib/format';

interface ThankYouProps {
  params: Promise<{ orderNumber: string }>;
}

export default async function ThankYouPage({ params }: ThankYouProps) {
  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber);

  // If order is not found, fallback gracefully with the order number
  const customerName = order?.firstName || 'Valued Customer';
  const totalAmount = order ? formatPKR(order.total) : 'Cash on Delivery';
  const address = order
    ? `${order.address}, ${order.city}`
    : 'Provided at checkout';

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';
  const waConfirmText = `Hi NutraStation! I just placed order #${orderNumber} and would like to confirm it.`;

  return (
    <div className="ns-container py-16 max-w-[680px] mx-auto flex flex-col items-center text-center gap-8">
      {/* Green outlined check circle (§5.5) */}
      <div className="w-[84px] h-[84px] rounded-full border-[3px] border-[var(--ns-green)] bg-[var(--ns-green-50)] text-[var(--ns-green)] flex items-center justify-center">
        <CheckCircle2 className="w-12 h-12 stroke-[2.2]" />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[14.5px] font-bold text-[var(--ns-green)] tracking-wider uppercase">
          Order #{orderNumber}
        </span>
        <h1 className="text-[clamp(32px,3.8vw,48px)] font-black text-[var(--ns-ink)]">
          Thank you, {customerName}!
        </h1>
        <p className="text-[17px] text-[var(--ns-muted)] max-w-[480px] mx-auto">
          Your order is confirmed. We will message you on WhatsApp to confirm your delivery address before dispatch.
        </p>
      </div>

      {/* Outlined Details Box (§5.5) */}
      <div className="w-full ns-card p-6 sm:p-8 bg-white flex flex-col gap-4 text-left shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--ns-line)]">
          <span className="text-[14px] text-[var(--ns-muted)] font-medium">
            Payment method
          </span>
          <span className="text-[14.5px] font-bold text-[var(--ns-ink)]">
            Cash on Delivery (COD)
          </span>
        </div>

        <div className="flex items-center justify-between pb-4 border-b border-[var(--ns-line)]">
          <span className="text-[14px] text-[var(--ns-muted)] font-medium">
            Pay on delivery
          </span>
          <span className="text-[18px] font-black text-[var(--ns-green)]">
            {totalAmount}
          </span>
        </div>

        <div className="flex items-center justify-between pb-4 border-b border-[var(--ns-line)]">
          <span className="text-[14px] text-[var(--ns-muted)] font-medium">
            Deliver to
          </span>
          <span className="text-[14px] font-semibold text-[var(--ns-ink)] text-right max-w-[280px]">
            {address}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[14px] text-[var(--ns-muted)] font-medium">
            Estimated delivery
          </span>
          <span className="text-[14px] font-bold text-[var(--ns-ink)]">
            2 to 5 working days
          </span>
        </div>
      </div>

      {/* Action Buttons (§5.5) */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
        <Link
          href="/"
          className="w-full sm:w-auto btn-primary !min-h-[50px] !px-8 text-[15px]"
        >
          <span>Continue shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <a
          href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
            waConfirmText
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto btn-secondary !min-h-[50px] !px-8 text-[15px] flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)]" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
