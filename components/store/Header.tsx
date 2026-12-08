'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, MessageCircle } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { MobileNav } from './MobileNav';
import { SearchModal } from './SearchModal';

const NAV_LINKS = [
  { label: 'Shop all', href: '/products' },
  { label: 'NutraGlow', href: '/collections/nutraglow' },
  { label: 'NutraHealth', href: '/collections/nutrahealth' },
  { label: 'NutraCare', href: '/collections/nutracare' },
  { label: 'Combos', href: '/collections/combos' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const pathname = usePathname();
  const { openCart, items } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const totalItemsCount = items.reduce((acc, item) => acc + item.qty, 0);
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  // Support Cmd+K / Ctrl+K keyboard shortcut to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-[64px] sm:h-[80px] bg-white/96 backdrop-blur-md border-b border-[var(--ns-green-100)] transition-all">
        <div className="ns-container h-full flex items-center justify-between gap-4">
          {/* Left: Mobile burger (< 1100px) & Logo */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors"
              aria-label="Open mobile navigation menu"
            >
              <Menu className="w-6 h-6 stroke-[2.2]" />
            </button>

            <Link href="/" className="relative flex items-center shrink-0">
              <Image
                src="/brand/logo-dark.svg"
                alt="NutraStation"
                width={172}
                height={36}
                priority
                className="w-[136px] sm:w-[172px] h-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation (>= 1100px) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium whitespace-nowrap transition-colors hover:text-[var(--ns-green)] relative py-1 ${
                    isActive
                      ? 'text-[var(--ns-ink)] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[var(--ns-ink)]'
                      : 'text-[var(--ns-ink)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp Pill button (hidden < 640px) */}
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                'Hi NutraStation! I would like to inquire about your products.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border-[1.5px] border-[var(--ns-green)] text-[14px] font-medium text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)]" />
              <span>WhatsApp us</span>
            </a>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group w-[44px] h-[44px] rounded-full flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              aria-label="Search products"
            >
              <Search className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              className="group relative w-[44px] h-[44px] rounded-full flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              aria-label={`Cart with ${totalItemsCount} items`}
            >
              <ShoppingBag className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              {totalItemsCount > 0 && (
                <span
                  key={totalItemsCount}
                  className="ns-badge-pop absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 bg-[var(--ns-green)] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-xs"
                >
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Global Interactive Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {/* Mobile Navigation Drawer Sheet */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={() => {
          setMobileMenuOpen(false);
          setSearchOpen(true);
        }}
        links={NAV_LINKS}
        waNumber={waNumber}
      />
    </>
  );
}
