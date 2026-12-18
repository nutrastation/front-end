'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useEmblaCarousel from 'embla-carousel-react';
import {
  Check,
  Truck,
  Sparkles,
  MessageCircle,
  ChevronDown,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Product, ProductVariant } from '@/lib/seed-data';
import { PRODUCT_SEO } from '@/lib/seo';
import { FREE_DELIVERY_COPY } from '@/lib/site';
import { useCartStore } from '@/lib/cart-store';
import { trackViewContent } from '@/lib/meta-pixel';
import { formatPKR } from '@/lib/format';
import { QtyStepper } from './QtyStepper';
import { Badge } from './Badge';

function formatPKRWithDot(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(Math.round(amount))}`;
}

interface ProductDetailViewProps {
  product: Product;
  realReviewCount?: number;
  realAvgRating?: number | null;
}

export function ProductDetailView({
  product,
  realReviewCount = 0,
  realAvgRating = null,
}: ProductDetailViewProps) {
  const router = useRouter();
  const { addItem } = useCartStore();
  const seo = PRODUCT_SEO[product.slug];
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';
  const categoryLabels: Record<string, string> = {
    nutraglow: 'NutraGlow',
    nutrahealth: 'NutraHealth',
    nutracare: 'NutraCare',
    combos: 'Combos',
  };

  const defaultVariant =
    (product.slug === 'turmeric-powder'
      ? product.variants.find((v) => v.id === 'var-turmeric-100')
      : undefined) || product.variants[0];

  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariant>(defaultVariant);
  const [qty, setQty] = useState(1);
  const [showMobileSticky, setShowMobileSticky] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: product.gallery.length > 1,
    duration: 25,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const trackedViewContentIdRef = useRef<string | null>(null);
  const ctaContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (trackedViewContentIdRef.current === product.id) return;
    trackedViewContentIdRef.current = product.id;

    trackViewContent({
      id: product.id,
      name: product.name,
      category: product.category,
      price: defaultVariant?.price || 0,
    });
  }, [product.id, product.name, product.category, defaultVariant]);

  useEffect(() => {
    if (!product.isCombo || !ctaContainerRef.current) return;
    const ctaEl = ctaContainerRef.current;
    const footerEl = document.querySelector('footer');
    let ctaVisible = true;
    let footerVisible = false;

    const syncSticky = () => {
      const next = !ctaVisible && !footerVisible;
      setShowMobileSticky(next);
      document.body.dataset.nsStickyBar = next ? 'true' : 'false';
    };

    const ctaObserver = new IntersectionObserver(
      ([entry]) => {
        ctaVisible = entry.isIntersecting;
        syncSticky();
      },
      { threshold: 0.1 }
    );
    ctaObserver.observe(ctaEl);

    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        ([entry]) => {
          footerVisible = entry.isIntersecting;
          syncSticky();
        },
        { threshold: 0.01 }
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      ctaObserver.disconnect();
      footerObserver?.disconnect();
      delete document.body.dataset.nsStickyBar;
    };
  }, [product.isCombo]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        variantId: selectedVariant.id,
        variantLabel: selectedVariant.label,
        unitPrice: selectedVariant.price,
        imageUrl: product.imageUrl,
        isCombo: product.isCombo,
      },
      qty
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  const currentPrice = selectedVariant.price * qty;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
      {/* 1. Left: Gallery (§5.3) */}
      <div className="flex flex-col gap-4">
        {/* Main image carousel: Square, white, outlined with gray shade, radius 30px, NO inner glow */}
        <div className="relative w-full aspect-square rounded-[24px] sm:rounded-[30px] border border-[#DFDFDF] bg-white overflow-hidden group select-none">
          <div
            ref={emblaRef}
            className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
          >
            <div className="flex h-full touch-pan-y">
              {product.gallery.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="relative w-full h-full shrink-0 flex-[0_0_100%] min-w-0"
                >
                  <Image
                    src={img}
                    alt={
                      seo?.imageAlts[i] ||
                      `${product.name} organic ${product.category} product Pakistan view ${i + 1}`
                    }
                    fill
                    priority={i === 0}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Top-left label / badge pill (NO shadow, clean outline) */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 pointer-events-none">
            {product.badge && product.badge.toLowerCase() !== 'bestseller' && (
              <Badge label={product.badge} />
            )}
            <span className="px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#DFDFDF] text-[12.5px] font-semibold text-[var(--ns-ink)]">
              {product.subtitle.split(',')[0]}
            </span>
          </div>

          {/* Slide Navigation Chevrons if multiple images */}
          {product.gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollPrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#DFDFDF] text-[var(--ns-ink)] flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:bg-white z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2]" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#DFDFDF] text-[var(--ns-ink)] flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:bg-white z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Slide counter indicator */}
              <div className="absolute bottom-3 right-4 z-10 px-2.5 py-1 rounded-full bg-black/50 text-white text-[12px] font-medium backdrop-blur-xs">
                {selectedIndex + 1} / {product.gallery.length}
              </div>
            </>
          )}
        </div>

        {/* Thumbnails below: Outline of a gray shade, NO inner glow */}
        {product.gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollTo(i)}
                className={`relative aspect-square rounded-[18px] bg-white overflow-hidden transition-all ${
                  selectedIndex === i
                    ? 'border-2 border-[#4B5563]'
                    : 'border border-[#DFDFDF] opacity-75 hover:opacity-100'
                }`}
              >
                <Image
                  src={img}
                  alt={
                    seo?.imageAlts[i] ||
                    `${product.name} organic skincare & superfood thumbnail ${i + 1}`
                  }
                  fill
                  loading="lazy"
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. Right: Sticky Info Panel (sticky top 24px) (§5.3) */}
      <div className="lg:sticky lg:top-24 flex flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          {/* Category link */}
          <Link
            href={`/collections/${product.category}`}
            className="text-[14px] font-semibold text-[var(--ns-green)] uppercase tracking-wider hover:underline w-fit"
          >
            {categoryLabels[product.category] || product.category}
          </Link>

          {/* One H1 (product name + Urdu name) */}
          <h1 className="text-[clamp(30px,2.8vw,40px)] font-black text-[var(--ns-ink)] leading-[1.15]">
            {seo?.h1 || product.name}
          </h1>

          {/* First paragraph: keyword, weight/count, price, COD, delivery across Pakistan */}
          <p className="text-[17px] text-[var(--ns-muted-2)] leading-relaxed">
            {seo?.intro ? `${seo.intro} ` : ''}
            {product.description}
          </p>

          {/* Price + Compare-at + Save badge + FREE Delivery / Pay on delivery */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <span className="text-[30px] sm:text-[32px] font-black text-[var(--ns-ink)]">
              {formatPKRWithDot(selectedVariant.price)}
            </span>
            {selectedVariant.compareAtPrice &&
              selectedVariant.compareAtPrice > selectedVariant.price && (
                <span className="text-[16px] text-[var(--ns-muted)] line-through">
                  {formatPKRWithDot(selectedVariant.compareAtPrice)}
                </span>
              )}
            {selectedVariant.compareAtPrice &&
              selectedVariant.compareAtPrice > selectedVariant.price && (
                <span className="px-3 py-1 rounded-full bg-[var(--ns-green)] text-white text-[12.5px] font-semibold">
                  Save {formatPKRWithDot(selectedVariant.compareAtPrice - selectedVariant.price)} (
                  {Math.round(
                    ((selectedVariant.compareAtPrice - selectedVariant.price) /
                      selectedVariant.compareAtPrice) *
                      100
                  )}
                  %)
                </span>
              )}
            {product.isCombo && (
              <span className="px-3 py-1 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] text-[12.5px] font-bold border border-[var(--ns-green-100)]">
                FREE Delivery
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] text-[12.5px] font-semibold border border-[var(--ns-green-100)]">
              Pay on delivery
            </span>
          </div>
        </div>

        {/* Variant Pills (active green border) */}
        {product.variants.length > 1 && (
          <div className="flex flex-col gap-2.5">
            <label className="text-[14px] font-semibold text-[var(--ns-ink)]">
              Select Size:
            </label>
            <div className="flex items-center gap-3 flex-wrap">
              {product.variants.map((v) => {
                const isSelected = selectedVariant.id === v.id;

                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`h-[44px] px-5 rounded-full text-[14px] font-semibold transition-all border-[1.5px] flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--ns-green-50)] text-[var(--ns-green)] border-[var(--ns-green)] shadow-xs'
                        : 'bg-white text-[var(--ns-ink)] border-[var(--ns-line)] hover:border-[var(--ns-green)]/50'
                    }`}
                  >
                    <span>{v.label}</span>
                    <span>·</span>
                    <span>{formatPKR(v.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Concern tags */}
        {product.helpsWith && product.helpsWith.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap text-[13.5px]">
            <span className="font-semibold text-[var(--ns-ink)]/70">
              Helps with:
            </span>
            {product.helpsWith.map((tag) => (
              <span
                key={tag}
                className="px-3 py-0.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] text-[12.5px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons: Qty + Add to Cart + Buy Now (§5.3) */}
        <div ref={ctaContainerRef} className="flex flex-col gap-3 pt-2">
          <div className="flex items-center gap-3">
            <QtyStepper
              qty={qty}
              onIncrease={() => setQty((prev) => prev + 1)}
              onDecrease={() => setQty((prev) => Math.max(1, prev - 1))}
            />

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 btn-secondary !min-h-[50px] text-[15.5px] sm:text-[16px] flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5 shrink-0" />
              <span>Add to cart · {formatPKR(currentPrice)}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="w-full btn-primary !min-h-[54px] text-[17px] font-semibold flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Buy now, pay on delivery</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          {product.isCombo && (
            <div className="flex flex-col gap-1 pt-0.5 text-center sm:text-left">
              <p className="text-[14px] font-bold text-[var(--ns-green)]">
                Total {formatPKRWithDot(currentPrice)} — FREE delivery, Cash on Delivery, pay at your door.
              </p>
              <p className="text-[13px] text-[var(--ns-muted)]">
                Delivery in 2-5 working days, all Pakistan.
              </p>
            </div>
          )}
        </div>

        {/* Energy Pack Trust Block + WhatsApp Help + Honest Reviews Summary (visible without opening accordions) */}
        {product.slug === 'everyday-energy-pack' && (
          <div className="rounded-[20px] border-[1.5px] border-[var(--ns-green-100)] bg-white p-4 sm:p-5 flex flex-col gap-3.5 shadow-2xs">
            <div className="flex items-start gap-2.5 text-[13.5px] font-semibold text-[var(--ns-ink)] leading-snug">
              <ShieldCheck className="w-4.5 h-4.5 text-[var(--ns-green)] shrink-0 mt-0.5" />
              <span>
                100% organic • No artificial colours/preservatives/additives • Sealed pouch • Cash on Delivery • FREE delivery
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--ns-line)]">
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                  'Assalam o Alaikum! Mujhe Everyday Energy Pack ke baray mein sawal hai.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--ns-green-50)] border border-[var(--ns-green)] text-[var(--ns-green)] text-[13.5px] font-semibold hover:bg-[var(--ns-green)] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Sawal hai? WhatsApp karein</span>
              </a>

              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ns-muted-2)] hover:text-[var(--ns-green)] transition-colors"
              >
                {realReviewCount > 0 && realAvgRating !== null ? (
                  <>
                    <Star className="w-4 h-4 text-[var(--ns-star)] fill-[var(--ns-star)] shrink-0" />
                    <span className="font-bold text-[var(--ns-ink)]">
                      {realAvgRating}
                    </span>
                    <span>
                      ({realReviewCount} verified review
                      {realReviewCount === 1 ? '' : 's'})
                    </span>
                  </>
                ) : (
                  <span>Customer reviews below (COD verified)</span>
                )}
              </a>
            </div>
          </div>
        )}

        {/* Outlined Offer Box (§5.3) */}
        <div className="rounded-[20px] border-[1.5px] border-[var(--ns-line)] bg-[var(--ns-green-50)]/50 p-5 flex flex-col gap-3">
          {!product.isCombo && (
            <div className="flex items-center gap-3 text-[14px] text-[var(--ns-ink)] font-medium">
              <Sparkles className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
              <span>
                <strong>Buy 4, get 1 free:</strong> Mix &amp; match any single products.
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 text-[14px] text-[var(--ns-ink)] font-medium">
            <Truck className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
            <span>
              {product.isCombo ? (
                <>
                  <strong>FREE delivery:</strong> Included across Pakistan · 2-5 working days.
                </>
              ) : (
                <>
                  <strong>Free delivery:</strong> {FREE_DELIVERY_COPY.detail}
                </>
              )}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[14px] text-[var(--ns-ink)] font-medium">
            <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)] shrink-0" />
            <span>
              <strong>WhatsApp confirmed:</strong> Every order is confirmed on WhatsApp before dispatch.
            </span>
          </div>
        </div>

        {/* 4 Trust Ticks (§5.3) */}
        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>100% natural ingredients</span>
          </div>
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>Non GMO</span>
          </div>
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>Vegan formula</span>
          </div>
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>Cruelty free</span>
          </div>
        </div>

        {/* Native HTML Details Sections (always present in SSR HTML, not JS-only) */}
        <div className="border-t border-[var(--ns-line)] divide-y divide-[var(--ns-line)] pt-1">
          {/* 1. Benefits / What's inside */}
          <details open className="group py-4">
            <summary className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)] cursor-pointer list-none">
              <span>
                {product.slug === 'everyday-energy-pack'
                  ? "What's inside & benefits"
                  : 'Benefits'}
              </span>
              <ChevronDown className="w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 group-open:rotate-180 group-open:text-[var(--ns-green)]" />
            </summary>
            <ul className="mt-3 flex flex-col gap-2 pl-4 list-disc text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
              {product.benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </details>

          {/* 2. How to use */}
          <details open className="group py-4">
            <summary className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)] cursor-pointer list-none">
              <span>How to use</span>
              <ChevronDown className="w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 group-open:rotate-180 group-open:text-[var(--ns-green)]" />
            </summary>
            {product.slug === 'everyday-energy-pack' ? (
              <ul className="mt-3 flex flex-col gap-2 pl-4 list-disc text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                <li>
                  <strong>Morning beetroot drink:</strong> Mix 1 tsp Beetroot Powder in water, fresh juice, or a smoothie.
                </li>
                <li>
                  <strong>Haldi in food/milk:</strong> Stir ¼–½ tsp Organic Turmeric Powder in warm milk or daily cooking.
                </li>
                <li>
                  <strong>Moringa capsules:</strong> Take daily as directed on the label with water.
                </li>
              </ul>
            ) : (
              <p className="mt-3 text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                {product.howToUse}
              </p>
            )}
          </details>

          {/* 3. Ingredients */}
          <details open className="group py-4">
            <summary className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)] cursor-pointer list-none">
              <span>Ingredients</span>
              <ChevronDown className="w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 group-open:rotate-180 group-open:text-[var(--ns-green)]" />
            </summary>
            <p className="mt-3 text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
              {product.ingredients}
            </p>
          </details>

          {/* 4. Shipping and returns */}
          <details className="group py-4">
            <summary className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)] cursor-pointer list-none">
              <span>Shipping &amp; returns</span>
              <ChevronDown className="w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 group-open:rotate-180 group-open:text-[var(--ns-green)]" />
            </summary>
            <p className="mt-3 text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
              {product.isCombo
                ? 'FREE delivery nationwide across Pakistan in 2–5 working days via Cash on Delivery. If damaged upon arrival, contact us on WhatsApp within 48 hours for immediate replacement.'
                : `Nationwide Cash on Delivery across Pakistan in 2–5 working days. ${FREE_DELIVERY_COPY.detail} If damaged upon arrival, contact us on WhatsApp within 48 hours for immediate replacement.`}
            </p>
          </details>
        </div>
      </div>

      {/* Mobile Sticky Add to Cart (Bundles only, shown only when main CTA scrolls out of view) */}
      {product.isCombo && showMobileSticky && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[var(--ns-line)] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[var(--ns-ink)] truncate">
              {product.name}
            </p>
            <p className="text-[14px] font-black text-[var(--ns-green)]">
              {formatPKRWithDot(selectedVariant.price)} — FREE delivery
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-primary !min-h-[44px] !px-5 text-[14px] font-semibold shrink-0 flex items-center gap-1.5"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to cart</span>
          </button>
        </div>
      )}
    </div>
  );
}
