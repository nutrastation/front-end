'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Product } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { PriceTag } from './PriceTag';
import { Badge } from './Badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const defaultVariant = product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      subtitle: product.subtitle,
      variantId: defaultVariant.id,
      variantLabel: defaultVariant.label,
      unitPrice: defaultVariant.price,
      imageUrl: product.imageUrl,
      isCombo: product.isCombo,
    });
  };

  const categoryLabels: Record<string, string> = {
    nutraglow: 'NutraGlow',
    nutrahealth: 'NutraHealth',
    nutracare: 'NutraCare',
    combos: 'Combos',
  };

  return (
    <div className="ns-card-interactive flex flex-col justify-between overflow-hidden group">
      {/* 1. Image Area: Square, pure white background (§3.1, §4) */}
      <Link
        href={`/products/${product.slug}`}
        className="relative w-full aspect-square bg-white flex items-center justify-center overflow-hidden"
      >
        {/* Primary Product Image */}
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
          className={`object-cover transition-all duration-500 ${
            product.lifestyleImageUrl
              ? 'opacity-100 group-hover:opacity-0 group-hover:scale-105'
              : 'group-hover:scale-104'
          }`}
        />

        {/* Secondary Lifestyle Image on Hover */}
        {product.lifestyleImageUrl && (
          <Image
            src={product.lifestyleImageUrl}
            alt={`${product.name} lifestyle`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
            className="object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          />
        )}

        {/* Optional Badge top-left */}
        {product.badge && (
          <div className="absolute top-3.5 left-3.5 z-10">
            <Badge label={product.badge} />
          </div>
        )}
      </Link>

      {/* 2. Metadata Section: padding 18px 20px 20px, gap 8px (§4) */}
      <div className="p-[18px_20px_20px] flex flex-col flex-1 justify-between gap-2.5">
        <div className="flex flex-col gap-1.5">
          {/* Category label */}
          <span className="text-[14px] font-semibold text-[var(--ns-green)]">
            {categoryLabels[product.category] || product.category}
          </span>

          {/* Product Title */}
          <Link
            href={`/products/${product.slug}`}
            className="text-[22px] sm:text-[20px] font-black text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors leading-[1.25] sm:leading-[1.3] line-clamp-2"
          >
            {product.name}
          </Link>

          {/* Subtitle / Sub-line */}
          <p className="text-[13.5px] text-[var(--ns-muted-2)] line-clamp-1">
            {product.subtitle}
          </p>

          {/* Helps with tags (§4) */}
          {product.helpsWith && product.helpsWith.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[14px] font-semibold text-[var(--ns-ink)]/65">
                Helps with:
              </span>
              {product.helpsWith.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] text-[12.5px] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Row: Price and 44px round bag button (§4) */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--ns-line)] mt-2">
          <PriceTag
            price={defaultVariant.price}
            compareAtPrice={defaultVariant.compareAtPrice}
          />

          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-[44px] h-[44px] rounded-full bg-[var(--ns-green)] text-white hover:bg-[var(--ns-green-hover)] flex items-center justify-center transition-transform active:scale-90 shadow-xs"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </div>
    </div>
  );
}
