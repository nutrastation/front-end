import { Product } from '@/lib/seed-data';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = 'No products match this filter.',
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="w-full py-16 text-center ns-card p-10 bg-[var(--ns-green-50)] border-dashed">
        <p className="text-[18px] font-medium text-[var(--ns-muted)]">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-[28px_20px]">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
