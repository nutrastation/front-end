import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { SITE_FAQS, PRODUCT_SEO } from '@/lib/seo';
import { PRODUCTS } from '@/lib/seed-data';
import { SITE_URL, STORE_CONTACT } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Frequently Asked Questions (FAQ) — COD, Pricing & Usage | NutraStation Pakistan',
  },
  description:
    'Answers to common questions about NutraStation organic skincare masks, beetroot powder, moringa capsules, haldi, Cash on Delivery nationwide, free delivery Rs. 1,999+ & returns.',
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: `${SITE_URL}/faq`,
    siteName: 'NutraStation',
    title: 'NutraStation Pakistan FAQ — COD, Usage, Purity & Delivery',
    description:
      'Everything you need to know about ordering organic skincare and superfoods across Pakistan with Cash on Delivery.',
  },
};

export default function FaqPage() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';
  const allFaqItems = SITE_FAQS.flatMap((group) => group.items);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE_URL}/faq` },
    ],
  };

  return (
    <div className="ns-container py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Breadcrumbs items={[{ label: 'FAQ' }]} />

      <div className="max-w-[900px] mx-auto py-8 flex flex-col gap-10">
        <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-10">
          <span className="text-[13px] font-semibold text-[var(--ns-green)] uppercase tracking-wider">
            Help Center
          </span>
          <h1 className="text-[clamp(30px,3.2vw,44px)] font-black text-[var(--ns-ink)] mt-1">
            Frequently Asked Questions
          </h1>
          <p className="text-[16.5px] text-[var(--ns-muted-2)] mt-2 leading-relaxed">
            Clear answers on Cash on Delivery across Pakistan, free delivery on orders Rs. 1,999+, usage routines, medical safety guidance, and storage.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href="/track-order" className="btn-primary !min-h-[44px] !px-6 text-[14px]">
              Track your order
            </Link>
            <Link href="/products" className="btn-secondary !min-h-[44px] !px-6 text-[14px]">
              Shop all products
            </Link>
          </div>
        </div>

        {SITE_FAQS.map((section) => (
          <section key={section.category} className="flex flex-col gap-4">
            <h2 className="text-[22px] sm:text-[26px] font-black text-[var(--ns-ink)]">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {section.items.map((item) => (
                <div key={item.question} className="ns-card p-6 bg-white flex flex-col gap-2">
                  <h3 className="text-[16.5px] font-bold text-[var(--ns-ink)]">
                    {item.question}
                  </h3>
                  <p className="text-[15px] text-[var(--ns-muted-2)] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Direct Product Quick Links */}
        <section className="ns-card p-6 sm:p-8 bg-white flex flex-col gap-4">
          <h2 className="text-[20px] font-black text-[var(--ns-ink)]">
            Product-Specific FAQs &amp; Pricing
          </h2>
          <p className="text-[14.5px] text-[var(--ns-muted)]">
            Every product page includes a 6-question FAQ covering exact price, how to use, taste/texture, doctor-first safety notes, COD delivery, and storage:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="flex items-center justify-between px-4 py-2.5 rounded-[14px] border border-[var(--ns-line)] hover:border-[var(--ns-green)] text-[14px] font-semibold text-[var(--ns-ink)] transition-colors"
              >
                <span>{PRODUCT_SEO[p.slug]?.h1 || p.name}</span>
                <ArrowRight className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Still have questions */}
        <div className="ns-card p-7 bg-[var(--ns-green-50)]/60 border-[var(--ns-green-100)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[19px] font-black text-[var(--ns-ink)]">
              Still need help?
            </h2>
            <p className="text-[14px] text-[var(--ns-muted-2)] mt-0.5">
              Reach us on WhatsApp ({STORE_CONTACT.phoneDisplay}) or email {STORE_CONTACT.email}.
            </p>
          </div>
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
              'Hi NutraStation! I have a question.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[46px] !px-6 text-[14.5px] flex items-center gap-2 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
