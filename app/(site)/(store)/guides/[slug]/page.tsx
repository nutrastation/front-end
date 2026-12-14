import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { GUIDES, PRODUCT_SEO } from '@/lib/seo';
import { PRODUCTS } from '@/lib/seed-data';
import { formatPKR } from '@/lib/format';
import { SITE_URL } from '@/lib/site';

interface GuideDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: GuideDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return { title: 'Guide Not Found' };

  const canonicalUrl = `${SITE_URL}/guides/${guide.slug}`;
  return {
    title: { absolute: guide.metaTitle },
    description: guide.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'article',
      locale: 'en_PK',
      url: canonicalUrl,
      siteName: 'NutraStation',
      title: guide.metaTitle,
      description: guide.description,
    },
  };
}

export default async function GuideDetailPage({ params }: GuideDetailProps) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const canonicalUrl = `${SITE_URL}/guides/${guide.slug}`;
  const relatedProducts = PRODUCTS.filter((p) =>
    guide.relatedSlugs.includes(p.slug)
  );

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: { '@type': 'Organization', name: 'NutraStation' },
    publisher: { '@type': 'Organization', name: 'NutraStation', url: SITE_URL },
    mainEntityOfPage: canonicalUrl,
  };

  return (
    <div className="ns-container py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Guides', href: '/guides' },
          { label: guide.title },
        ]}
      />

      <article className="max-w-[820px] mx-auto py-8 flex flex-col gap-8">
        <div>
          <div className="flex items-center gap-3 text-[13px] font-semibold text-[var(--ns-green)]">
            <span>{guide.category}</span>
            <span>·</span>
            <span className="text-[var(--ns-muted)]">{guide.readTime}</span>
          </div>
          <h1 className="text-[clamp(28px,3.2vw,42px)] font-black text-[var(--ns-ink)] mt-2 leading-tight">
            {guide.title}
          </h1>
          <p className="text-[17px] text-[var(--ns-muted-2)] mt-3 leading-relaxed">
            {guide.description}
          </p>
        </div>

        <div className="ns-card p-7 sm:p-10 bg-white flex flex-col gap-7">
          {guide.sections.map((sec) => (
            <section key={sec.heading} className="flex flex-col gap-3">
              <h2 className="text-[22px] font-black text-[var(--ns-ink)]">
                {sec.heading}
              </h2>
              {sec.body.map((para, i) => (
                <p
                  key={i}
                  className="text-[15.5px] text-[var(--ns-muted-2)] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        {relatedProducts.length > 0 && (
          <section className="rounded-[24px] border border-[var(--ns-line)] bg-[var(--ns-green-50)]/50 p-6 sm:p-8 flex flex-col gap-4">
            <h2 className="text-[20px] font-black text-[var(--ns-ink)]">
              Featured Products in This Guide
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="flex items-center justify-between gap-3 rounded-[16px] bg-white border border-[var(--ns-line)] px-4 py-3.5 hover:border-[var(--ns-green)] transition-colors"
                >
                  <div>
                    <p className="text-[14.5px] font-bold text-[var(--ns-ink)]">
                      {PRODUCT_SEO[p.slug]?.h1 || p.name}
                    </p>
                    <p className="text-[13px] text-[var(--ns-green)] font-semibold">
                      {formatPKR(p.variants[0]?.price || 0)} · {p.variants[0]?.label}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
