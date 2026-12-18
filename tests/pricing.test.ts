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

// Test 7: Exact v8 bundle & threshold cases
{
  const turmericSingle = calculateCartTotals([{ unitPrice: 399, qty: 1, isCombo: false }]);
  assert(turmericSingle.shipping === 250 && turmericSingle.total === 649 && turmericSingle.amountAwayFromFreeDelivery === 1600,
    `Single Turmeric 100g expected shipping=250 total=649 away=1600`);

  const belowByOne = calculateCartTotals([{ unitPrice: 1998, qty: 1, isCombo: true }]);
  assert(belowByOne.freeDeliveryUnlocked === false && belowByOne.shipping === 250 && belowByOne.total === 2248,
    `Subtotal 1998 expected shipping=250 total=2248`);

  const twoEnergyPacks = calculateCartTotals([{ unitPrice: 1999, qty: 2, isCombo: true }]);
  assert(twoEnergyPacks.subtotal === 3998 && twoEnergyPacks.shipping === 0 && twoEnergyPacks.total === 3998,
    `2x Energy Pack expected total=3998 FREE delivery`);

  const oneFiveRoots = calculateCartTotals([{ unitPrice: 2499, qty: 1, isCombo: true }]);
  assert(oneFiveRoots.subtotal === 2499 && oneFiveRoots.shipping === 0 && oneFiveRoots.total === 2499,
    `1x 5 Roots expected total=2499 FREE delivery`);

  const twoFiveRoots = calculateCartTotals([{ unitPrice: 2499, qty: 2, isCombo: true }]);
  assert(twoFiveRoots.subtotal === 4998 && twoFiveRoots.shipping === 0 && twoFiveRoots.total === 4998,
    `2x 5 Roots expected total=4998 FREE delivery`);

  console.log('✓ Bundle quantity maths & Rs 1,998 vs Rs 1,999 delivery threshold passed');
}

console.log('ALL PRICING ENGINE TESTS PASSED SUCCESSFULLY! 🎉');
