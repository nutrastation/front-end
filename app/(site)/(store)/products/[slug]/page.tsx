import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductDetailView } from '@/components/store/ProductDetailView';
import { ProductGrid } from '@/components/store/ProductGrid';
import { ProductReviewsSection } from '@/components/store/ProductReviewsSection';
import { getApprovedReviewsForProduct } from '@/lib/reviews-store';
import { getProductBySlug, getProducts } from '@/lib/data/products';
import { PRODUCTS, CATEGORIES } from '@/lib/seed-data';
import { PRODUCT_SEO } from '@/lib/seo';
import { FREE_DELIVERY_THRESHOLD, STANDARD_SHIPPING } from '@/lib/pricing';
import { FREE_DELIVERY_COPY, SITE_URL } from '@/lib/site';
import { formatPKR } from '@/lib/format';

export const dynamic = 'force-dynamic';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const CATEGORY_NAMES: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c.name])
);

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  const seo = PRODUCT_SEO[product.slug];
  const fullTitle = seo?.title || `${product.name} | NutraStation`;
  const description = seo?.description || product.description;
  const canonicalUrl = `${SITE_URL}/products/${product.slug}`;
  const productImageUrl = `${SITE_URL}${product.imageUrl}`;
  const imageAlt = seo?.imageAlts[0] || product.name;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_PK',
      url: canonicalUrl,
      siteName: 'NutraStation',
      title: fullTitle,
      description,
      images: [
        {
          url: productImageUrl,
          width: 1080,
          height: 1080,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [productImageUrl],
    },
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const seo = PRODUCT_SEO[product.slug];
  const canonicalUrl = `${SITE_URL}/products/${product.slug}`;
  const categoryName = CATEGORY_NAMES[product.category] || product.category;

  // Bundle <-> Product internal linking
  const includedProducts =
    product.isCombo && product.comboItems?.length
      ? PRODUCTS.filter((p) => product.comboItems?.includes(p.slug))
      : [];
  const matchingCombos = !product.isCombo
    ? PRODUCTS.filter(
        (p) => p.isCombo && p.comboItems?.includes(product.slug)
      )
    : [];

  // Related products (same category, excluding current product, max 4)
  const allCategoryProducts = await getProducts({ category: product.category });
  const relatedProducts = allCategoryProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  if (relatedProducts.length < 4) {
    const others = (await getProducts()).filter(
      (p) => p.id !== product.id && !relatedProducts.some((r) => r.id === p.id)
    );
    relatedProducts.push(...others.slice(0, 4 - relatedProducts.length));
  }

  // Fetch live approved customer reviews ONLY
  const reviews = await getApprovedReviewsForProduct(
    product.id,
    product.slug,
    product.name
  );
  const realAvgRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        )
      : null;

  const merchantReturnPolicy = {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'PK',
    returnPolicyCategory:
      'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 2,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/FreeReturn',
    description:
      'Free replacement within 48 hours via WhatsApp for damaged or incorrect parcels. Opened organic powders or masks are non-returnable for hygiene.',
  };

  const makeOffer = (variant: (typeof product.variants)[number]) => ({
    '@type': 'Offer',
    name: `${product.name} — ${variant.label}`,
    sku: variant.sku || variant.id,
    priceCurrency: 'PKR',
    price: variant.price,
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    url: canonicalUrl,
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: {
        '@type': 'MonetaryAmount',
        value: variant.price >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_SHIPPING,
        currency: 'PKR',
      },
      shippingDestination: {
        '@type': 'DefinedRegion',
        addressCountry: 'PK',
      },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: {
          '@type': 'QuantitativeValue',
          minValue: 0,
          maxValue: 1,
          unitCode: 'DAY',
        },
        transitTime: {
          '@type': 'QuantitativeValue',
          minValue: 2,
          maxValue: 5,
          unitCode: 'DAY',
        },
      },
    },
    hasMerchantReturnPolicy: merchantReturnPolicy,
  });

  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonicalUrl}#product`,
    name: seo?.h1 || product.name,
    description: seo?.description || product.description,
    sku: product.variants[0]?.sku || product.id,
    mpn: product.variants[0]?.sku || product.id,
    category: categoryName,
    image: product.gallery.map((img) => `${SITE_URL}${img}`),
    url: canonicalUrl,
    brand: {
      '@type': 'Brand',
      name: 'NutraStation',
    },
    offers:
      product.variants.length > 1
        ? product.variants.map(makeOffer)
        : makeOffer(product.variants[0]),
  };

  if (reviews.length > 0 && realAvgRating !== null) {
    productJsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: realAvgRating,
      reviewCount: reviews.length,
    };
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Shop',
        item: `${SITE_URL}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: categoryName,
        item: `${SITE_URL}/collections/${product.category}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: product.name,
        item: canonicalUrl,
      },
    ],
  };

  const faqItems = seo?.faqs || [];
  const faqJsonLd =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <div className={`ns-container py-6 ${product.isCombo ? 'pb-24 md:pb-6' : ''}`}>
      {/* Structured Data: Product, BreadcrumbList, FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Visible Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Shop', href: '/products' },
          {
            label: categoryName,
            href: `/collections/${product.category}`,
          },
          { label: product.name },
        ]}
      />

      {/* Product Detail Two-Column View */}
      <div className="my-8">
        <ProductDetailView
          product={product}
          realReviewCount={reviews.length}
          realAvgRating={realAvgRating}
        />
      </div>

      {/* Product <-> Bundle <-> Collection Internal Links */}
      <section className="my-12 rounded-[24px] border border-[var(--ns-line)] bg-[var(--ns-green-50)]/45 p-6 sm:p-8 flex flex-col gap-5">
        {includedProducts.length > 0 && (
          <div>
            <h2 className="text-[20px] sm:text-[22px] font-black text-[var(--ns-ink)]">
              What&apos;s inside {product.name}
            </h2>
            <p className="text-[14px] text-[var(--ns-muted)] mt-1">
              Explore each full-size product included in this bundle:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
              {includedProducts.map((item) => {
                const displayVariant =
                  (item.slug === 'turmeric-powder'
                    ? item.variants.find((v) => v.id === 'var-turmeric-100')
                    : undefined) || item.variants[0];
                return (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="flex items-center justify-between gap-3 rounded-[16px] bg-white border border-[var(--ns-line)] px-4 py-3 hover:border-[var(--ns-green)] transition-colors"
                  >
                    <div>
                      <p className="text-[14.5px] font-bold text-[var(--ns-ink)]">
                        {item.name}
                      </p>
                      <p className="text-[12.5px] text-[var(--ns-muted)]">
                        {displayVariant?.label} · {formatPKR(displayVariant?.price || 0)} separately
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {matchingCombos.length > 0 && (
          <div>
            <h2 className="text-[20px] sm:text-[22px] font-black text-[var(--ns-ink)]">
              Save more with value bundles featuring {product.name}
            </h2>
            <p className="text-[14px] text-[var(--ns-muted)] mt-1">
              {FREE_DELIVERY_COPY.short} — pair {product.name} inside our curated gift boxes:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {matchingCombos.map((combo) => (
                <Link
                  key={combo.id}
                  href={`/products/${combo.slug}`}
                  className="flex items-center justify-between gap-3 rounded-[16px] bg-white border border-[var(--ns-line)] px-4 py-3.5 hover:border-[var(--ns-green)] transition-colors"
                >
                  <div>
                    <p className="text-[15px] font-bold text-[var(--ns-ink)]">
                      {combo.name}
                    </p>
                    <p className="text-[13px] text-[var(--ns-green)] font-semibold">
                      {formatPKR(combo.variants[0]?.price || 0)} · {combo.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {seo?.crossLinks && seo.crossLinks.length > 0 && (
          <div>
            <h2 className="text-[18px] sm:text-[20px] font-black text-[var(--ns-ink)]">
              Complete your daily routine
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {seo.crossLinks.map((linkItem) => {
                const target = PRODUCTS.find((p) => p.slug === linkItem.slug);
                if (!target) return null;
                return (
                  <Link
                    key={linkItem.slug}
                    href={`/products/${target.slug}`}
                    className="flex items-center justify-between gap-3 rounded-[16px] bg-white border border-[var(--ns-line)] px-4 py-3.5 hover:border-[var(--ns-green)] transition-colors"
                  >
                    <div>
                      <p className="text-[14.5px] font-bold text-[var(--ns-green)] hover:underline">
                        {linkItem.anchorText}
                      </p>
                      <p className="text-[12.5px] text-[var(--ns-muted)] mt-0.5">
                        {linkItem.note} · {formatPKR(target.variants[0]?.price || 0)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--ns-green-100)] text-[14px]">
          <span className="font-semibold text-[var(--ns-ink)]">Browse more:</span>
          <Link
            href={`/collections/${product.category}`}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-semibold text-[var(--ns-green)] hover:border-[var(--ns-green)] transition-colors"
          >
            All {categoryName}
          </Link>
          <Link
            href="/collections/combos"
            className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-semibold text-[var(--ns-ink)] hover:border-[var(--ns-green)] transition-colors"
          >
            Value Combos
          </Link>
          <Link
            href="/products"
            className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-semibold text-[var(--ns-ink)] hover:border-[var(--ns-green)] transition-colors"
          >
            Shop All Products
          </Link>
          <Link
            href="/guides"
            className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-semibold text-[var(--ns-ink)] hover:border-[var(--ns-green)] transition-colors"
          >
            Wellness & Usage Guides
          </Link>
          <Link
            href="/faq"
            className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--ns-line)] font-semibold text-[var(--ns-ink)] hover:border-[var(--ns-green)] transition-colors"
          >
            COD & Shipping FAQ
          </Link>
        </div>
      </section>

      {/* Visible 6-Question FAQ in HTML */}
      {faqItems.length > 0 && (
        <section className="my-16 pt-12 border-t border-[var(--ns-line)]">
          <div className="mb-8">
            <h2 className="text-[clamp(24px,2.4vw,32px)] font-black text-[var(--ns-ink)]">
              Frequently Asked Questions — {product.name}
            </h2>
            <p className="text-[15px] text-[var(--ns-muted)] mt-1">
              Price, usage, taste, safety, Cash on Delivery in Pakistan, and storage guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqItems.map((item) => (
              <div
                key={item.question}
                className="ns-card p-6 bg-white flex flex-col gap-2"
              >
                <h3 className="text-[16px] font-bold text-[var(--ns-ink)]">
                  {item.question}
                </h3>
                <p className="text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Customer Reviews (Shopify-style live submissions) */}
      <div id="reviews">
        <ProductReviewsSection
          productId={product.id}
          productSlug={product.slug}
          productName={product.name}
          initialReviews={reviews}
        />
      </div>

      {/* Complete the ritual (§5.3: 4 related products) */}
      <section className="my-20 pt-12 border-t border-[var(--ns-line)]">
        <div className="mb-8">
          <h2 className="text-[clamp(26px,2.4vw,34px)] font-black text-[var(--ns-ink)]">
            Complete the ritual
          </h2>
          <p className="text-[16px] text-[var(--ns-muted)] mt-1">
            Pairs perfectly with your {product.name} regimen.
          </p>
        </div>

        <ProductGrid products={relatedProducts} />
      </section>
    </div>
  );
}
