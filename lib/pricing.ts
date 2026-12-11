export const FREE_DELIVERY_THRESHOLD = 1999; // PKR, compared against total AFTER discounts
export const STANDARD_SHIPPING = 250;        // PKR

export interface CartItemPricingInput {
  unitPrice: number;
  qty: number;
  isCombo?: boolean;
}

export interface PricingResult {
  subtotal: number;
  buy4get1Discount: number;
  discountCodeAmount: number;
  totalDiscount: number;
  afterDiscount: number;
  shipping: number;
  total: number;
  freeDeliveryUnlocked: boolean;
  amountAwayFromFreeDelivery: number;
  qualifyingUnitsCount: number;
  freeUnitsCount: number;
  itemsCount: number;
}

/**
 * Calculates Buy 4, Get 1 Free discount for single products only (combos excluded).
 * Every 5 single units unlocks 1 free item (the cheapest among them).
 */
export function calculateBuy4Get1Discount(items: CartItemPricingInput[]): {
  discount: number;
  qualifyingUnitsCount: number;
  freeUnitsCount: number;
} {
  const singleUnitPrices: number[] = [];

  for (const item of items) {
    if (!item.isCombo && item.unitPrice > 0 && item.qty > 0) {
      for (let i = 0; i < item.qty; i++) {
        singleUnitPrices.push(item.unitPrice);
      }
    }
  }

  // Sort ascending so the cheapest unit prices come first
  singleUnitPrices.sort((a, b) => a - b);

  const qualifyingUnitsCount = singleUnitPrices.length;
  const freeUnitsCount = Math.floor(qualifyingUnitsCount / 5);

  let discount = 0;
  for (let i = 0; i < freeUnitsCount; i++) {
    discount += singleUnitPrices[i];
  }

  return { discount, qualifyingUnitsCount, freeUnitsCount };
}

export function calculateCartTotals(
  items: CartItemPricingInput[],
  discountCodeValue = 0,
  discountCodeType: 'fixed' | 'percent' = 'fixed'
): PricingResult {
  let subtotal = 0;
  let itemsCount = 0;

  for (const item of items) {
    if (item.unitPrice > 0 && item.qty > 0) {
      subtotal += item.unitPrice * item.qty;
      itemsCount += item.qty;
    }
  }

  if (itemsCount === 0 || subtotal === 0) {
    return {
      subtotal: 0,
      buy4get1Discount: 0,
      discountCodeAmount: 0,
      totalDiscount: 0,
      afterDiscount: 0,
      shipping: 0,
      total: 0,
      freeDeliveryUnlocked: false,
      amountAwayFromFreeDelivery: FREE_DELIVERY_THRESHOLD,
      qualifyingUnitsCount: 0,
      freeUnitsCount: 0,
      itemsCount: 0,
    };
  }

  const { discount: buy4get1Discount, qualifyingUnitsCount, freeUnitsCount } =
    calculateBuy4Get1Discount(items);

  let discountCodeAmount = 0;
  const remainingAfterBuy4Get1 = Math.max(0, subtotal - buy4get1Discount);

  if (discountCodeValue > 0) {
    if (discountCodeType === 'percent') {
      discountCodeAmount = Math.round((remainingAfterBuy4Get1 * discountCodeValue) / 100);
    } else {
      discountCodeAmount = Math.min(remainingAfterBuy4Get1, discountCodeValue);
    }
  }

  const totalDiscount = buy4get1Discount + discountCodeAmount;
  const afterDiscount = Math.max(0, subtotal - totalDiscount);

  const freeDeliveryUnlocked = afterDiscount >= FREE_DELIVERY_THRESHOLD;
  const shipping = freeDeliveryUnlocked ? 0 : STANDARD_SHIPPING;
  const total = afterDiscount + shipping;
  const amountAwayFromFreeDelivery = freeDeliveryUnlocked
    ? 0
    : FREE_DELIVERY_THRESHOLD - afterDiscount;

  return {
    subtotal,
    buy4get1Discount,
    discountCodeAmount,
    totalDiscount,
    afterDiscount,
    shipping,
    total,
    freeDeliveryUnlocked,
    amountAwayFromFreeDelivery,
    qualifyingUnitsCount,
    freeUnitsCount,
    itemsCount,
  };
}
