import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductGrid } from '@/components/store/ProductGrid';
import { Newsletter } from '@/components/store/Newsletter';
import { searchProducts } from '@/lib/search';
import { getProducts } from '@/lib/data/products';
import { Search, Sparkles } from 'lucide-react';

interface SearchPageProps {
  searchParams: Promise<{ q?: string; category?: string; sort?: string }>;
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const cleanQ = q?.trim() || '';

  return {
    title: cleanQ ? `Search results for "${cleanQ}"` : 'Search Products',
    description: `Search NutraStation organic skincare and wellness superfoods.`,
  };
}

const POPULAR_TAGS = [
  'Ubtan',
  'Turmeric',
  'Multani Mitti',
  'Beetroot',
  'Ginger',
  'Moringa',
  'Acne',
  'Tan',
  'Herbal Tea',
  'Combos',
];

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, category } = await searchParams;
  const query = q?.trim() || '';

  // Retrieve all products matching the query
  const allProducts = await getProducts();
  let results = query ? searchProducts(query, allProducts) : allProducts;

  if (category && category !== 'all') {
    results = results.filter((p) => p.category === category);
  }

  return (
    <div className="ns-container py-6">
      {/* 1. Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Shop', href: '/collections/all' },
          { label: query ? `Search: "${query}"` : 'Search' },
        ]}
      />

      {/* 2. Search Hero Banner */}
      <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-12 mb-8">
        <div className="max-w-[720px] flex flex-col gap-4">
          <span className="text-[13px] font-bold uppercase tracking-wider text-[var(--ns-green)]">
            Product Search
          </span>
          <h1 className="text-[clamp(28px,3vw,42px)] font-black text-[var(--ns-ink)]">
            {query ? (
              <>
                Search results for &ldquo;<span className="text-[var(--ns-green)]">{query}</span>&rdquo;
              </>
            ) : (
              'Search our organic products'
            )}
          </h1>
          <p className="text-[16px] sm:text-[18px] text-[var(--ns-muted-2)]">
            {query
              ? `Showing ${results.length} ${
                  results.length === 1 ? 'product' : 'products'
                } matching any ingredient, benefit, or keyword.`
              : 'Type any keyword, ingredient, skin concern, or benefit below.'}
          </p>

          {/* Search form in page */}
          <form action="/search" method="GET" className="mt-2 flex items-center gap-2 max-w-[540px]">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[var(--ns-muted)] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Search turmeric, multani mitti, ubtan, acne..."
                className="w-full bg-white border-[1.5px] border-[var(--ns-green-100)] rounded-full pl-12 pr-4 py-3 text-[15px] outline-none text-[var(--ns-ink)] placeholder:text-[var(--ns-muted)] focus:border-[var(--ns-green)] shadow-xs transition-colors"
              />
            </div>
            <button
              type="submit"
              className="btn-primary !min-h-[48px] !px-6 text-[14.5px] shrink-0"
            >
              Search
            </button>
          </form>

          {/* Popular Tag Pills */}
          <div className="flex items-center gap-2 flex-wrap pt-2">
            <span className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--ns-muted)] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[var(--ns-green)]" /> Popular:
            </span>
            {POPULAR_TAGS.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="text-[12.5px] font-medium px-3 py-1 rounded-full bg-white border border-[var(--ns-green-100)] text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Category Filter Tabs */}
      {query && results.length > 0 && (
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {[
            { label: 'All Results', cat: undefined },
            { label: 'NutraGlow (Skincare)', cat: 'nutraglow' },
            { label: 'NutraHealth (Superfoods)', cat: 'nutrahealth' },
            { label: 'Combos & Gift Boxes', cat: 'combos' },
          ].map((tab) => {
            const isActive = category === tab.cat || (!category && !tab.cat);
            return (
              <Link
                key={tab.label}
                href={
                  tab.cat
                    ? `/search?q=${encodeURIComponent(query)}&category=${tab.cat}`
                    : `/search?q=${encodeURIComponent(query)}`
                }
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[var(--ns-green)] text-white'
                    : 'bg-white border border-[var(--ns-line)] text-[var(--ns-ink)] hover:border-[var(--ns-green)]'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      )}

      {/* 4. Results Grid or Empty State */}
      {results.length > 0 ? (
        <div className="mb-20">
          <ProductGrid products={results} />
        </div>
      ) : (
        <div className="my-16 text-center py-16 px-4 bg-[var(--ns-surface)] border border-[var(--ns-line)] rounded-[30px] flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[var(--ns-green-50)] flex items-center justify-center text-[var(--ns-green)] mb-4">
            <Search className="w-7 h-7" />
          </div>
          <h2 className="text-[22px] sm:text-[26px] font-black text-[var(--ns-ink)]">
            No products found matching &ldquo;{query}&rdquo;
          </h2>
          <p className="text-[15px] text-[var(--ns-muted)] max-w-[460px] mt-2 mb-8">
            We couldn&rsquo;t find any products with that exact keyword. Try searching for general terms like &ldquo;glow&rdquo;, &ldquo;face mask&rdquo;, &ldquo;multani&rdquo;, or &ldquo;tea&rdquo;.
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <Link href="/collections/all" className="btn-primary !px-7 text-[15px]">
              Explore all products
            </Link>
            <Link href="/" className="btn-secondary !px-7 text-[15px]">
              Return home
            </Link>
          </div>
        </div>
      )}

      {/* 5. Newsletter (§6) */}
      <Newsletter />
    </div>
  );
}
