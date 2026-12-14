import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { TrackOrderClient } from '@/components/store/TrackOrderClient';
import { FREE_DELIVERY_COPY, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Track Your Order — Nationwide COD Delivery Status | NutraStation Pakistan',
  },
  description:
    'Check your NutraStation Cash on Delivery (COD) order status and estimated delivery timeline anywhere in Pakistan using your order number and mobile number.',
  alternates: {
    canonical: `${SITE_URL}/track-order`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: `${SITE_URL}/track-order`,
    siteName: 'NutraStation',
    title: 'Track Your NutraStation Order | Pakistan COD Delivery',
    description:
      'Enter your NutraStation order number and mobile number to check live Cash on Delivery status.',
  },
};

export default function TrackOrderPage() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Track Order', item: `${SITE_URL}/track-order` },
    ],
  };

  return (
    <div className="ns-container py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Breadcrumbs items={[{ label: 'Track Order' }]} />

      <div className="max-w-[760px] mx-auto py-8 flex flex-col gap-8">
        <div>
          <span className="text-[13px] font-semibold text-[var(--ns-green)] uppercase tracking-wider">
            Cash on Delivery Pakistan
          </span>
          <h1 className="text-[clamp(30px,3.2vw,44px)] font-black text-[var(--ns-ink)] mt-1">
            Track Your Order
          </h1>
          <p className="text-[16px] text-[var(--ns-muted-2)] mt-2 leading-relaxed">
            Enter your order number (e.g. <strong>NS1005</strong>) and the mobile number used at checkout. Standard delivery takes 2–5 working days nationwide ({FREE_DELIVERY_COPY.short}).
          </p>
        </div>

        <TrackOrderClient waNumber={waNumber} />

        <div className="flex flex-wrap gap-3 text-[14px] pt-2">
          <Link href="/policies/shipping" className="text-[var(--ns-green)] font-semibold hover:underline">
            Shipping Policy
          </Link>
          <span className="text-[var(--ns-muted)]">·</span>
          <Link href="/faq" className="text-[var(--ns-green)] font-semibold hover:underline">
            Frequently Asked Questions
          </Link>
          <span className="text-[var(--ns-muted)]">·</span>
          <Link href="/products" className="text-[var(--ns-green)] font-semibold hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
