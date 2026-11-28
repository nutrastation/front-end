import Link from 'next/link';
import { CONCERNS } from '@/lib/seed-data';

export function ConcernChips() {
  return (
    <section className="py-16 ns-container">
      <div className="text-center mb-10">
        <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
          Shop by concern
        </h2>
        <p className="text-[18px] text-[var(--ns-muted)] mt-1">
          Targeted organic remedies formulated for your specific skin and body goals.
        </p>
      </div>

      {/* 4-column outlined pill chips (§5.1) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[980px] mx-auto">
        {CONCERNS.map((item) => (
          <Link
            key={item.label}
            href={`/collections/all?concern=${encodeURIComponent(item.query)}`}
            className="h-[52px] rounded-full border-[1.5px] border-[var(--ns-line)] bg-white hover:border-[var(--ns-green)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] flex items-center justify-center text-[15px] font-semibold text-[var(--ns-ink)] transition-all shadow-xs"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
