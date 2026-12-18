'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Check } from 'lucide-react';
import { Product } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';
import { FREE_DELIVERY_THRESHOLD } from '@/lib/pricing';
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
    <div className="ns-card overflow-hidden grid grid-cols-1 md:grid-cols-[25%_75%] w-full">
      {/* Left: Product image on white (25% on desktop) */}
      <div className="relative aspect-square md:aspect-auto bg-white flex items-center justify-center p-5 sm:p-6 border-b md:border-b-0 md:border-r border-[var(--ns-line)] min-h-[220px] md:min-h-[260px]">
        <div className="relative w-full h-full min-h-[200px] md:min-h-[240px]">
          <Image
            src={combo.imageUrl}
            alt={`${combo.name} — ${combo.subtitle} NutraStation Pakistan`}
            fill
            loading="lazy"
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
        {combo.badge && (
          <div className="absolute top-4 left-4 z-10">
            <Badge label={combo.badge} />
          </div>
        )}
      </div>

      {/* Right: Info Panel (75% on desktop) */}
      <div className="p-6 sm:p-8 lg:p-9 bg-[var(--ns-green-50)] flex flex-col justify-between gap-5 sm:gap-6">
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-[13px] sm:text-[14px] font-semibold text-[var(--ns-green)] tracking-wider uppercase">
              Gift Box Combo
            </span>
            {combo.helpsWith && combo.helpsWith.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[12.5px] font-semibold text-[var(--ns-ink)]/60">
                  Helps with:
                </span>
                {combo.helpsWith.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-white text-[var(--ns-green)] text-[12px] font-semibold border border-[var(--ns-green-100)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <Link href={`/products/${combo.slug}`}>
            <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-black text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors leading-[1.2]">
              {combo.name}
            </h3>
          </Link>

          <p className="text-[15px] sm:text-[16px] text-[var(--ns-muted-2)] leading-relaxed max-w-[850px]">
            {combo.description}
          </p>

          {/* Highlights checklist */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mt-1 sm:mt-2 max-w-[850px]">
            <li className="flex items-center gap-2 text-[13.5px] sm:text-[14px] text-[var(--ns-ink)] font-medium">
              <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5] shrink-0" />
              <span>Includes {combo.comboItems?.length ?? 5} full-size favourites</span>
            </li>
            {variant.price >= FREE_DELIVERY_THRESHOLD && (
              <li className="flex items-center gap-2 text-[13.5px] sm:text-[14px] text-[var(--ns-ink)] font-medium">
                <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5] shrink-0" />
                <span>FREE delivery (orders Rs. 1,999+)</span>
              </li>
            )}
            <li className="flex items-center gap-2 text-[13.5px] sm:text-[14px] text-[var(--ns-ink)] font-medium">
              <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5] shrink-0" />
              <span>Cash on Delivery available</span>
            </li>
          </ul>
        </div>

        {/* Pricing & Add to Cart button */}
        <div className="pt-4 border-t border-[var(--ns-green-100)] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-baseline gap-3 flex-wrap">
            <div className="text-[26px] sm:text-[30px] font-black text-[var(--ns-ink)]">
              {formatPKR(variant.price)}
            </div>
            {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
              <div className="text-[15px] text-[var(--ns-muted)] line-through">
                {formatPKR(variant.compareAtPrice)}
              </div>
            )}
            {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-[var(--ns-green-100)] text-[12.5px] text-[var(--ns-green)] font-semibold">
                Save Rs. {new Intl.NumberFormat('en-PK').format(variant.compareAtPrice - variant.price)} ({Math.round(((variant.compareAtPrice - variant.price) / variant.compareAtPrice) * 100)}%)
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/products/${combo.slug}`}
              className="btn-secondary !min-h-[46px] !px-5 text-[14.5px] hidden sm:inline-flex"
            >
              View details
            </Link>
            <button
              type="button"
              onClick={handleAddToCart}
              className="btn-primary !min-h-[46px] !px-7 text-[15px] sm:text-[16px] flex items-center gap-2 shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
