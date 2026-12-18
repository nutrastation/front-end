import assert from 'node:assert/strict';
import { PRODUCTS } from '../lib/seed-data';
import { PRODUCT_SEO, COLLECTION_SEO, GUIDES, SITE_FAQS } from '../lib/seo';
import { STORE_SOCIALS, STORE_SAME_AS } from '../lib/site';

const EXPECTED_PRODUCT_TITLES: Record<string, string> = {
  'beetroot-powder':
    'Beetroot Powder 100g (Chukandar Powder) Price in Pakistan — Rs. 799 | NutraStation',
  'moringa-capsules':
    'Moringa Capsules 50 (Sohanjna) Price in Pakistan — Rs. 699 | NutraStation',
  'turmeric-powder':
    'Organic Turmeric Powder (Haldi) 50g/100g Price in Pakistan | NutraStation',
  'ginger-powder':
    'Ginger Powder 30g (Adrak Powder) Price in Pakistan — Rs. 499 | NutraStation',
  'herbal-bliss-tea':
    'Herbal Tea Price in Pakistan — Rs. 599 | NutraStation',
  'dust-glow':
    'Ubtan Powder Face Mask 50g (Dust Glow) Price in Pakistan — Rs. 399 | NutraStation',
  'earth-glow':
    'Multani Mitti Face Mask 50g (Earth Glow) Price in Pakistan — Rs. 299 | NutraStation',
  'beet-glow':
    'Beetroot Face Mask 50g (Beet Glow) Price in Pakistan — Rs. 399 | NutraStation',
  'citrus-glow':
    'Citrus Face Mask 50g Price in Pakistan — Rs. 399 | NutraStation',
  'golden-glow':
    'Haldi Face Mask 50g (Golden Glow) Price in Pakistan — Rs. 399 | NutraStation',
  'everyday-energy-pack':
    'Beetroot + Turmeric + Moringa Combo — Everyday Energy Pack Rs. 1,999 | NutraStation Pakistan',
  '5-shades-of-glow':
    '5 Face Masks Gift Box (Ubtan, Multani Mitti, Haldi) Rs. 1,999 | NutraStation',
  '5-roots-of-wellness':
    '5 Roots of Wellness Superfood Bundle Rs. 2,499 | NutraStation Pakistan',
};

const EXPECTED_ROMAN_URDU_FAQS: Record<string, string[]> = {
  'beetroot-powder': ['Chukandar powder ke fayde kya hain aur kese use karein?'],
  'moringa-capsules': ['Sohanjna ke fayde kya hain aur moringa capsules kese use karein?'],
  'turmeric-powder': ['Asli haldi kese pehchanein?', 'Haldi wala doodh kese banayein?'],
  'ginger-powder': ['Adrak powder ke fayde kya hain aur adrak wali chai kese banayein?'],
  'herbal-bliss-tea': ['Raat ko herbal tea peene ke fayde kya hain?'],
  'dust-glow': ['Ubtan lagane ka tarika kya hai aur kitni der lagana chahiye?'],
  'earth-glow': ['Multani mitti lagane ka tarika kya hai aur is me kya milayein?'],
  'beet-glow': ['Chukandar chehre par lagane ke fayde kya hain?'],
  'citrus-glow': ['Citrus face mask ke fayde kya hain?'],
  'golden-glow': ['Haldi chehre par lagane ke fayde kya hain aur chehra peela ho jaye to kya karein?'],
  'everyday-energy-pack': [
    'Total kitna pay karna hai?',
    'Delivery kitne din mein?',
    'Payment kese?',
    'Product original/organic hai?',
    'Order confirm kese hoga?',
    'Chukandar, haldi aur sohanjna combo roz kese use karein?',
  ],
  '5-shades-of-glow': ['5 face masks haftay me kese use karein, konsa kab lagayein?'],
  '5-roots-of-wellness': ['5 Roots of Wellness roz kese use karein?'],
};

console.log('--- RUNNING SEO & KEYWORD MAP TESTS ---');

assert.equal(PRODUCTS.length, 13, 'Expected 13 products');
for (const p of PRODUCTS) {
  const seo = PRODUCT_SEO[p.slug];
  assert.ok(seo, `Missing PRODUCT_SEO entry for ${p.slug}`);
  assert.equal(
    seo.title,
    EXPECTED_PRODUCT_TITLES[p.slug],
    `Exact title mismatch for ${p.slug}`
  );
  assert.equal(seo.faqs.length, 6, `Expected 6 FAQs for ${p.slug}`);
  for (const expectedQ of EXPECTED_ROMAN_URDU_FAQS[p.slug]) {
    assert.ok(
      seo.faqs.some((f) => f.question === expectedQ),
      `Missing Roman Urdu FAQ "${expectedQ}" for ${p.slug}`
    );
  }
  assert.ok(
    seo.faqs.some((f) => f.answer.toLowerCase().includes('ask your doctor first')),
    `Missing "ask your doctor first" safety answer for ${p.slug}`
  );
  assert.ok(
    p.imageUrl.endsWith('.webp'),
    `Expected WebP imageUrl for ${p.slug}, got ${p.imageUrl}`
  );
  for (const g of p.gallery) {
    assert.ok(g.endsWith('.webp'), `Expected WebP gallery image for ${p.slug}: ${g}`);
  }
}

assert.ok(
  !JSON.stringify(PRODUCT_SEO['ginger-powder']).toLowerCase().includes('sonth'),
  'ginger-powder must not mention sonth'
);
assert.ok(
  PRODUCT_SEO['beet-glow'].crossLinks?.some((c) => c.slug === 'beetroot-powder'),
  'beet-glow must cross-link beetroot-powder'
);
assert.ok(
  PRODUCT_SEO['beet-glow'].crossLinks?.some((c) => c.slug === '5-shades-of-glow'),
  'beet-glow must cross-link 5-shades-of-glow'
);
assert.ok(
  PRODUCT_SEO['golden-glow'].crossLinks?.some((c) => c.slug === 'turmeric-powder'),
  'golden-glow must cross-link turmeric-powder'
);
assert.ok(
  PRODUCT_SEO['golden-glow'].crossLinks?.some((c) => c.slug === 'dust-glow'),
  'golden-glow must cross-link dust-glow'
);

assert.equal(
  STORE_SOCIALS.find((s) => s.name === 'Facebook')?.url,
  'https://www.facebook.com/profile.php?id=61583178764997'
);
assert.ok(
  STORE_SAME_AS.includes('https://www.facebook.com/profile.php?id=61583178764997')
);

assert.equal(
  COLLECTION_SEO.nutrahealth.title,
  'Organic Superfoods in Pakistan — Beetroot, Moringa, Haldi | NutraStation'
);
assert.equal(
  COLLECTION_SEO.nutraglow.title,
  'Natural Face Masks & Ubtan in Pakistan | NutraStation'
);
assert.ok(GUIDES.length >= 4, 'Expected guides');
assert.ok(SITE_FAQS.length >= 2, 'Expected categorized FAQ sections');

console.log('✅ PASSED: All 13 product SEO configs, Roman Urdu FAQs, Facebook URL, cross-links, and safety rules verified');
