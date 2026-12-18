import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { SITE_URL, STORE_CONTACT } from '@/lib/site';

interface PolicyProps {
  params: Promise<{ slug: string }>;
}

const POLICIES: Record<
  string,
  { title: string; subtitle: string; content: React.ReactNode }
> = {
  shipping: {
    title: 'Shipping Policy',
    subtitle: 'Fast, secure nationwide Cash on Delivery across Pakistan.',
    content: (
      <>
        <h2 className="text-[20px] font-bold text-[var(--ns-ink)]">Nationwide Delivery</h2>
        <p>
          We deliver to all cities and towns across Pakistan via reputable courier partners including Leopard Courier, PostEx, and Trax.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Delivery Rates</h2>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li><strong>Free delivery on orders Rs. 1,999+:</strong> Applies automatically across Pakistan.</li>
          <li><strong>Orders below Rs. 1,999:</strong> Standard nationwide delivery fee of Rs. 250.</li>
        </ul>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Delivery Timelines</h2>
        <p>
          Major cities (Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad) typically receive orders within 2 to 4 working days. Other regions receive deliveries in 3 to 5 working days.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Order Confirmation</h2>
        <p>
          To prevent bogus bookings, our customer support team confirms every order via WhatsApp or phone call prior to dispatch.
        </p>
      </>
    ),
  },
  refund: {
    title: 'Returns & Refund Policy',
    subtitle: 'Our 100% satisfaction and replacement guarantee.',
    content: (
      <>
        <h2 className="text-[20px] font-bold text-[var(--ns-ink)]">Damaged or Incorrect Items</h2>
        <p>
          If your parcel arrives damaged or with incorrect contents, please message our WhatsApp customer service within 48 hours of receipt with clear photos of the packaging. We will send a complimentary replacement at no additional cost.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Organic Product Integrity</h2>
        <p>
          Due to the organic, preservative-free nature of our skincare masks and superfoods, opened or used items cannot be returned for hygiene and health safety reasons.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Order Cancellation</h2>
        <p>
          You may cancel an order before it has been dispatched by messaging us on WhatsApp. Once handed over to the courier, cancellations cannot be accepted.
        </p>
      </>
    ),
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How NutraStation collects, uses and protects your data.',
    content: (
      <>
        <h2 className="text-[20px] font-bold text-[var(--ns-ink)]">Information We Collect</h2>
        <p>
          When you place an order on NutraStation, we collect necessary contact information including your full name, phone number, delivery address, city, and optional email address.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">How Your Information is Used</h2>
        <p>
          Your information is solely utilized to process your purchase, verify Cash on Delivery via WhatsApp, and arrange doorstep courier delivery. We do not sell or rent customer data to third-party advertisers.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Security</h2>
        <p>
          Our database uses industry-standard encryption and strict Row Level Security (RLS) to ensure customer records are safeguarded.
        </p>
      </>
    ),
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Standard rules and guidelines governing the use of NutraStation.',
    content: (
      <>
        <h2 className="text-[20px] font-bold text-[var(--ns-ink)]">General Terms</h2>
        <p>
          By browsing or ordering through NutraStation, you agree to comply with our store terms and conditions. All prices are listed in Pakistani Rupees (PKR) and include applicable local duties.
        </p>

        <h2 className="text-[20px] font-bold text-[var(--ns-ink)] mt-4">Botanical & Wellness Disclaimer</h2>
        <p>
          NutraStation herbal products, clays, and superfood powders are traditional natural preparations. They are not intended to diagnose, treat, cure, or prevent any medical condition. Please perform a patch test before first use.
        </p>
      </>
    ),
  },
};

export async function generateMetadata({ params }: PolicyProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) return { title: 'Policy' };
  return {
    title: policy.title,
    description: policy.subtitle,
    alternates: {
      canonical: `${SITE_URL}/policies/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  return [
    { slug: 'shipping' },
    { slug: 'refund' },
    { slug: 'privacy' },
    { slug: 'terms' },
  ];
}

export default async function PolicyPage({ params }: PolicyProps) {
  const { slug } = await params;
  const policy = POLICIES[slug];

  if (!policy) {
    notFound();
  }

  return (
    <div className="ns-container py-6">
      <Breadcrumbs items={[{ label: policy.title }]} />

      <div className="max-w-[760px] mx-auto py-10 flex flex-col gap-8">
        <div>
          <h1 className="text-[clamp(30px,3.2vw,44px)] font-black text-[var(--ns-ink)]">
            {policy.title}
          </h1>
          <p className="text-[17px] text-[var(--ns-muted)] mt-1.5">
            {policy.subtitle}
          </p>
        </div>

        <div className="ns-card p-8 sm:p-12 flex flex-col gap-4 text-[15.5px] text-[var(--ns-muted-2)] leading-relaxed shadow-xs">
          {policy.content}

          <div className="mt-6 pt-5 border-t border-[var(--ns-line)] text-[14px] text-[var(--ns-muted)] flex flex-col gap-1">
            <p className="font-semibold text-[var(--ns-ink)]">
              NutraStation Customer Care
            </p>
            <p>
              Phone / WhatsApp:{' '}
              <a
                href={STORE_CONTACT.phoneHref}
                className="text-[var(--ns-green)] font-medium hover:underline"
              >
                {STORE_CONTACT.phoneDisplay}
              </a>{' '}
              · Email:{' '}
              <a
                href={STORE_CONTACT.emailHref}
                className="text-[var(--ns-green)] font-medium hover:underline"
              >
                {STORE_CONTACT.email}
              </a>
            </p>
            <p>Address: {STORE_CONTACT.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
