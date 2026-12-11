import {
  calculateCartTotals,
  FREE_DELIVERY_THRESHOLD,
  STANDARD_SHIPPING,
} from '../lib/pricing';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

console.log('--- Running Pricing Engine Tests ---');

// Test 1: Multiple single items charge full subtotal + shipping under Rs 1,999
{
  const items = [
    { unitPrice: 499, qty: 2, isCombo: false },
    { unitPrice: 299, qty: 1, isCombo: false },
  ];
  const totals = calculateCartTotals(items);
  assert(totals.subtotal === 1297, `Subtotal expected 1297, got ${totals.subtotal}`);
  assert(totals.totalDiscount === 0, 'No discount should be applied automatically');
  assert(totals.shipping === STANDARD_SHIPPING, 'Shipping should apply under Rs 1,999');
  assert(totals.total === 1297 + STANDARD_SHIPPING, 'Total should include shipping');
  assert(
    totals.amountAwayFromFreeDelivery === FREE_DELIVERY_THRESHOLD - 1297,
    'Remaining amount for free delivery should match threshold diff'
  );
  console.log('✓ Cart subtotal & shipping below threshold passed');
}

// Test 2: Buying 5+ items charges all 5 items without Buy-4-Get-1 discount
{
  const items = [
    { unitPrice: 499, qty: 4, isCombo: false },
    { unitPrice: 299, qty: 1, isCombo: false },
  ];
  const totals = calculateCartTotals(items);
  assert(totals.subtotal === 2295, `Subtotal expected 2295, got ${totals.subtotal}`);
  assert(totals.totalDiscount === 0, 'Buy 4 get 1 free should be disabled');
  assert(totals.freeDeliveryUnlocked === true, 'Orders >= 1999 unlock free delivery');
  assert(totals.shipping === 0, 'Shipping should be 0 when unlocked');
  console.log('✓ 5+ items full subtotal (no Buy-4-Get-1) passed');
}

// Test 3: Threshold exactly 1999
{
  const items = [{ unitPrice: 1999, qty: 1, isCombo: true }];
  const totals = calculateCartTotals(items);
  assert(totals.subtotal === 1999, 'Subtotal should be 1999');
  assert(totals.afterDiscount === 1999, 'After discount should be 1999');
  assert(totals.freeDeliveryUnlocked === true, 'Free delivery should be unlocked at exactly 1999');
  assert(totals.shipping === 0, 'Shipping should be 0 at exactly 1999');
  assert(totals.total === 1999, 'Total should be 1999');
  console.log('✓ Free delivery threshold exactly Rs 1,999 passed');
}

// Test 4: Promo discount pushing total below threshold re-applies shipping
{
  const items = [{ unitPrice: 499, qty: 5, isCombo: false }];
  // 2495 - 500 = 1995 (< 1999 threshold -> Rs 250 shipping applies)
  const totals = calculateCartTotals(items, 500, 'fixed');
  assert(totals.subtotal === 2495, `Subtotal expected 2495, got ${totals.subtotal}`);
  assert(totals.discountCodeAmount === 500, `Discount expected 500, got ${totals.discountCodeAmount}`);
  assert(totals.afterDiscount === 1995, `After discount expected 1995, got ${totals.afterDiscount}`);
  assert(totals.freeDeliveryUnlocked === false, 'Free delivery should NOT be unlocked when 1995 < 1999');
  assert(totals.shipping === STANDARD_SHIPPING, `Shipping should be ${STANDARD_SHIPPING}, got ${totals.shipping}`);
  assert(totals.total === 1995 + STANDARD_SHIPPING, `Total should be 2245, got ${totals.total}`);
  assert(totals.amountAwayFromFreeDelivery === 4, `Should be Rs 4 away, got ${totals.amountAwayFromFreeDelivery}`);
  console.log('✓ Promo discount pushing total below Rs 1,999 properly applies shipping passed');
}

console.log('ALL PRICING ENGINE TESTS PASSED SUCCESSFULLY! 🎉');
