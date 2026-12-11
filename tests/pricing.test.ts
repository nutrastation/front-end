import { calculateCartTotals, calculateBuy4Get1Discount, FREE_DELIVERY_THRESHOLD, STANDARD_SHIPPING } from '../lib/pricing';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

console.log('--- Running Pricing Engine Tests ---');

// Test 1: 4 items (no free)
{
  const items = [{ unitPrice: 499, qty: 4, isCombo: false }];
  const { discount, freeUnitsCount } = calculateBuy4Get1Discount(items);
  assert(freeUnitsCount === 0, '4 items should have 0 free units');
  assert(discount === 0, '4 items should have 0 discount');
  console.log('✓ 4 items (no free items) passed');
}

// Test 2: 5 items (cheapest free)
{
  const items = [
    { unitPrice: 499, qty: 4, isCombo: false },
    { unitPrice: 299, qty: 1, isCombo: false },
  ];
  const { discount, freeUnitsCount } = calculateBuy4Get1Discount(items);
  assert(freeUnitsCount === 1, '5 items should give 1 free unit');
  assert(discount === 299, `5 items should discount the cheapest (299), got ${discount}`);
  console.log('✓ 5 items (cheapest item free: Rs 299) passed');
}

// Test 3: 10 items (2 free cheapest)
{
  const items = [
    { unitPrice: 499, qty: 8, isCombo: false },
    { unitPrice: 299, qty: 1, isCombo: false },
    { unitPrice: 349, qty: 1, isCombo: false },
  ];
  const { discount, freeUnitsCount } = calculateBuy4Get1Discount(items);
  assert(freeUnitsCount === 2, '10 items should give 2 free units');
  assert(discount === 299 + 349, `10 items should discount 2 cheapest (299 + 349 = 648), got ${discount}`);
  console.log('✓ 10 items (2 cheapest items free: Rs 648) passed');
}

// Test 4: Mixed combos (combos excluded from Buy 4 Get 1)
{
  const items = [
    { unitPrice: 1999, qty: 1, isCombo: true }, // combo excluded
    { unitPrice: 499, qty: 4, isCombo: false },
    { unitPrice: 299, qty: 1, isCombo: false },
  ];
  const { discount, freeUnitsCount } = calculateBuy4Get1Discount(items);
  assert(freeUnitsCount === 1, '5 non-combo items + 1 combo should still give 1 free unit');
  assert(discount === 299, `Combo excluded, cheapest single item (299) free, got ${discount}`);
  console.log('✓ Mixed combos (combos excluded from Buy-4-Get-1) passed');
}

// Test 5: Threshold exactly 1999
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

// Test 6: Discount pushing total below threshold
{
  // 5 items of 499 = 2495 subtotal.
  // Buy 4 get 1 free discounts 1 item (-499) -> afterDiscount = 1996.
  // Since 1996 < 1999, shipping (250) must apply!
  const items = [{ unitPrice: 499, qty: 5, isCombo: false }];
  const totals = calculateCartTotals(items);
  assert(totals.subtotal === 2495, `Subtotal expected 2495, got ${totals.subtotal}`);
  assert(totals.buy4get1Discount === 499, `Discount expected 499, got ${totals.buy4get1Discount}`);
  assert(totals.afterDiscount === 1996, `After discount expected 1996, got ${totals.afterDiscount}`);
  assert(totals.freeDeliveryUnlocked === false, 'Free delivery should NOT be unlocked when 1996 < 1999');
  assert(totals.shipping === STANDARD_SHIPPING, `Shipping should be ${STANDARD_SHIPPING}, got ${totals.shipping}`);
  assert(totals.total === 1996 + 250, `Total should be 2246, got ${totals.total}`);
  assert(totals.amountAwayFromFreeDelivery === 3, `Should be Rs 3 away from free delivery, got ${totals.amountAwayFromFreeDelivery}`);
  console.log('✓ Discount pushing total below Rs 1,999 properly applies shipping passed');
}

console.log('ALL PRICING ENGINE TESTS PASSED SUCCESSFULLY! 🎉');
