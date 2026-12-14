import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductGrid } from '@/components/store/ProductGrid';
import { CollectionToolbar } from '@/components/store/CollectionToolbar';
import { getProducts } from '@/lib/data/products';
import { COLLECTION_SEO } from '@/lib/seo';
import { FREE_DELIVERY_COPY, SITE_URL } from '@/lib/site';

interface ProductsPageProps {
  searchParams: Promise<{ concern?: string; sort?: string; q?: string }>;
}

const allSeo = COLLECTION_SEO.all;

export const metadata: Metadata = {
  title: { absolute: allSeo.title },
  description: allSeo.description,
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: `${SITE_URL}/products`,
    siteName: 'NutraStation',
    title: allSeo.title,
    description: allSeo.description,
    images: [
      {
        url: `${SITE_URL}/hero/slide-1.webp`,
        width: 1200,
        height: 630,
        alt: allSeo.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: allSeo.title,
    description: allSeo.description,
    images: [`${SITE_URL}/hero/slide-1.webp`],
  },
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { concern, sort, q } = await searchParams;

  const products = await getProducts({
    category: 'all',
    concern,
    query: q,
    sort: (sort as 'featured' | 'price-asc' | 'price-desc' | 'newest') || 'featured',
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
    ],
  };

  return (
    <div className="ns-container py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Breadcrumbs items={[{ label: 'Products' }]} />

      {/* Outlined --ns-green-50 Banner */}
      <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-12 mb-8">
        <div className="max-w-[700px] flex flex-col gap-3">
          <h1 className="text-[clamp(32px,3.4vw,46px)] font-black text-[var(--ns-ink)]">
            {allSeo.h1}
          </h1>

          <p className="text-[17px] text-[var(--ns-muted-2)] leading-relaxed">
            {allSeo.bannerCopy}
          </p>

          <div className="flex items-center gap-2.5 flex-wrap pt-2">
            <span className="px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[13px] font-semibold text-[var(--ns-ink)] shadow-xs">
              Buy 4, get 1 free
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[13px] font-semibold text-[var(--ns-ink)] shadow-xs">
              {FREE_DELIVERY_COPY.short}
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[13px] font-semibold text-[var(--ns-ink)] shadow-xs">
              Cash on Delivery
            </span>
          </div>
        </div>
      </div>

      {/* Toolbar (Category tabs, sort, count) */}
      <CollectionToolbar
        currentCategory="all"
        totalProducts={products.length}
        currentSort={sort || 'featured'}
      />

      {concern && (
        <div className="mb-6 flex items-center gap-2 text-[14px] text-[var(--ns-muted)]">
          <span>Filtering by concern:</span>
          <span className="font-semibold text-[var(--ns-green)] bg-[var(--ns-green-50)] px-3 py-1 rounded-full border border-[var(--ns-green-100)]">
            {concern}
          </span>
        </div>
      )}

      <ProductGrid
        products={products}
        emptyMessage={
          concern
            ? `No products found matching "${concern}".`
            : 'No products match this filter.'
        }
      />

      <div className="mt-12 pt-8 border-t border-[var(--ns-line)] flex flex-wrap items-center gap-3 text-[14px]">
        <span className="font-semibold text-[var(--ns-ink)]">Collections & guides:</span>
        <Link
          href="/collections/nutraglow"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-medium hover:border-[var(--ns-green)]"
        >
          NutraGlow Face Masks
        </Link>
        <Link
          href="/collections/nutrahealth"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-medium hover:border-[var(--ns-green)]"
        >
          NutraHealth Superfoods
        </Link>
        <Link
          href="/collections/combos"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-medium hover:border-[var(--ns-green)]"
        >
          Gift Box Combos
        </Link>
        <Link
          href="/guides"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-medium hover:border-[var(--ns-green)]"
        >
          Wellness Guides
        </Link>
        <Link
          href="/faq"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-medium hover:border-[var(--ns-green)]"
        >
          FAQ
        </Link>
      </div>
    </div>
  );
}
