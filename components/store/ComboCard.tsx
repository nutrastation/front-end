'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Check } from 'lucide-react';
import { Product } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';
import { Badge } from './Badge';

interface ComboCardProps {
  combo: Product;
}

export function ComboCard({ combo }: ComboCardProps) {
  const { addItem } = useCartStore();
  const variant = combo.variants[0];

  const handleAddToCart = () => {
    addItem({
      id: combo.id,
      slug: combo.slug,
      name: combo.name,
      subtitle: combo.subtitle,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      imageUrl: combo.imageUrl,
      isCombo: true,
    });
  };

  return (
    <div className="ns-card overflow-hidden grid grid-cols-1 md:grid-cols-2">
      {/* Left: Product image on white (§5.1) */}
      <div className="relative aspect-square md:aspect-auto bg-white flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-[var(--ns-line)]">
        <div className="relative w-full h-full min-h-[280px]">
          <Image
            src={combo.imageUrl}
            alt={combo.name}
            fill
            className="object-contain"
          />
        </div>
        {combo.badge && (
          <div className="absolute top-5 left-5">
            <Badge label={combo.badge} />
          </div>
        )}
      </div>

      {/* Right: Info Panel (--ns-green-50) */}
      <div className="p-8 sm:p-10 bg-[var(--ns-green-50)] flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="text-[14px] font-semibold text-[var(--ns-green)]">
            Gift Box Combo
          </span>

          <Link href={`/products/${combo.slug}`}>
            <h3 className="text-[26px] sm:text-[30px] font-black text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors">
              {combo.name}
            </h3>
          </Link>

          <p className="text-[15px] text-[var(--ns-muted-2)] leading-relaxed">
            {combo.description}
          </p>

          {/* Highlights checklist */}
          <ul className="flex flex-col gap-2 mt-2">
            <li className="flex items-center gap-2 text-[14px] text-[var(--ns-ink)]">
              <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
              <span>Includes 5 full-size favourites</span>
            </li>
            <li className="flex items-center gap-2 text-[14px] text-[var(--ns-ink)]">
              <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
              <span>Free nationwide delivery included</span>
            </li>
            <li className="flex items-center gap-2 text-[14px] text-[var(--ns-ink)]">
              <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
              <span>Cash on Delivery available</span>
            </li>
          </ul>
        </div>

        {/* Pricing & Add to Cart button */}
        <div className="pt-4 border-t border-[var(--ns-green-100)] flex items-center justify-between gap-4">
          <div>
            <div className="text-[26px] font-black text-[var(--ns-ink)]">
              {formatPKR(variant.price)}
            </div>
            {variant.compareAtPrice && (
              <div className="text-[14px] text-[var(--ns-muted)] line-through">
                {formatPKR(variant.compareAtPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-primary !min-h-[50px] !px-7 text-[16px] flex items-center gap-2 shadow-xs"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
