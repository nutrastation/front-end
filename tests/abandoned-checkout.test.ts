import {
  buildAbandonedWhatsAppUrl,
  formatAbandonedItemsSummary,
  getAbandonedMissingFields,
  isAbandonedFormComplete,
  isCapturableCheckoutPhone,
  normalizePhoneForWhatsApp,
} from '../lib/abandoned-checkout';
import {
  deleteAbandonedCheckout,
  getActiveAbandonedCheckouts,
  markAbandonedCheckoutConverted,
  setAbandonedCheckoutContacted,
  upsertAbandonedCheckout,
} from '../lib/abandoned-checkouts-store';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASSED: ${message}`);
}

async function runTests() {
  console.log('--- RUNNING ABANDONED CHECKOUT TESTS ---\n');

  // 1. Phone capture threshold
  const capturable = [
    '03001234567',
    '0300 1234567',
    '+92 325 8960036',
    '923001234567',
    '00923001234567',
    '+9203001234567',
    '3001234567',
    '+44 7700 900077',
  ];
  for (const phone of capturable) {
    assert(isCapturableCheckoutPhone(phone), `Capturable phone accepted: ${phone}`);
  }

  const nonCapturable = ['', '0300', '0300123', '123456', '030012345678901'];
  for (const phone of nonCapturable) {
    assert(!isCapturableCheckoutPhone(phone), `Incomplete/invalid phone rejected: ${phone}`);
  }

  // 2. WhatsApp normalization
  assert(
    normalizePhoneForWhatsApp('0300 1234567') === '923001234567',
    'Normalizes 03xx to 923xx'
  );
  assert(
    normalizePhoneForWhatsApp('+92 300-1234567') === '923001234567',
    'Normalizes +92 3xx to 923xx'
  );
  assert(
    normalizePhoneForWhatsApp('00923258960036') === '923258960036',
    'Normalizes 00923xx to 923xx'
  );
  assert(
    normalizePhoneForWhatsApp('+9203001234567') === '923001234567',
    'Normalizes +9203xx to 923xx'
  );

  // 3. Missing fields calculation
  const phoneOnlyMissing = getAbandonedMissingFields({
    phone: '03001234567',
    name: '',
    address: '',
    city: '',
  });
  assert(
    JSON.stringify(phoneOnlyMissing) ===
      JSON.stringify(['name missing', 'address missing', 'city missing']),
    'Case (a): phone-only detects name, address, city missing'
  );
  assert(
    !isAbandonedFormComplete({
      phone: '03001234567',
      name: '',
      address: '',
      city: '',
    }),
    'Phone-only is not form-complete'
  );

  const editedMissing = getAbandonedMissingFields({
    phone: '03001234567',
    name: 'Ayesha',
    address: '',
    city: 'Lahore',
  });
  assert(
    JSON.stringify(editedMissing) === JSON.stringify(['address missing']),
    'Detects single remaining missing field (address missing)'
  );

  assert(
    isAbandonedFormComplete({
      phone: '03001234567',
      name: 'Ayesha Khan',
      address: 'House 12, Street 4',
      city: 'Lahore',
    }),
    'All required fields present -> form complete'
  );

  // 4. WhatsApp recovery message copy
  const sampleItems = [
    {
      productId: 'p1',
      variantId: 'v1',
      name: 'Beetroot Powder',
      variantLabel: '100g',
      unitPrice: 799,
      qty: 1,
    },
  ];
  assert(
    formatAbandonedItemsSummary(sampleItems) === 'Beetroot Powder (100g) x1',
    'Formats items summary with variant & qty'
  );

  const incompleteWa = buildAbandonedWhatsAppUrl({
    id: 'id-1',
    checkoutSessionId: 'sess-1',
    phone: '03001234567',
    name: 'Ayesha',
    address: '',
    city: '',
    items: sampleItems,
    productAmount: 799,
    delivery: 250,
    totalCod: 1049,
    status: 'abandoned',
    contacted: false,
    firstSeenAt: '2026-12-16T00:00:00.000Z',
    lastUpdatedAt: '2026-12-16T00:00:00.000Z',
  });
  const incompleteMsg = decodeURIComponent(incompleteWa.split('?text=')[1]);
  assert(
    incompleteWa.startsWith('https://wa.me/923001234567?text=') &&
      incompleteMsg ===
        'Assalam o Alaikum, aap ka NutraStation order adhoora reh gaya tha: Beetroot Powder (100g) x1, total Rs. 1,049 COD. Bas address, city reh gaya hai — yahin bhej dein to hum order confirm kar dete hain.',
    'Incomplete WhatsApp template matches exact Urdu/Roman script'
  );

  const completeWa = buildAbandonedWhatsAppUrl({
    id: 'id-2',
    checkoutSessionId: 'sess-2',
    phone: '+923001234567',
    name: 'Ayesha Khan',
    address: 'House 12 Street 4',
    city: 'Lahore',
    items: sampleItems,
    productAmount: 799,
    delivery: 250,
    totalCod: 1049,
    status: 'abandoned',
    contacted: false,
    firstSeenAt: '2026-12-16T00:00:00.000Z',
    lastUpdatedAt: '2026-12-16T00:00:00.000Z',
  });
  const completeMsg = decodeURIComponent(completeWa.split('?text=')[1]);
  assert(
    completeMsg ===
      'Assalam o Alaikum, aap ka NutraStation order tayyar hai lekin place nahi hua: Beetroot Powder (100g) x1, total Rs. 1,049 COD, address: House 12 Street 4, Lahore. Confirm kar dein to hum dispatch kar dete hain.',
    'Complete-form-not-placed WhatsApp template matches exact Urdu/Roman script'
  );

  // 5. Store upsert (single row per session), contacted toggle, conversion & deletion
  const sessA = 'test-session-alpha-123';
  const recA1 = await upsertAbandonedCheckout({
    checkoutSessionId: sessA,
    phone: '03001234567',
    name: '',
    address: '',
    city: '',
    items: sampleItems,
    productAmount: 799,
    delivery: 250,
    totalCod: 1049,
  });

  const recA2 = await upsertAbandonedCheckout({
    checkoutSessionId: sessA,
    phone: '03001234567',
    name: 'Bilal Ahmed',
    address: 'House 44, Sector F-7',
    city: 'Islamabad',
    items: [{ ...sampleItems[0], qty: 2 }],
    productAmount: 1598,
    delivery: 250,
    totalCod: 1848,
  });

  const activeAfterUpsert = await getActiveAbandonedCheckouts();
  const matchingSessionRows = activeAfterUpsert.filter(
    (r) => r.checkoutSessionId === sessA
  );
  assert(matchingSessionRows.length === 1, 'Never creates duplicate rows for same session');
  assert(recA1.id === recA2.id, 'Upsert preserves record ID');
  assert(
    matchingSessionRows[0].name === 'Bilal Ahmed' &&
      matchingSessionRows[0].totalCod === 1848 &&
      getAbandonedMissingFields(matchingSessionRows[0]).length === 0,
    'Case (b): upsert updates fields, cart total, and clears missing fields'
  );

  const contactedRec = await setAbandonedCheckoutContacted(recA2.id, true);
  assert(
    Boolean(contactedRec?.contacted && contactedRec.contactedAt),
    'Manual contacted toggle sets contacted=true & contactedAt'
  );

  // Case (c): placing order marks converted & hides from active list
  await markAbandonedCheckoutConverted({
    checkoutSessionId: sessA,
    phone: '03001234567',
    orderId: 'order-999',
    orderNumber: 'NS9999',
  });

  // Late debounced upsert after order completion must NOT resurrect abandoned row
  await upsertAbandonedCheckout({
    checkoutSessionId: sessA,
    phone: '03001234567',
    name: 'Bilal Ahmed',
    address: 'House 44, Sector F-7',
    city: 'Islamabad',
    items: sampleItems,
    productAmount: 799,
    delivery: 250,
    totalCod: 1049,
  });

  const activeAfterConvert = await getActiveAbandonedCheckouts();
  assert(
    !activeAfterConvert.some((r) => r.checkoutSessionId === sessA),
    'Case (c): converted session never appears in active abandoned list'
  );

  const deletedOk = await deleteAbandonedCheckout(recA2.id);
  assert(deletedOk, 'Deletes record cleanly');

  console.log('\n🎉 ALL ABANDONED CHECKOUT TESTS PASSED!');
}

runTests().catch((err) => {
  console.error('❌ Test runner failed:', err);
  process.exit(1);
});
