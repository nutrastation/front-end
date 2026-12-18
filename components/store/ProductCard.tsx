'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasSwipedRef = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!product.lifestyleImageUrl) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
    hasSwipedRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current || !product.lifestyleImageUrl) return;
    const deltaX = e.touches[0].clientX - touchStartRef.current.x;
    const deltaY = e.touches[0].clientY - touchStartRef.current.y;
    if (Math.abs(deltaX) > 15 && Math.abs(deltaX) > Math.abs(deltaY)) {
      hasSwipedRef.current = true;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || !product.lifestyleImageUrl) return;
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;

    if (Math.abs(deltaX) > 25 && Math.abs(deltaX) > Math.abs(deltaY)) {
      hasSwipedRef.current = true;
      if (deltaX < 0) {
        // Swipe left -> advance to next slide
        setActiveSlide((prev) => (prev === 0 ? 1 : 0));
      } else {
        // Swipe right -> return to previous slide
        setActiveSlide((prev) => (prev === 1 ? 0 : 1));
      }
    }

    touchStartRef.current = null;
    if (hasSwipedRef.current) {
      setTimeout(() => {
        hasSwipedRef.current = false;
      }, 250);
    }
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    if (hasSwipedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasSwipedRef.current = false;
    }
  };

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
      <div
        className="relative w-full aspect-square bg-white flex items-center justify-center overflow-hidden touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Link
          href={`/products/${product.slug}`}
          onClick={handleLinkClick}
          className="absolute inset-0 z-0 block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          {/* Mobile Slide Track (< sm): Translates horizontally based on activeSlide */}
          <div
            className="sm:hidden absolute inset-0 flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${activeSlide * 100}%)`,
            }}
          >
            <div className="relative w-full h-full shrink-0">
              <Image
                src={product.imageUrl}
                alt={`${product.name} — ${product.subtitle} NutraStation Pakistan`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover"
              />
            </div>

            {product.lifestyleImageUrl && (
              <div className="relative w-full h-full shrink-0">
                <Image
                  src={product.lifestyleImageUrl}
                  alt={`${product.name} organic skincare and wellness lifestyle use`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Desktop Hover Gallery (>= sm): Preserves existing zoom & fade interaction */}
          <div className="hidden sm:block absolute inset-0">
            <Image
              src={product.imageUrl}
              alt={`${product.name} — ${product.subtitle} NutraStation Pakistan`}
              fill
              loading="lazy"
              sizes="(max-width: 1100px) 50vw, 25vw"
              className={`object-cover transition-all duration-500 ${
                product.lifestyleImageUrl
                  ? 'opacity-100 group-hover:opacity-0 group-hover:scale-105'
                  : 'group-hover:scale-104'
              }`}
            />

            {product.lifestyleImageUrl && (
              <Image
                src={product.lifestyleImageUrl}
                alt={`${product.name} organic skincare and wellness lifestyle use`}
                fill
                loading="lazy"
                sizes="(max-width: 1100px) 50vw, 25vw"
                className="object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            )}
          </div>
        </Link>

        {/* Optional Badge top-left */}
        {product.badge && (
          <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
            <Badge label={product.badge} />
          </div>
        )}

        {/* Mobile Slide Controls & Dots (Only on mobile when lifestyleImageUrl exists) */}
        {product.lifestyleImageUrl && (
          <div className="sm:hidden pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-2.5">
            {/* Arrows row in middle */}
            <div className="my-auto flex items-center justify-between w-full pointer-events-auto">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide((prev) => (prev === 0 ? 1 : 0));
                }}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                className={`w-7 h-7 rounded-full bg-white/90 backdrop-blur-xs text-[var(--ns-ink)] border border-[var(--ns-line)] flex items-center justify-center shadow-xs active:scale-90 transition-opacity ${
                  activeSlide === 0 ? 'opacity-40 hover:opacity-100' : 'opacity-90'
                }`}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide((prev) => (prev === 0 ? 1 : 0));
                }}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                className={`w-7 h-7 rounded-full bg-white/90 backdrop-blur-xs text-[var(--ns-ink)] border border-[var(--ns-line)] flex items-center justify-center shadow-xs active:scale-90 transition-opacity ${
                  activeSlide === 1 ? 'opacity-40 hover:opacity-100' : 'opacity-90'
                }`}
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>

            {/* Dots at bottom */}
            <div className="mx-auto flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/85 backdrop-blur-xs border border-[var(--ns-line)]/60 shadow-2xs pointer-events-auto">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(0);
                }}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === 0
                    ? 'w-4 bg-[var(--ns-green)]'
                    : 'w-1.5 bg-black/20 hover:bg-black/40'
                }`}
                aria-label="View product image"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(1);
                }}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === 1
                    ? 'w-4 bg-[var(--ns-green)]'
                    : 'w-1.5 bg-black/20 hover:bg-black/40'
                }`}
                aria-label="View lifestyle image"
              />
            </div>
          </div>
        )}
      </div>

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
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--ns-line)] mt-2">
          <div className="flex flex-col gap-0.5 min-w-0">
            <PriceTag
              price={defaultVariant.price}
              compareAtPrice={defaultVariant.compareAtPrice}
            />
            {product.isCombo &&
              defaultVariant.compareAtPrice &&
              defaultVariant.compareAtPrice > defaultVariant.price && (
                <span className="text-[11.5px] font-semibold text-[var(--ns-green)]">
                  Save Rs. {new Intl.NumberFormat('en-PK').format(defaultVariant.compareAtPrice - defaultVariant.price)} ({Math.round(((defaultVariant.compareAtPrice - defaultVariant.price) / defaultVariant.compareAtPrice) * 100)}%) · FREE delivery
                </span>
              )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-[44px] h-[44px] shrink-0 rounded-full bg-[var(--ns-green)] text-white hover:bg-[var(--ns-green-hover)] flex items-center justify-center transition-transform active:scale-90 shadow-xs"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </div>
    </div>
  );
}
