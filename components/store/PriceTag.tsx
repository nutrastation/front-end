import { formatPKR } from '@/lib/format';

interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PriceTag({
  price,
  compareAtPrice,
  size = 'md',
  className = '',
}: PriceTagProps) {
  const sizeClasses = {
    sm: 'text-[15px]',
    md: 'text-[18px]',
    lg: 'text-[26px]',
  };

  return (
    <div className={`flex items-baseline gap-2 ${className}`}>
      <span className={`font-semibold text-[var(--ns-ink)] ${sizeClasses[size]}`}>
        {formatPKR(price)}
      </span>

      {compareAtPrice && compareAtPrice > price && (
        <span className="text-[14px] text-[var(--ns-muted)] line-through">
          {formatPKR(compareAtPrice)}
        </span>
      )}
    </div>
  );
}
