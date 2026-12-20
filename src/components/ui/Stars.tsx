import { Star } from 'lucide-react';

interface StarsProps {
  rating: number;
  reviews?: number;
  size?: 'sm' | 'md';
  showValue?: boolean;
  className?: string;
}

export function Stars({ rating, reviews, size = 'sm', showValue = true, className = '' }: StarsProps) {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`} aria-label={`Rated ${rating} out of 5`}>
      <span className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            className={`${iconClass} ${
              index <= Math.round(rating) ? 'fill-butter text-butter' : 'fill-beige text-beige'
            }`}
          />
        ))}
      </span>
      {showValue && <span className="text-xs font-bold text-charcoal">{rating.toFixed(1)}</span>}
      {typeof reviews === 'number' && (
        <span className="text-xs text-charcoal/55">({reviews})</span>
      )}
    </div>
  );
}
