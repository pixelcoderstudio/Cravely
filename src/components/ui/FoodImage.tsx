import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { img } from '../../utils/img';

interface FoodImageProps {
  src: string;
  alt: string;
  width?: number;
  className?: string;
  priority?: boolean;
}

/** Food photo with a graceful fallback if the image fails to load. */
export function FoodImage({ src, alt, width = 800, className = '', priority = false }: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`grid place-items-center bg-beige text-charcoal/35 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="h-8 w-8" />
      </div>
    );
  }

  return (
    <img
      src={img(src, width)}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
