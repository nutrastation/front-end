'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search, X, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { Product, PRODUCTS } from '@/lib/seed-data';
import { searchProducts } from '@/lib/search';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  'Ubtan',
  'Turmeric',
  'Multani Mitti',
  'Beetroot',
  'Ginger',
  'Moringa',
  'Acne',
  'Tan removal',
  'Herbal Tea',
  'Gift Box',
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);
  const { addItem } = useCartStore();

  // Smooth open/close transition lifecycle & input focus
  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setClosing(false);
      const focusTimer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = '';
      };
    }

    if (rendered) {
      setClosing(true);
      document.body.style.overflow = '';
      const closeTimer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
        setQuery('');
        setResults([]);
      }, 190);
      return () => window.clearTimeout(closeTimer);
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, rendered]);

  // Handle global escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Live search as user types
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const matched = searchProducts(query, PRODUCTS);
    setResults(matched);
  }, [query]);

  if (!rendered) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectProduct = (slug: string) => {
    onClose();
    router.push(`/products/${slug}`);
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants[0];
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      subtitle: product.subtitle,
      variantId: defaultVariant.id,
      variantLabel: defaultVariant.label,
      unitPrice: defaultVariant.price,
      imageUrl: product.imageUrl,
      isCombo: product.isCombo,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-start items-center p-3 sm:p-6 md:p-10">
      {/* Click outside to close */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm -z-10 ${
          closing ? 'ns-backdrop-close' : 'ns-backdrop-open'
        }`}
        onClick={onClose}
      />

      {/* Main Search Panel */}
      <div
        className={`w-full max-w-[760px] bg-white rounded-[24px] sm:rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] shadow-2xl overflow-hidden flex flex-col max-h-[88vh] ${
          closing ? 'ns-modal-close' : 'ns-modal-open'
        }`}
      >
        {/* Search Header Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 sm:px-7 py-4 sm:py-5 border-b border-[var(--ns-line)] bg-[var(--ns-surface)]"
        >
          <Search className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--ns-green)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ingredient, benefit, or product..."
            className="flex-1 bg-transparent text-[16px] sm:text-[18px] text-[var(--ns-ink)] outline-none placeholder:text-[var(--ns-muted)] font-medium"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1.5 rounded-full hover:bg-[var(--ns-green-50)] text-[var(--ns-muted)] hover:text-[var(--ns-ink)] transition-colors"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-full text-[13px] sm:text-[14px] font-semibold text-[var(--ns-muted)] hover:text-[var(--ns-ink)] hover:bg-[var(--ns-line)]/50 transition-colors"
          >
            Esc
          </button>
        </form>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {/* 1. When Query is Empty: Popular Keywords */}
          {!query.trim() && (
            <div className="flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[var(--ns-green)]" />
                  <span className="text-[13px] font-bold uppercase tracking-wider text-[var(--ns-muted)]">
                    Popular Searches
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] text-[13.5px] sm:text-[14px] font-medium text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-all active:scale-95"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick links to categories */}
              <div className="pt-4 border-t border-[var(--ns-line)]">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[var(--ns-muted)] block mb-3">
                  Browse by category
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: 'All Products', href: '/products' },
                    { label: 'NutraGlow', href: '/collections/nutraglow' },
                    { label: 'NutraHealth', href: '/collections/nutrahealth' },
                    { label: 'Combos', href: '/collections/combos' },
                  ].map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={onClose}
                      className="p-3 rounded-2xl border border-[var(--ns-line)] hover:border-[var(--ns-green)] hover:bg-[var(--ns-green-50)] text-[14px] font-semibold text-[var(--ns-ink)] text-center transition-all"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. Results Found */}
          {query.trim() && results.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--ns-line)]">
                <span className="text-[13.5px] text-[var(--ns-muted)] font-medium">
                  Found <strong className="text-[var(--ns-ink)]">{results.length}</strong>{' '}
                  {results.length === 1 ? 'product' : 'products'} for &ldquo;{query}&rdquo;
                </span>
                <Link
                  href={`/search?q=${encodeURIComponent(query.trim())}`}
                  onClick={onClose}
                  className="text-[13px] font-bold text-[var(--ns-green)] hover:underline inline-flex items-center gap-1"
                >
                  View full grid <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="flex flex-col divide-y divide-[var(--ns-line)]">
                {results.map((product, idx) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product.slug)}
                    style={{ animationDelay: `${Math.min(idx * 35, 210)}ms` }}
                    className="ns-item-reveal flex items-center justify-between gap-4 py-3 sm:py-3.5 hover:bg-[var(--ns-green-50)]/60 hover:-translate-y-0.5 px-2 sm:px-3 rounded-2xl cursor-pointer transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      {/* Product Thumbnail */}
                      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-white border border-[var(--ns-line)] shrink-0">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex flex-col min-w-0">
                        <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--ns-green)]">
                          {product.category}
                        </span>
                        <h4 className="text-[15px] sm:text-[16px] font-bold text-[var(--ns-ink)] group-hover:text-[var(--ns-green)] transition-colors truncate">
                          {product.name}
                        </h4>
                        <p className="text-[12.5px] sm:text-[13px] text-[var(--ns-muted-2)] truncate max-w-[320px] sm:max-w-[450px]">
                          {product.subtitle}
                        </p>
                        {product.helpsWith && product.helpsWith.length > 0 && (
                          <div className="flex gap-1.5 mt-1 overflow-hidden">
                            {product.helpsWith.slice(0, 2).map((h) => (
                              <span
                                key={h}
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)]"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex flex-col items-end">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[15px] sm:text-[16px] font-extrabold text-[var(--ns-ink)]">
                            {formatPKR(product.variants[0].price)}
                          </span>
                          {product.variants[0].compareAtPrice &&
                            product.variants[0].compareAtPrice > product.variants[0].price && (
                              <span className="text-[12.5px] text-[var(--ns-muted)] line-through">
                                {formatPKR(product.variants[0].compareAtPrice)}
                              </span>
                            )}
                        </div>
                        {product.isCombo &&
                          product.variants[0].compareAtPrice &&
                          product.variants[0].compareAtPrice > product.variants[0].price && (
                            <span className="text-[11px] font-semibold text-[var(--ns-green)]">
                              Save Rs. {new Intl.NumberFormat('en-PK').format(product.variants[0].compareAtPrice - product.variants[0].price)} ({Math.round(((product.variants[0].compareAtPrice - product.variants[0].price) / product.variants[0].compareAtPrice) * 100)}%)
                            </span>
                          )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, product)}
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--ns-green)] text-white hover:bg-[var(--ns-green-hover)] flex items-center justify-center transition-transform active:scale-90 shadow-xs"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Zero Results Found */}
          {query.trim() && results.length === 0 && (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[var(--ns-green-50)] flex items-center justify-center text-[var(--ns-green)] mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-[18px] sm:text-[20px] font-black text-[var(--ns-ink)]">
                No products found for &ldquo;{query}&rdquo;
              </h3>
              <p className="text-[14.5px] text-[var(--ns-muted)] max-w-[420px] mt-2 mb-6">
                Try checking for typos or searching for a broader term like &ldquo;glow&rdquo;, &ldquo;powder&rdquo;, &ldquo;turmeric&rdquo;, or &ldquo;tea&rdquo;.
              </p>
              <Link
                href="/products"
                onClick={onClose}
                className="btn-primary !px-6 !py-2.5 text-[14px]"
              >
                Browse all products
              </Link>
            </div>
          )}
        </div>

        {/* Footer if results exist */}
        {query.trim() && results.length > 0 && (
          <div className="p-3.5 sm:p-4 bg-[var(--ns-surface)] border-t border-[var(--ns-line)] text-center">
            <button
              type="button"
              onClick={handleSubmit}
              className="text-[14px] font-bold text-[var(--ns-green)] hover:underline inline-flex items-center gap-1.5"
            >
              See all {results.length} results on full search page <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
