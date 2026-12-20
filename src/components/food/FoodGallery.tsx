import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '../../types';
import { FoodImage } from '../ui/FoodImage';
import { ProductBadge } from '../ui/ProductBadge';
import { WishlistButton } from './WishlistButton';

/** Product image gallery with animated main image and thumbnails. */
export function FoodGallery({ product }: { product: Product }) {
  const images = product.gallery.length > 0 ? product.gallery : [product.image];
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-3 sm:grid-cols-12">
      <div className="no-scrollbar order-2 flex gap-2 overflow-x-auto sm:order-1 sm:col-span-2 sm:flex-col">
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1} of ${images.length}`}
            className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-beige transition sm:h-20 sm:w-full ${
              index === active ? 'ring-2 ring-cravely' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <FoodImage src={src} alt="" width={240} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div className="order-1 sm:order-2 sm:col-span-10">
        <div className="group relative aspect-square overflow-hidden rounded-[2rem] bg-beige sm:aspect-[4/3]">
          <AnimatePresence mode="wait">
            <motion.div
              key={images[active]}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <FoodImage
                src={images[active]}
                alt={`${product.name} — photo ${active + 1}`}
                width={1200}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.badge && <ProductBadge badge={product.badge} />}
          </div>
          <WishlistButton product={product} className="absolute top-4 right-4 h-11 w-11" />
        </div>
      </div>
    </div>
  );
}
