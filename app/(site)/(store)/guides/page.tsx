import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { GUIDES } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Organic Skincare & Superfood Guides in Pakistan | NutraStation',
  },
  description:
    'Usage routines, skincare mixing guides, and organic superfood articles for Ubtan, Multani Mitti, Kasturi Haldi, Beetroot Powder & Moringa Capsules in Pakistan.',
  alternates: {
    canonical: `${SITE_URL}/guides`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: `${SITE_URL}/guides`,
    siteName: 'NutraStation',
    title: 'NutraStation Wellness & Skincare Guides',
    description:
      'Learn how to get the best results from organic Ubtan, Multani Mitti, Beetroot, Haldi & Moringa.',
  },
};

export default function GuidesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
    ],
  };

  return (
    <div className="ns-container py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Breadcrumbs items={[{ label: 'Guides' }]} />

      <div className="max-w-[960px] mx-auto py-8 flex flex-col gap-10">
        <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-10">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--ns-green)] uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>NutraStation Journal</span>
          </div>
          <h1 className="text-[clamp(30px,3.2vw,44px)] font-black text-[var(--ns-ink)] mt-1">
            Skincare &amp; Superfood Guides
          </h1>
          <p className="text-[16.5px] text-[var(--ns-muted-2)] mt-2 leading-relaxed max-w-[680px]">
            Practical mixing recipes, daily wellness routines, and purity guides for NutraGlow natural face masks and NutraHealth organic superfoods in Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="ns-card p-7 bg-white flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-[12.5px] font-semibold text-[var(--ns-green)]">
                  <span>{guide.category}</span>
                  <span className="text-[var(--ns-muted)] font-medium">{guide.readTime}</span>
                </div>
                <h2 className="text-[21px] font-black text-[var(--ns-ink)] leading-snug">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-[var(--ns-green)] transition-colors">
                    {guide.title}
                  </Link>
                </h2>
                <p className="text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                  {guide.excerpt}
                </p>
              </div>

              <Link
                href={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--ns-green)] hover:underline w-fit"
              >
                <span>Read full guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
