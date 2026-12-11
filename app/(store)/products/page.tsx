import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductGrid } from '@/components/store/ProductGrid';
import { CollectionToolbar } from '@/components/store/CollectionToolbar';
import { getProducts } from '@/lib/data/products';

interface ProductsPageProps {
  searchParams: Promise<{ concern?: string; sort?: string; q?: string }>;
}

export const metadata: Metadata = {
  title: 'All Products',
  description:
    'Every NutraStation blend, from organic face masks and ubtans to superfood powders and herbal teas.',
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { concern, sort, q } = await searchParams;

  const products = await getProducts({
    category: 'all',
    concern,
    query: q,
    sort: (sort as 'featured' | 'price-asc' | 'price-desc' | 'newest') || 'featured',
  });

  return (
    <div className="ns-container py-6">
      <Breadcrumbs items={[{ label: 'Products' }]} />

      {/* Outlined --ns-green-50 Banner */}
      <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-12 mb-8">
        <div className="max-w-[700px] flex flex-col gap-3">
          <h1 className="text-[clamp(32px,3.4vw,46px)] font-black text-[var(--ns-ink)]">
            Shop all products
          </h1>

          <p className="text-[17px] text-[var(--ns-muted-2)] leading-relaxed">
            Every NutraStation blend, from face masks and ubtans to superfood powders and herbal teas.
          </p>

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
    </div>
  );
}
