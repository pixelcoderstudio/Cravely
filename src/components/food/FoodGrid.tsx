import { motion } from 'framer-motion';
import type { Product } from '../../types';
import { FoodCard } from './FoodCard';

interface FoodGridProps {
  products: Product[];
  className?: string;
  /** Use a narrower grid when the grid sits beside a filter sidebar. */
  compact?: boolean;
}

export function FoodGrid({ products, className = '', compact = false }: FoodGridProps) {
  const columns = compact
    ? 'grid-cols-2 md:grid-cols-3 2xl:grid-cols-4'
    : 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4';

  return (
    <div className={`grid gap-3 sm:gap-5 ${columns} ${className}`}>
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="h-full"
        >
          <FoodCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}
