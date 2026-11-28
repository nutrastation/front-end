import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { getProducts } from '@/lib/data/products';
import { formatPKR } from '@/lib/format';

export const revalidate = 0;

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
            Products ({products.length})
          </h1>
          <p className="text-[15px] text-[var(--ns-muted)]">
            Manage catalogue, prices, variants, and product images.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="btn-primary !min-h-[46px] !px-6 text-[14.5px] flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add product</span>
        </Link>
      </div>

      {/* Products Data Table (§9) */}
      <div className="ns-card p-6 bg-white flex flex-col gap-4 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--ns-line)] text-[var(--ns-muted)] text-[12px] uppercase tracking-wider">
                <th className="py-3 px-3">Product</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Price</th>
                <th className="py-3 px-3">Variants</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ns-line)]">
              {products.map((p) => {
                const minPrice = Math.min(...p.variants.map((v) => v.price));
                const maxPrice = Math.max(...p.variants.map((v) => v.price));
                const priceRange =
                  minPrice === maxPrice
                    ? formatPKR(minPrice)
                    : `${formatPKR(minPrice)} – ${formatPKR(maxPrice)}`;

                return (
                  <tr key={p.id} className="hover:bg-neutral-50/70">
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-[10px] bg-white border border-[var(--ns-line)] overflow-hidden shrink-0">
                          <Image
                            src={p.imageUrl}
                            alt={p.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[14.5px] text-[var(--ns-ink)]">
                            {p.name}
                          </p>
                          <p className="text-[12px] text-[var(--ns-muted)] truncate max-w-[200px]">
                            {p.subtitle}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="capitalize font-semibold text-[var(--ns-green)] bg-[var(--ns-green-50)] px-2.5 py-1 rounded-full text-[12px] border border-[var(--ns-green-100)]">
                        {p.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 font-semibold text-[var(--ns-ink)]">
                      {priceRange}
                    </td>

                    <td className="py-3.5 px-3 text-[13px] text-[var(--ns-muted)]">
                      {p.variants.map((v) => v.label).join(', ')}
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11.5px] font-semibold bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    </td>

                    <td className="py-3.5 px-3 text-right">
                      <Link
                        href={`/products/${p.slug}`}
                        target="_blank"
                        className="text-[13px] font-semibold text-[var(--ns-green)] hover:underline"
                      >
                        View in store ↗
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
