import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Category } from '../../types';
import { FoodImage } from '../ui/FoodImage';
import { PRODUCTS } from '../../data/products';

export function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  const count = PRODUCTS.filter((product) => product.category === category.id).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link
        to={`/menu?category=${category.id}`}
        className="group flex flex-col items-center rounded-[1.75rem] bg-white p-2.5 pb-3.5 text-center shadow-card ring-1 ring-charcoal/5 transition-shadow hover:shadow-soft sm:p-3 sm:pb-4"
      >
        <span className="h-16 w-16 overflow-hidden rounded-full shadow-md ring-4 ring-cream transition-transform duration-500 group-hover:scale-105 sm:h-24 sm:w-24">
          <FoodImage
            src={category.image}
            alt={category.name}
            width={320}
            className="h-full w-full object-cover"
          />
        </span>
        <h3 className="mt-2 flex min-h-[2.5em] items-center justify-center font-display text-xs leading-tight font-bold text-charcoal transition group-hover:text-cravely sm:min-h-0 sm:text-base">
          {category.short}
        </h3>
        <p className="mt-0.5 text-[10px] text-charcoal/50 sm:text-xs">{count} dishes</p>
      </Link>
    </motion.div>
  );
}
