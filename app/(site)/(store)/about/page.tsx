import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { WhyBlocks } from '@/components/store/WhyBlocks';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about NutraStation, a Pakistani organic skincare and superfood brand devoted to 100% natural wellness.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="ns-container py-6">
      <Breadcrumbs items={[{ label: 'About Us' }]} />

      <div className="max-w-[800px] mx-auto py-10 flex flex-col gap-10">
        <div className="text-center">
          <span className="text-[14px] font-semibold text-[var(--ns-green)] tracking-wider uppercase">
            Our Heritage
          </span>
          <h1 className="text-[clamp(34px,3.8vw,52px)] font-black text-[var(--ns-ink)] mt-2">
            Glow that grows from the earth
          </h1>
          <p className="text-[19px] text-[var(--ns-muted)] mt-4 leading-relaxed">
            NutraStation was founded on a simple realization: the purest botanical remedies for vibrant skin and everyday wellness already thrive right here in Pakistani soil.
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-[30px] border-[1.5px] border-[var(--ns-line)] overflow-hidden bg-white shadow-xs">
          <Image
            src="/hero/slide-1.webp"
            alt="NutraStation Organic Ingredients"
            fill
            className="object-cover"
          />
        </div>

        <div className="ns-card p-8 sm:p-12 flex flex-col gap-6 text-[16px] text-[var(--ns-muted-2)] leading-relaxed">
          <h2 className="text-[26px] font-black text-[var(--ns-ink)]">
            Traditional wisdom, modern transparency
          </h2>
          <p>
            From sun-dried Fuller’s earth sourced for our signature Earth Glow to stone-ground Kasturi turmeric and wild mountain moringa, every blend we formulate honours traditional South Asian wellness practices while meeting rigorous purity standards.
          </p>
          <p>
            We never add synthetic fragrance, artificial colourants, parabens or cheap chemical fillers. Every single gram inside your jar or pouch is whole, potent and packed fresh in small batches.
          </p>
          <div className="pt-4 border-t border-[var(--ns-line)] flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-[14px] font-semibold text-[var(--ns-ink)]">
                Handcrafted in Pakistan
              </p>
              <p className="text-[13px] text-[var(--ns-muted)]">
                Sun-dried & stone-ground fresh
              </p>
            </div>
            <Link href="/products" className="btn-primary !min-h-[46px] !px-6 text-[15px]">
              Explore our range
            </Link>
          </div>
        </div>
      </div>

      <WhyBlocks />
    </div>
  );
}
