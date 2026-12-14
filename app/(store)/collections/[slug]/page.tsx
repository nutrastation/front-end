import { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductGrid } from '@/components/store/ProductGrid';
import { CollectionToolbar } from '@/components/store/CollectionToolbar';
import { Newsletter } from '@/components/store/Newsletter';
import { getProducts } from '@/lib/data/products';
import { COLLECTION_SEO } from '@/lib/seo';
import { FREE_DELIVERY_COPY, SITE_URL } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ concern?: string; sort?: string; q?: string }>;
}

const TITLES: Record<string, string> = {
  all: 'Shop all',
  nutraglow: 'NutraGlow',
  nutrahealth: 'NutraHealth',
  nutracare: 'NutraCare',
  combos: 'Combos',
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seo = COLLECTION_SEO[slug];
  const fullTitle = seo?.title || `${TITLES[slug] || 'Collection'} | NutraStation`;
  const description =
    seo?.description || 'Explore NutraStation organic skincare and superfood collection in Pakistan.';
  const canonicalUrl = `${SITE_URL}${seo?.canonicalPath || `/collections/${slug}`}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_PK',
      url: canonicalUrl,
      siteName: 'NutraStation',
      title: fullTitle,
      description,
      images: [
        {
          url: `${SITE_URL}/hero/slide-1.webp`,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`${SITE_URL}/hero/slide-1.webp`],
    },
  };
}

export async function generateStaticParams() {
  return [
    { slug: 'nutraglow' },
    { slug: 'nutrahealth' },
    { slug: 'nutracare' },
    { slug: 'combos' },
  ];
}

export default async function CollectionPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { concern, sort, q } = await searchParams;

  if (slug === 'all') {
    const qs = new URLSearchParams();
    if (concern) qs.set('concern', concern);
    if (sort) qs.set('sort', sort);
    if (q) qs.set('q', q);
    const querySuffix = qs.toString();
    permanentRedirect(querySuffix ? `/products?${querySuffix}` : '/products');
  }

  const validSlugs = ['all', 'nutraglow', 'nutrahealth', 'nutracare', 'combos'];
  if (!validSlugs.includes(slug)) {
    notFound();
  }

  const title = TITLES[slug];
  const seo = COLLECTION_SEO[slug];
  const canonicalUrl = `${SITE_URL}/collections/${slug}`;

  const products = await getProducts({
    category: slug,
    concern,
    query: q,
    sort: (sort as 'featured' | 'price-asc' | 'price-desc' | 'newest') || 'featured',
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/products` },
      { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl },
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: seo?.h1 || title,
    description: seo?.description,
    url: canonicalUrl,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/products/${p.slug}`,
        name: p.name,
      })),
    },
  };

  return (
    <div className="ns-container py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* 1. Visible Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Shop', href: '/products' },
          { label: title },
        ]}
      />

      {/* 2. Outlined --ns-green-50 Banner (§5.2) */}
      <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-12 mb-8">
        <div className="max-w-[740px] flex flex-col gap-3">
          <h1 className="text-[clamp(30px,3.2vw,44px)] font-black text-[var(--ns-ink)]">
            {seo?.h1 || title}
          </h1>

          <p className="text-[17px] text-[var(--ns-muted-2)] leading-relaxed">
            {seo?.bannerCopy}
          </p>

          {/* Pills */}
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

      {/* 3. Toolbar (Category tabs, sort, count) */}
      <CollectionToolbar
        currentCategory={slug}
        totalProducts={products.length}
        currentSort={sort || 'featured'}
      />

      {/* Active Concern Filter notice if any */}
      {concern && (
        <div className="mb-6 flex items-center gap-2 text-[14px] text-[var(--ns-muted)]">
          <span>Filtering by concern:</span>
          <span className="font-semibold text-[var(--ns-green)] bg-[var(--ns-green-50)] px-3 py-1 rounded-full border border-[var(--ns-green-100)]">
            {concern}
          </span>
        </div>
      )}

      {/* 4. NutraCare special case (§5.2) or Product Grid */}
      {slug === 'nutracare' ? (
        <div className="py-16 text-center ns-card p-12 bg-white">
          <div className="max-w-[500px] mx-auto flex flex-col items-center gap-4">
            <h2 className="text-[26px] font-black text-[var(--ns-ink)]">
              NutraCare is coming soon.
            </h2>
            <p className="text-[15px] text-[var(--ns-muted-2)] leading-relaxed">
              We are working on restorative organic hair and body oils. Subscribe to be the first to know when NutraCare drops.
            </p>
            <div className="w-full mt-4">
              <Newsletter />
            </div>
          </div>
        </div>
      ) : (
        <ProductGrid
          products={products}
          emptyMessage={
            concern
              ? `No products found matching "${concern}".`
              : 'No products match this filter.'
          }
        />
      )}

      {/* Cross-collection & helpful internal links */}
      <div className="mt-12 pt-8 border-t border-[var(--ns-line)] flex flex-wrap items-center gap-3 text-[14px]">
        <span className="font-semibold text-[var(--ns-ink)]">Explore more:</span>
        <Link
          href="/collections/combos"
          className="px-3.5 py-1.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] font-semibold hover:underline"
        >
          Value Combos (Save up to 33%)
        </Link>
        <Link
          href="/products"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] text-[var(--ns-ink)] font-medium hover:border-[var(--ns-green)]"
        >
          Shop All Products
        </Link>
        <Link
          href="/guides"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] text-[var(--ns-ink)] font-medium hover:border-[var(--ns-green)]"
        >
          Skincare & Superfood Guides
        </Link>
        <Link
          href="/faq"
          className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] text-[var(--ns-ink)] font-medium hover:border-[var(--ns-green)]"
        >
          FAQ & COD Help
        </Link>
      </div>
    </div>
  );
}
