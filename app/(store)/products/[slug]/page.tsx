import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductDetailView } from '@/components/store/ProductDetailView';
import { ProductGrid } from '@/components/store/ProductGrid';
import { ProductReviewsSection } from '@/components/store/ProductReviewsSection';
import { getApprovedReviewsForProduct } from '@/lib/reviews-store';
import { getProductBySlug, getProducts } from '@/lib/data/products';
import { PRODUCTS } from '@/lib/seed-data';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | NutraStation`,
      description: product.description,
      images: [{ url: product.imageUrl }],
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

  // Related products (same category, excluding current product, max 4)
  const allCategoryProducts = await getProducts({ category: product.category });
  const relatedProducts = allCategoryProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  // If less than 4, fill with other products
  if (relatedProducts.length < 4) {
    const others = (await getProducts()).filter(
      (p) => p.id !== product.id && !relatedProducts.some((r) => r.id === p.id)
    );
    relatedProducts.push(...others.slice(0, 4 - relatedProducts.length));
  }

  // Fetch live approved customer reviews
  const reviews = await getApprovedReviewsForProduct(
    product.id,
    product.slug,
    product.name
  );
  const avgRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        )
      : product.rating;

  // JSON-LD Structured Data (§5.3)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${SITE_URL}${product.imageUrl}`,
    brand: {
      '@type': 'Brand',
      name: 'NutraStation',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: product.variants[0].price,
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/products/${product.slug}`,
    },
    aggregateRating:
      reviews.length > 0 && avgRating
        ? {
            '@type': 'AggregateRating',
            ratingValue: avgRating,
            reviewCount: reviews.length,
          }
        : undefined,
  };

  return (
    <div className="ns-container py-6">
      {/* JSON-LD Script tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Shop', href: '/products' },
          {
            label: product.category,
            href: `/collections/${product.category}`,
          },
          { label: product.name },
        ]}
      />

      {/* Product Detail Two-Column View */}
      <div className="my-8">
        <ProductDetailView product={product} />
      </div>

      {/* Customer Reviews (Shopify-style live submissions) */}
      <ProductReviewsSection
        productId={product.id}
        productSlug={product.slug}
        productName={product.name}
        initialReviews={reviews}
      />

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
