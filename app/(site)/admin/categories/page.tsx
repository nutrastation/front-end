import Link from 'next/link';
import { getCategories } from '@/lib/data/products';

export const revalidate = 0;

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
            Categories ({categories.length})
          </h1>
          <p className="text-[15px] text-[var(--ns-muted)]">
            Manage store sections, descriptions, and launch states.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.slug}
            className="ns-card p-6 bg-white flex flex-col justify-between gap-4 shadow-xs"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-bold text-[var(--ns-ink)]">
                  {cat.name}
                </h2>
                <span className="font-mono text-[12px] bg-[var(--ns-green-50)] text-[var(--ns-green)] px-2.5 py-0.5 rounded-full border border-[var(--ns-green-100)]">
                  /{cat.slug}
                </span>
              </div>
              <p className="text-[14px] text-[var(--ns-muted-2)]">
                {cat.description}
              </p>
              {cat.productCountText && (
                <p className="text-[12.5px] font-semibold text-[var(--ns-green)] mt-1">
                  {cat.productCountText}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-[var(--ns-line)] flex items-center justify-between text-[13px]">
              <span className="text-[var(--ns-muted)] font-medium">
                {cat.slug === 'nutracare' ? 'Coming Soon Mode' : 'Live on Storefront'}
              </span>
              <Link
                href={`/collections/${cat.slug}`}
                target="_blank"
                className="font-semibold text-[var(--ns-green)] hover:underline"
              >
                View collection ↗
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
