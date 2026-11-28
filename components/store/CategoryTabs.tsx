'use client';

interface CategoryTabsProps {
  categories: { slug: string; name: string }[];
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.slug;

        return (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className={`h-[44px] px-6 rounded-full text-[15px] font-semibold whitespace-nowrap transition-all border-[1.5px] cursor-pointer ${
              isActive
                ? 'bg-[var(--ns-green)] text-white border-[var(--ns-green)] shadow-xs'
                : 'bg-white text-[var(--ns-ink)] border-[var(--ns-green-100)] hover:border-[var(--ns-green)]/60 hover:bg-[var(--ns-green-50)]'
            }`}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}
