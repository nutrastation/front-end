import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const TILES = [
  {
    title: 'NutraGlow',
    subtitle: '5 face masks · from Rs 299',
    href: '/collections/nutraglow',
    image: '/products/5-shades-of-glow-lifestyle.webp',
    alt: 'NutraGlow natural face masks and bridal ubtan in Pakistan',
  },
  {
    title: 'NutraHealth',
    subtitle: 'Powders, capsules, tea · from Rs 250',
    href: '/collections/nutrahealth',
    image: '/products/5-roots-of-wellness-lifestyle.webp',
    alt: 'NutraHealth organic beetroot, turmeric haldi and moringa in Pakistan',
  },
  {
    title: 'Combos',
    subtitle: '3 combos · save up to 33%',
    href: '/collections/combos',
    image: '/products/5-shades-of-glow.webp',
    alt: 'NutraStation organic skincare and superfood gift boxes in Pakistan',
  },
];

export function CollectionTiles() {
  return (
    <section className="py-16 ns-container">
      <div className="mb-8">
        <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
          Two ranges, one philosophy
        </h2>
        <p className="text-[18px] text-[var(--ns-muted)] mt-1">
          Explore natural skincare in Pakistan alongside pure organic superfoods crafted for everyday routines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TILES.map((tile) => (
          <Link
            key={tile.title}
            href={tile.href}
            className="group relative ns-card-interactive overflow-hidden aspect-[4/5] flex flex-col justify-end p-5 bg-white"
          >
            {/* Background image on white */}
            <Image
              src={tile.image}
              alt={tile.alt}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Bottom outlined white label panel (§5.1) */}
            <div className="relative z-10 w-full p-5 rounded-[22px] bg-white/95 backdrop-blur-xs border-[1.5px] border-[var(--ns-line)] flex items-center justify-between shadow-sm">
              <div>
                <h3 className="text-[22px] sm:text-[24px] font-black text-[var(--ns-ink)] group-hover:text-[var(--ns-green)] transition-colors">
                  {tile.title}
                </h3>
                <p className="text-[13.5px] text-[var(--ns-muted-2)] mt-0.5">
                  {tile.subtitle}
                </p>
              </div>

              {/* Round arrow button */}
              <div className="w-[44px] h-[44px] rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] group-hover:bg-[var(--ns-green)] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
