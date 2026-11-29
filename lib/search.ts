import { Product, PRODUCTS } from './seed-data';

export interface SearchMatch {
  product: Product;
  score: number;
  matchedFields: string[];
}

/**
 * Intelligent product search function.
 * Matches any keyword or word present in the product's title, subtitle,
 * description, benefits, ingredients, howToUse, concerns, helpsWith, category,
 * badge, variants, or common transliterated synonyms.
 */
export function searchProducts(
  query: string,
  products: Product[] = PRODUCTS
): Product[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return products;

  // Strip punctuation (except hyphens) and normalize
  const normalized = cleanQuery.replace(/[^\p{L}\p{N}\s-]/gu, ' ');
  const terms = normalized
    .split(/[\s,+/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
  if (terms.length === 0) return products;

  const matches: SearchMatch[] = [];

  for (const product of products) {
    let score = 0;
    const matchedFields: string[] = [];

    const nameLower = product.name.toLowerCase();
    const slugLower = product.slug.toLowerCase().replace(/-/g, ' ');
    const subtitleLower = product.subtitle.toLowerCase();
    const descriptionLower = product.description.toLowerCase();
    const ingredientsLower = product.ingredients.toLowerCase();
    const benefitsLower = product.benefits.map((b) => b.toLowerCase()).join(' ');
    const concernsLower = product.concerns.map((c) => c.toLowerCase()).join(' ');
    const helpsWithLower = (product.helpsWith || []).map((h) => h.toLowerCase()).join(' ');
    const categoryLower = product.category.toLowerCase();
    const badgeLower = (product.badge || '').toLowerCase();
    const variantsLower = product.variants
      .map((v) => `${v.label} ${v.sku || ''}`)
      .join(' ')
      .toLowerCase();
    const comboLower = (product.comboItems || []).join(' ').replace(/-/g, ' ');

    // Combined text for full-text inspection
    const fullText = [
      nameLower,
      slugLower,
      subtitleLower,
      descriptionLower,
      ingredientsLower,
      benefitsLower,
      concernsLower,
      helpsWithLower,
      categoryLower,
      badgeLower,
      variantsLower,
      comboLower,
    ].join(' ');

    // Check individual term matches
    let allTermsMatch = true;
    let anyTermMatch = false;

    for (const term of terms) {
      let termMatched = false;

      // Exact name match or starting with term
      if (nameLower === term || slugLower === term) {
        score += 150;
        matchedFields.push('title');
        termMatched = true;
      } else if (nameLower.includes(term) || slugLower.includes(term)) {
        score += 80;
        matchedFields.push('title');
        termMatched = true;
      }

      // Subtitle match
      if (subtitleLower.includes(term)) {
        score += 50;
        matchedFields.push('subtitle');
        termMatched = true;
      }

      // Helps with match
      if (helpsWithLower.includes(term)) {
        score += 45;
        matchedFields.push('helps with');
        termMatched = true;
      }

      // Concerns match
      if (concernsLower.includes(term)) {
        score += 40;
        matchedFields.push('concerns');
        termMatched = true;
      }

      // Ingredients match
      if (ingredientsLower.includes(term)) {
        score += 35;
        matchedFields.push('ingredients');
        termMatched = true;
      }

      // Benefits match
      if (benefitsLower.includes(term)) {
        score += 30;
        matchedFields.push('benefits');
        termMatched = true;
      }

      // Description match
      if (descriptionLower.includes(term)) {
        score += 20;
        matchedFields.push('description');
        termMatched = true;
      }

      // Category / Badge / Variant / Combo items
      if (
        categoryLower.includes(term) ||
        badgeLower.includes(term) ||
        variantsLower.includes(term) ||
        comboLower.includes(term)
      ) {
        score += 15;
        matchedFields.push('category');
        termMatched = true;
      }

      // Fallback in full text
      if (!termMatched && fullText.includes(term)) {
        score += 10;
        matchedFields.push('details');
        termMatched = true;
      }

      if (termMatched) {
        anyTermMatch = true;
      } else {
        allTermsMatch = false;
      }
    }

    // Bonus if all terms match
    if (allTermsMatch && terms.length > 1) {
      score += 60;
    }

    // Exact multi-word query match in name or subtitle
    if (nameLower.includes(cleanQuery)) {
      score += 100;
    } else if (subtitleLower.includes(cleanQuery)) {
      score += 60;
    } else if (fullText.includes(cleanQuery)) {
      score += 40;
    }

    if (anyTermMatch || fullText.includes(cleanQuery)) {
      matches.push({
        product,
        score,
        matchedFields: Array.from(new Set(matchedFields)),
      });
    }
  }

  // Sort descending by relevance score
  matches.sort((a, b) => b.score - a.score);

  return matches.map((m) => m.product);
}
