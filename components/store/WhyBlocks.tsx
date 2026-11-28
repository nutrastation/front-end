import { WHY_BLOCKS } from '@/lib/seed-data';

export function WhyBlocks() {
  return (
    <section className="py-20 ns-container">
      {/* Centred Title & Intro (§5.1) */}
      <div className="max-w-[640px] mx-auto text-center mb-14">
        <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
          Why NutraStation
        </h2>
        <p className="text-[18px] text-[var(--ns-muted)] mt-2">
          Whole natural care from the soil up, crafted without shortcuts or artificial compromises.
        </p>
      </div>

      {/* 4 Outlined White Blocks (§5.1, §8) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {WHY_BLOCKS.map((block) => (
          <div
            key={block.number}
            className="ns-card p-8 flex flex-col items-start gap-4 shadow-xs hover:border-[var(--ns-green)]/40 transition-colors"
          >
            {/* Number in outlined circle */}
            <div className="w-[50px] h-[50px] rounded-full border-[1.5px] border-[var(--ns-green)] text-[var(--ns-green)] flex items-center justify-center text-[18px] font-black">
              {block.number}
            </div>

            <h3 className="text-[20px] font-black text-[var(--ns-ink)]">
              {block.title}
            </h3>

            <p className="text-[15px] text-[var(--ns-muted-2)] leading-relaxed">
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
