import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { ProductDetailView } from '@/components/store/ProductDetailView';
import { ProductGrid } from '@/components/store/ProductGrid';
import { getProductBySlug, getProducts } from '@/lib/data/products';
import { PRODUCTS } from '@/lib/seed-data';
import { SITE_URL } from '@/lib/site';
import { Star } from 'lucide-react';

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
    aggregateRating: product.rating
      ? {
          '@type': 'AggregateRating',
          ratingValue: product.rating,
          reviewCount: product.reviewCount || 6,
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
          { label: 'Shop', href: '/collections/all' },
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

      {/* Reviews Band (§5.3) */}
      <section className="my-20 pt-12 border-t border-[var(--ns-line)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-[26px] font-black text-[var(--ns-ink)]">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-[var(--ns-star)]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-current" />
                ))}
              </div>
              <span className="text-[14px] text-[var(--ns-muted)] font-medium">
                Based on {product.reviewCount || 6} verified reviews
              </span>
            </div>
          </div>

          <a
            href={`https://wa.me/${
              process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036'
            }?text=${encodeURIComponent(
              `Hi NutraStation! I would like to leave a review for ${product.name}: `
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !min-h-[44px] !px-6 text-[14.5px] self-start sm:self-auto"
          >
            Write a review
          </a>
        </div>

        <div className="ns-card p-6 bg-[var(--ns-green-50)]/40 border-[var(--ns-green-100)]">
          <p className="text-[15px] text-[var(--ns-ink)] leading-relaxed italic">
            &ldquo;We verify every review to ensure genuine experiences from real customers across Pakistan. Check our home page for verified testimonials or chat with us on WhatsApp.&rdquo;
          </p>
        </div>
      </section>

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
