import assert from 'node:assert/strict';

function createStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => store.clear(),
  };
}

async function run() {
  process.env.NEXT_PUBLIC_META_PIXEL_ID = '1506117084528833';

  const calls: unknown[][] = [];
  const localStorageMock = createStorage();
  const sessionStorageMock = createStorage();

  // Set up browser globals BEFORE importing meta-pixel.ts (with fbq initially missing)
  (globalThis as Record<string, unknown>).window = {
    localStorage: localStorageMock,
    sessionStorage: sessionStorageMock,
    fbq: undefined,
  };

  const pixel = await import('../lib/meta-pixel');

  console.log('--- RUNNING META PIXEL UNIT TESTS ---');

  // 1. AddToCart queued before fbq finishes mounting
  pixel.trackAddToCart({
    id: 'prod-dust-glow',
    name: 'Dust Glow (Ubtan)',
    variantLabel: '50 g',
    price: 499,
    qty: 2,
  });
  assert.equal(calls.length, 0, 'Should queue event while window.fbq is undefined');

  // Attach mock fbq and wait for 50ms flush loop
  ((globalThis as Record<string, unknown>).window as { fbq: (...args: unknown[]) => void }).fbq =
    (...args: unknown[]) => {
      calls.push(args);
    };

  await new Promise((r) => setTimeout(r, 120));
  assert.equal(calls.length, 1, 'Queued AddToCart must flush once fbq loads');
  assert.deepEqual(calls[0], [
    'track',
    'AddToCart',
    {
      content_ids: ['prod-dust-glow'],
      content_name: 'Dust Glow (Ubtan) (50 g)',
      content_type: 'product',
      value: 998,
      currency: 'PKR',
      contents: [{ id: 'prod-dust-glow', quantity: 2, item_price: 499 }],
      num_items: 2,
    },
  ]);
  console.log('✅ PASSED: AddToCart queues safely before fbq loads and sends full PKR params');

  // 2. InitiateCheckout skips empty cart, fires with full items when non-empty
  pixel.trackInitiateCheckout({ items: [], value: 0 });
  assert.equal(calls.length, 1, 'InitiateCheckout must not fire on empty cart');

  pixel.trackInitiateCheckout({
    items: [
      { id: 'prod-dust-glow', quantity: 2 },
      { id: 'prod-beet-glow', quantity: 1 },
    ],
    value: 1497,
  });
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1], [
    'track',
    'InitiateCheckout',
    {
      content_ids: ['prod-dust-glow', 'prod-beet-glow'],
      contents: [
        { id: 'prod-dust-glow', quantity: 2 },
        { id: 'prod-beet-glow', quantity: 1 },
      ],
      num_items: 3,
      value: 1497,
      currency: 'PKR',
      content_type: 'product',
    },
  ]);
  console.log('✅ PASSED: InitiateCheckout fires with contents, num_items, value, PKR and ignores empty cart');

  // 3. Purchase ignores cancelled / zero orders and deduplicates per orderNumber
  pixel.trackPurchase({
    orderNumber: 'NS1003',
    status: 'cancelled',
    items: [{ id: 'prod-dust-glow', quantity: 1, itemPrice: 499 }],
    value: 749,
  });
  assert.equal(calls.length, 2, 'Cancelled order must never fire Purchase');

  pixel.trackPurchase({
    orderNumber: 'NS1004',
    status: 'pending',
    items: [
      { id: 'prod-dust-glow', quantity: 2, itemPrice: 499 },
      { id: 'prod-earth-glow', quantity: 1, itemPrice: 299 },
    ],
    value: 1547,
  });
  assert.equal(calls.length, 3);
  assert.deepEqual(calls[2], [
    'track',
    'Purchase',
    {
      value: 1547,
      currency: 'PKR',
      content_ids: ['prod-dust-glow', 'prod-earth-glow'],
      contents: [
        { id: 'prod-dust-glow', quantity: 2, item_price: 499 },
        { id: 'prod-earth-glow', quantity: 1, item_price: 299 },
      ],
      num_items: 3,
      content_type: 'product',
    },
    { eventID: 'NS1004' },
  ]);

  // Reload/re-render simulation for same orderNumber must NOT fire twice
  pixel.trackPurchase({
    orderNumber: 'ns1004',
    status: 'pending',
    items: [{ id: 'prod-dust-glow', quantity: 2, itemPrice: 499 }],
    value: 1547,
  });
  assert.equal(calls.length, 3, 'Duplicate/refresh Purchase for same orderNumber must not double-fire');
  console.log('✅ PASSED: Purchase sends full payload with eventID and deduplicates across refreshes');

  console.log('\n🎉 ALL META PIXEL UNIT TESTS PASSED!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
