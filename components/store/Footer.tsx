import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { STORE_CONTACT, STORE_SOCIALS } from '@/lib/site';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  return (
    <footer className="w-full bg-[var(--ns-green)] text-white pt-16 pb-12 mt-20">
      <div className="ns-container">
        {/* 4-column layout (§4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-14">
          {/* Col 1: Brand + Socials */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/logo-light.svg"
                alt="NutraStation"
                width={170}
                height={36}
                className="w-[170px] h-auto object-contain"
              />
            </Link>
            <p className="text-[15px] leading-relaxed opacity-90 max-w-[280px]">
              Organic skincare and superfoods, made in Pakistan. Whole herbs, roots and clays.
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-[13.5px]">
              <span className="font-semibold text-white/95">Follow & shop with us:</span>
              <div className="flex flex-wrap gap-2">
                {STORE_SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/35 bg-white/10 hover:bg-white hover:text-[var(--ns-green)] transition-colors text-[12.5px] font-medium"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Shop */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-white tracking-wide">Shop</h3>
            <ul className="flex flex-col gap-2.5 text-[15px] opacity-88">
              <li>
                <Link href="/collections/nutraglow" className="hover:opacity-100 hover:underline">
                  NutraGlow
                </Link>
              </li>
              <li>
                <Link href="/collections/nutrahealth" className="hover:opacity-100 hover:underline">
                  NutraHealth
                </Link>
              </li>
              <li>
                <Link href="/collections/combos" className="hover:opacity-100 hover:underline">
                  Combos
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:opacity-100 hover:underline">
                  Shop all
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:opacity-100 hover:underline">
                  Wellness &amp; Skincare Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Help */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-white tracking-wide">Help</h3>
            <ul className="flex flex-col gap-2.5 text-[15px] opacity-88">
              <li>
                <Link href="/track-order" className="hover:opacity-100 hover:underline">
                  Track your order
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:opacity-100 hover:underline">
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:opacity-100 hover:underline">
                  Your cart
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-100 hover:underline">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:opacity-100 hover:underline">
                  Shipping policy
                </Link>
              </li>
              <li>
                <Link href="/policies/refund" className="hover:opacity-100 hover:underline">
                  Returns and refunds
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:opacity-100 hover:underline">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:opacity-100 hover:underline">
                  Terms of service
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Talk to us */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-white tracking-wide">Talk to us</h3>
            <p className="text-[15px] leading-relaxed opacity-88">
              Order assistance, product recommendations or routine advice. We are active daily.
            </p>
            <div className="flex flex-col gap-2 text-[14px] opacity-90">
              <a
                href={STORE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 hover:opacity-100 hover:underline w-fit"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{STORE_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={STORE_CONTACT.emailHref}
                className="inline-flex items-center gap-2 hover:opacity-100 hover:underline w-fit"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{STORE_CONTACT.email}</span>
              </a>
              <div className="flex items-start gap-2 leading-snug">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{STORE_CONTACT.address}</span>
              </div>
            </div>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                'Hi NutraStation! I would like some advice on which product to choose.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[var(--ns-green)] text-[15px] font-medium hover:bg-neutral-100 transition-colors shadow-sm self-start"
            >
              <MessageCircle className="w-5 h-5 text-[var(--ns-whatsapp)]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom row: divider, copyright & payment badges */}
        <div className="pt-8 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px]">
          <p className="opacity-80 text-center sm:text-left">
            © {currentYear} NutraStation. All rights reserved.
          </p>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="px-3.5 py-1.5 rounded-full border-[1.5px] border-white/45 text-[12.5px] font-medium">
              Cash on Delivery
            </span>
            <span className="px-3.5 py-1.5 rounded-full border-[1.5px] border-white/45 text-[12.5px] font-medium opacity-60">
              Cards · coming soon
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
