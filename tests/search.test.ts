import { searchProducts } from '../lib/search';
import { PRODUCTS } from '../lib/seed-data';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASSED: ${message}`);
}

console.log('--- RUNNING SEARCH FUNCTIONALITY TESTS ---\n');

// 1. Search by product name
{
  const results = searchProducts('turmeric', PRODUCTS);
  assert(results.length >= 2, 'Should find products for "turmeric"');
  assert(
    results.some((p) => p.slug === 'turmeric-powder'),
    'Should match turmeric-powder'
  );
  assert(
    results.some((p) => p.slug === 'golden-glow'),
    'Should match golden-glow for turmeric'
  );
}

// 2. Search by local / transliterated words (ubtan, haldi, multani, mitti)
{
  const ubtanResults = searchProducts('ubtan', PRODUCTS);
  assert(
    ubtanResults.some((p) => p.slug === 'dust-glow'),
    'Should find Dust Glow for "ubtan"'
  );

  const multaniResults = searchProducts('multani', PRODUCTS);
  assert(
    multaniResults.some((p) => p.slug === 'earth-glow'),
    'Should find Earth Glow for "multani"'
  );

  const mittiResults = searchProducts('mitti', PRODUCTS);
  assert(
    mittiResults.some((p) => p.slug === 'earth-glow'),
    'Should find Earth Glow for "mitti"'
  );

  const haldiResults = searchProducts('haldi', PRODUCTS);
  assert(
    haldiResults.some((p) => p.slug === 'golden-glow'),
    'Should find Golden Glow for "haldi"'
  );
}

// 3. Search by ingredient
{
  const chamomileResults = searchProducts('chamomile', PRODUCTS);
  assert(
    chamomileResults.some((p) => p.slug === 'herbal-bliss-tea'),
    'Should find Herbal Bliss Tea for ingredient "chamomile"'
  );

  const sandalwoodResults = searchProducts('sandalwood', PRODUCTS);
  assert(
    sandalwoodResults.some((p) => p.slug === 'dust-glow') &&
      sandalwoodResults.some((p) => p.slug === 'citrus-glow'),
    'Should find products containing sandalwood ingredient'
  );

  const orangeResults = searchProducts('orange', PRODUCTS);
  assert(
    orangeResults.some((p) => p.slug === 'citrus-glow'),
    'Should find Citrus Glow for "orange"'
  );

  const curcuminResults = searchProducts('curcumin', PRODUCTS);
  assert(
    curcuminResults.some((p) => p.slug === 'golden-glow') ||
      curcuminResults.some((p) => p.slug === 'turmeric-powder'),
    'Should find products containing curcumin'
  );
}

// 4. Search by skin / health concerns
{
  const acneResults = searchProducts('acne', PRODUCTS);
  assert(
    acneResults.some((p) => p.slug === 'golden-glow') &&
      acneResults.some((p) => p.slug === 'earth-glow'),
    'Should find products helping with "acne"'
  );

  const tanResults = searchProducts('tan', PRODUCTS);
  assert(
    tanResults.some((p) => p.slug === 'dust-glow') &&
      tanResults.some((p) => p.slug === 'citrus-glow'),
    'Should find products helping with "tan"'
  );

  const digestionResults = searchProducts('digestion', PRODUCTS);
  assert(
    digestionResults.some((p) => p.slug === 'ginger-powder') &&
      digestionResults.some((p) => p.slug === 'herbal-bliss-tea'),
    'Should find products for "digestion"'
  );

  const sleepResults = searchProducts('sleep', PRODUCTS);
  assert(
    sleepResults.some((p) => p.slug === 'herbal-bliss-tea'),
    'Should find Herbal Bliss Tea for "sleep"'
  );
}

// 5. Search by combos / packaging words
{
  const giftBoxResults = searchProducts('gift box', PRODUCTS);
  assert(
    giftBoxResults.some((p) => p.isCombo),
    'Should find gift boxes for "gift box"'
  );

  const capsulesResults = searchProducts('capsules', PRODUCTS);
  assert(
    capsulesResults.some((p) => p.slug === 'moringa-capsules'),
    'Should find Moringa Capsules for "capsules"'
  );
}

// 6. Multi-word search
{
  const multiResults = searchProducts('bridal glow ubtan', PRODUCTS);
  assert(
    multiResults.length > 0 && multiResults[0].slug === 'dust-glow',
    'Dust Glow should be #1 result for "bridal glow ubtan"'
  );
}

// 7. Case-insensitivity & punctuation
{
  const caseResults = searchProducts('  TURMERIC-POWDER, organic!  ', PRODUCTS);
  assert(
    caseResults.some((p) => p.slug === 'turmeric-powder'),
    'Should handle uppercase and punctuation'
  );
}

// 8. Empty & zero results
{
  const emptyResults = searchProducts('', PRODUCTS);
  assert(emptyResults.length === PRODUCTS.length, 'Empty search returns all products');

  const zeroResults = searchProducts('quantumxyz12345nonexistent', PRODUCTS);
  assert(zeroResults.length === 0, 'Nonexistent query returns 0 results');
}

console.log('\n🎉 ALL SEARCH UNIT TESTS PASSED SUCCESSFULLY!');
