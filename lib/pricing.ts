export const FREE_DELIVERY_THRESHOLD = 1999; // PKR, compared against total AFTER discounts
export const STANDARD_SHIPPING = 250;        // PKR

export interface CartItemPricingInput {
  unitPrice: number;
  qty: number;
  isCombo?: boolean;
}

export interface PricingResult {
  subtotal: number;
  discountCodeAmount: number;
  totalDiscount: number;
  afterDiscount: number;
  shipping: number;
  total: number;
  freeDeliveryUnlocked: boolean;
  amountAwayFromFreeDelivery: number;
  itemsCount: number;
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
      discountCodeAmount: 0,
      totalDiscount: 0,
      afterDiscount: 0,
      shipping: 0,
      total: 0,
      freeDeliveryUnlocked: false,
      amountAwayFromFreeDelivery: FREE_DELIVERY_THRESHOLD,
      itemsCount: 0,
    };
  }

  let discountCodeAmount = 0;
  if (discountCodeValue > 0) {
    if (discountCodeType === 'percent') {
      discountCodeAmount = Math.round((subtotal * discountCodeValue) / 100);
    } else {
      discountCodeAmount = Math.min(subtotal, discountCodeValue);
    }
  }

  const totalDiscount = discountCodeAmount;
  const afterDiscount = Math.max(0, subtotal - totalDiscount);

  const freeDeliveryUnlocked = afterDiscount >= FREE_DELIVERY_THRESHOLD;
  const shipping = freeDeliveryUnlocked ? 0 : STANDARD_SHIPPING;
  const total = afterDiscount + shipping;
  const amountAwayFromFreeDelivery = freeDeliveryUnlocked
    ? 0
    : FREE_DELIVERY_THRESHOLD - afterDiscount;

  return {
    subtotal,
    discountCodeAmount,
    totalDiscount,
    afterDiscount,
    shipping,
    total,
    freeDeliveryUnlocked,
    amountAwayFromFreeDelivery,
    itemsCount,
  };
}
