import assert from 'node:assert/strict';
import { PRODUCTS } from '../lib/seed-data';
import { PRODUCT_SEO, COLLECTION_SEO, GUIDES, SITE_FAQS } from '../lib/seo';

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
    'Beetroot + Turmeric + Moringa Combo — Everyday Energy Pack Rs. 1,499 | NutraStation Pakistan',
  '5-shades-of-glow':
    '5 Face Masks Gift Box (Ubtan, Multani Mitti, Haldi) Rs. 1,499 | NutraStation',
  '5-roots-of-wellness':
    '5 Roots of Wellness Superfood Bundle Rs. 1,999 | NutraStation Pakistan',
};

console.log('--- RUNNING SEO DATA & PRODUCT INTEGRITY TESTS ---');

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
  assert.ok(
    p.imageUrl.endsWith('.webp'),
    `Expected WebP imageUrl for ${p.slug}, got ${p.imageUrl}`
  );
  for (const g of p.gallery) {
    assert.ok(g.endsWith('.webp'), `Expected WebP gallery image for ${p.slug}: ${g}`);
  }
}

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

console.log('✅ PASSED: All 13 product SEO configs, exact titles, 6 FAQs, WebP images, and collections verified');
