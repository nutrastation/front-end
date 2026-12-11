import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductGrid } from '@/components/store/ProductGrid';
import { CollectionToolbar } from '@/components/store/CollectionToolbar';
import { Newsletter } from '@/components/store/Newsletter';
import { getProducts } from '@/lib/data/products';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ concern?: string; sort?: string; q?: string }>;
}

const DESCRIPTIONS: Record<string, string> = {
  all: 'Every NutraStation blend, from face masks to superfood powders.',
  nutraglow:
    'Natural face masks and ubtans for clear, glowing skin. Mix with rose water, milk or yogurt.',
  nutrahealth: 'Organic powders, capsules and teas for everyday wellness.',
  nutracare: 'NutraCare is coming soon.',
combos: 'Curated combo packs at one price, with Cash on Delivery.',
};

const TITLES: Record<string, string> = {
  all: 'Shop all',
  nutraglow: 'NutraGlow',
  nutrahealth: 'NutraHealth',
  nutracare: 'NutraCare',
  combos: 'Combos',
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const title = TITLES[slug] || 'Collection';
  const description = DESCRIPTIONS[slug] || 'Explore NutraStation organic collection';

  return {
    title,
    description,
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
  const description = DESCRIPTIONS[slug];

  // Fetch products
  const products = await getProducts({
    category: slug,
    concern,
    query: q,
    sort: (sort as 'featured' | 'price-asc' | 'price-desc' | 'newest') || 'featured',
  });

  return (
    <div className="ns-container py-6">
      {/* 1. Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Collections' }, { label: title }]} />

      {/* 2. Outlined --ns-green-50 Banner (§5.2) */}
      <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-12 mb-8">
        <div className="max-w-[700px] flex flex-col gap-3">
          <h1 className="text-[clamp(32px,3.4vw,46px)] font-black text-[var(--ns-ink)]">
            {title}
          </h1>

          <p className="text-[17px] text-[var(--ns-muted-2)] leading-relaxed">
            {description}
          </p>

          {/* Two white outlined pills */}
          <div className="flex items-center gap-2.5 flex-wrap pt-2">
            <span className="px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[13px] font-semibold text-[var(--ns-ink)] shadow-xs">
              Free delivery over Rs 1,999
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
    </div>
  );
}
