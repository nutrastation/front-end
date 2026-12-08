'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';

interface CollectionToolbarProps {
  currentCategory: string;
  totalProducts: number;
  currentSort: string;
}

const CATEGORIES = [
  { slug: 'all', name: 'All' },
  { slug: 'nutraglow', name: 'NutraGlow' },
  { slug: 'nutrahealth', name: 'NutraHealth' },
  { slug: 'nutracare', name: 'NutraCare' },
  { slug: 'combos', name: 'Combos' },
];

export function CollectionToolbar({
  currentCategory,
  totalProducts,
  currentSort,
}: CollectionToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSortChange = (newSort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newSort === 'featured') {
      params.delete('sort');
    } else {
      params.set('sort', newSort);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-[var(--ns-line)] mb-8">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = currentCategory === cat.slug;
          const href = cat.slug === 'all' ? '/products' : `/collections/${cat.slug}`;

          return (
            <Link
              key={cat.slug}
              href={href}
              className={`h-[42px] px-5 rounded-full text-[14px] font-semibold flex items-center justify-center transition-all border-[1.5px] whitespace-nowrap ${
                isActive
                  ? 'bg-[var(--ns-green)] text-white border-[var(--ns-green)] shadow-xs'
                  : 'bg-white text-[var(--ns-ink)] border-[var(--ns-green-100)] hover:border-[var(--ns-green)]/60 hover:bg-[var(--ns-green-50)]'
              }`}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>

      {/* Right: Product count & Sort select */}
      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
        <span className="text-[14px] text-[var(--ns-muted)] font-medium">
          {totalProducts} product{totalProducts !== 1 ? 's' : ''}
        </span>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-[14px] text-[var(--ns-muted)]">
            Sort:
          </label>
          <select
            id="sort-select"
            value={currentSort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="h-[40px] px-3.5 rounded-full bg-white border-[1.5px] border-[var(--ns-line)] text-[14px] font-medium text-[var(--ns-ink)] outline-none focus:border-[var(--ns-green)] cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>
    </div>
  );
}
