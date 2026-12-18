'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';
import { QtyStepper } from './QtyStepper';
import { FREE_DELIVERY_THRESHOLD } from '@/lib/pricing';
import { PRODUCTS } from '@/lib/seed-data';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    getTotals,
    addItem,
  } = useCartStore();

  const totals = getTotals();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  // Smooth open/close transition lifecycle
  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setClosing(false);
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }

    if (rendered) {
      setClosing(true);
      document.body.style.overflow = '';
      const timer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, 210);
      return () => window.clearTimeout(timer);
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, rendered]);

  // Escape key closes drawer cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  // Dynamic category-based product recommendation
  const cartProductIdsKey = items.map((i) => i.id).sort().join(',');
  const upsellProduct = useMemo(() => {
    if (items.length === 0) return null;

    // Get product details for all items currently in cart
    const inCartProducts = items
      .map((item) => PRODUCTS.find((p) => p.id === item.id || p.slug === item.slug))
      .filter((p): p is (typeof PRODUCTS)[0] => Boolean(p));

    // Get unique categories currently represented in the cart
    const uniqueCategories = Array.from(new Set(inCartProducts.map((p) => p.category)));

    // Candidate products that are NOT already in the cart
    const availableProducts = PRODUCTS.filter(
      (p) => !items.some((i) => i.id === p.id || i.slug === p.slug)
    );

    if (availableProducts.length === 0) return null;

    // 1. If all products in cart belong to one specific category, recommend from that same category
    if (uniqueCategories.length === 1) {
      const targetCategory = uniqueCategories[0];
      const sameCategoryProducts = availableProducts.filter(
        (p) => p.category === targetCategory
      );

      if (sameCategoryProducts.length > 0) {
        return sameCategoryProducts[
          Math.floor(Math.random() * sameCategoryProducts.length)
        ];
      }
    }

    // 2. If products in the cart belong to 2 or more different categories (or as fallback),
    // recommend a random product across any category
    return availableProducts[Math.floor(Math.random() * availableProducts.length)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartProductIdsKey]);

  if (!rendered) return null;

  // Single products units for buy 4 get 1 calculation
  const singleUnitsNeeded = 5 - (totals.qualifyingUnitsCount % 5);
  const isBuy4Get1Unlocked = totals.freeUnitsCount > 0;

  // Calculate free delivery progress percentage (0 - 100%)
  const deliveryProgress = Math.min(
    100,
    Math.round((totals.afterDiscount / FREE_DELIVERY_THRESHOLD) * 100)
  );

  // WhatsApp order message prefilled
  const waMessageLines = items.map(
    (i) => `• ${i.name} (${i.variantLabel}) x ${i.qty} = ${formatPKR(i.unitPrice * i.qty)}`
  );
  const waMessage = `Hi NutraStation! I would like to place an order via Cash on Delivery:\n\n${waMessageLines.join(
    '\n'
  )}\n\nSubtotal: ${formatPKR(totals.subtotal)}${
    totals.buy4get1Discount > 0
      ? `\nBuy 4 Get 1 Free Discount: -${formatPKR(totals.buy4get1Discount)}`
      : ''
  }\nShipping: ${
    totals.shipping === 0 ? 'FREE' : formatPKR(totals.shipping)
  }\nTotal: ${formatPKR(totals.total)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-xs ${
          closing ? 'ns-backdrop-close' : 'ns-backdrop-open'
        }`}
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full">
        <div
          className={`w-screen max-w-[440px] bg-white shadow-2xl flex flex-col justify-between sm:rounded-l-[24px] z-10 ${
            closing ? 'ns-drawer-right-close' : 'ns-drawer-right-open'
          }`}
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[var(--ns-line)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[var(--ns-green)]" />
              <h2 className="text-[20px] font-black text-[var(--ns-ink)]">
                Your cart ({totals.itemsCount})
              </h2>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="p-2 -mr-2 text-[var(--ns-ink)] hover:text-[var(--ns-green)] rounded-full hover:bg-[var(--ns-green-50)] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-5">
            {/* 1. Free Delivery Progress Bar */}
            <div className="bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] rounded-[16px] p-3.5">
              <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[var(--ns-green)] mb-2">
                <Truck className="w-4 h-4 shrink-0" />
                <span>
                  {totals.freeDeliveryUnlocked
                    ? 'Delivery: FREE — Free delivery on orders Rs. 1,999+ unlocked!'
                    : `Add Rs. ${new Intl.NumberFormat('en-PK').format(
                        totals.amountAwayFromFreeDelivery
                      )} more for FREE delivery`}
                </span>
              </div>
              <div className="w-full h-[6px] bg-[#DAF0E5] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--ns-green)] transition-all duration-300"
                  style={{ width: `${deliveryProgress}%` }}
                />
              </div>
            </div>

            {/* 2. Buy 4 Get 1 Free Nudge */}
            <div className="flex items-center gap-2 text-[13px] px-3 py-2 rounded-[12px] bg-[var(--ns-green-50)] text-[var(--ns-green)] border border-[var(--ns-green-100)]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {isBuy4Get1Unlocked
                  ? `Your free item is applied! (${totals.freeUnitsCount} free item${
                      totals.freeUnitsCount > 1 ? 's' : ''
                    })`
                  : `Add ${singleUnitsNeeded} more single product${
                      singleUnitsNeeded > 1 ? 's' : ''
                    } and the lowest-priced one is free.`}
              </span>
            </div>

            {/* 3. Items List */}
            {items.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center justify-center gap-3">
                <ShoppingBag className="w-12 h-12 text-[var(--ns-muted)] stroke-1" />
                <p className="text-[16px] font-semibold text-[var(--ns-ink)]">
                  Your cart is empty
                </p>
                <p className="text-[14px] text-[var(--ns-muted)] max-w-[240px]">
                  Explore our natural face masks and superfoods to begin.
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2 btn-primary !min-h-[44px] !px-6 text-[15px]"
                >
                  Start shopping
                </button>
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-[var(--ns-line)]">
                {items.map((item, idx) => (
                  <div
                    key={item.variantId}
                    style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                    className="ns-item-reveal py-4 flex gap-3.5 items-center"
                  >
                    {/* Thumbnail (84px square on white) */}
                    <div className="relative w-[84px] h-[84px] rounded-[14px] bg-white border border-[var(--ns-line)] overflow-hidden shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-1">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="text-[15px] font-bold text-[var(--ns-ink)] hover:text-[var(--ns-green)] truncate transition-colors"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="text-[var(--ns-muted)] hover:text-red-600 transition-colors p-1"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[13px] text-[var(--ns-muted-2)]">
                        {item.variantLabel} · {formatPKR(item.unitPrice)}
                      </p>

                      <div className="flex items-center justify-between mt-1">
                        <QtyStepper
                          size="sm"
                          qty={item.qty}
                          onIncrease={() => updateQty(item.variantId, item.qty + 1)}
                          onDecrease={() => updateQty(item.variantId, item.qty - 1)}
                        />
                        <span className="text-[15px] font-semibold text-[var(--ns-ink)]">
                          {formatPKR(item.unitPrice * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 4. Pairs Well With (Upsell row) */}
            {items.length > 0 && upsellProduct && (
              <div className="border border-[var(--ns-line)] rounded-[20px] p-3.5 bg-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-[50px] h-[50px] rounded-[10px] overflow-hidden bg-white border border-[var(--ns-line)] shrink-0">
                    <Image
                      src={upsellProduct.imageUrl}
                      alt={upsellProduct.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-[var(--ns-green)]">
                      Pairs well with
                    </p>
                    <p className="text-[14px] font-bold text-[var(--ns-ink)] truncate max-w-[170px]">
                      {upsellProduct.name}
                    </p>
                    <p className="text-[13px] text-[var(--ns-muted)]">
                      {formatPKR(upsellProduct.variants[0].price)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const variant = upsellProduct.variants[0];
                    addItem({
                      id: upsellProduct.id,
                      slug: upsellProduct.slug,
                      name: upsellProduct.name,
                      subtitle: upsellProduct.subtitle,
                      variantId: variant.id,
                      variantLabel: variant.label,
                      unitPrice: variant.price,
                      imageUrl: upsellProduct.imageUrl,
                      isCombo: upsellProduct.isCombo,
                    });
                  }}
                  className="px-4 py-1.5 rounded-full border-[1.5px] border-[var(--ns-green)] text-[13px] font-semibold text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-colors"
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[var(--ns-line)] bg-white flex flex-col gap-3">
              {/* Subtotal */}
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-[var(--ns-muted)]">Subtotal</span>
                <span className="font-semibold text-[var(--ns-ink)]">
                  {formatPKR(totals.subtotal)}
                </span>
              </div>

              {/* Discount row if applicable */}
              {totals.buy4get1Discount > 0 && (
                <div className="flex items-center justify-between text-[14px] text-[var(--ns-green)]">
                  <span>Buy 4, Get 1 Free</span>
                  <span className="font-semibold">
                    -{formatPKR(totals.buy4get1Discount)}
                  </span>
                </div>
              )}

              {/* Delivery row */}
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-[var(--ns-muted)]">Delivery</span>
                <span
                  className={`font-semibold ${
                    totals.shipping === 0
                      ? 'text-[var(--ns-green)] uppercase text-[13px]'
                      : 'text-[var(--ns-ink)]'
                  }`}
                >
                  {totals.shipping === 0 ? 'FREE' : formatPKR(totals.shipping)}
                </span>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between text-[17px] font-bold border-t border-[var(--ns-line)] pt-2.5">
                <span>Total (COD)</span>
                <span className="text-[20px] font-black text-[var(--ns-ink)]">
                  {formatPKR(totals.total)}
                </span>
              </div>

              <p className="text-[12.5px] text-[var(--ns-muted)] leading-tight">
                {totals.shipping === 0
                  ? 'Delivery: FREE (orders Rs. 1,999+) · Cash on Delivery across Pakistan.'
                  : 'Flat Rs. 250 delivery below Rs. 1,999 · Cash on Delivery across Pakistan.'}
              </p>

              {/* Primary Checkout Button */}
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full btn-primary !min-h-[52px] text-[16px] font-semibold"
              >
                <span>Check out · {formatPKR(totals.total)}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              {/* Secondary Links: Dedicated Cart Page + WhatsApp */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="text-[13.5px] font-semibold text-[var(--ns-ink)] hover:text-[var(--ns-green)] hover:underline transition-colors"
                >
                  View full cart
                </Link>
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] font-medium text-[var(--ns-green)] hover:underline"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
