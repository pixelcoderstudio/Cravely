import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import type { Article } from '../../types';
import { FoodImage } from '../ui/FoodImage';
import { formatDate } from '../../utils/format';

export function ArticleCard({ article }: { article: Article }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-charcoal/5"
    >
      <Link to={`/journal/${article.slug}`} className="relative aspect-[16/10] overflow-hidden bg-beige">
        <FoodImage
          src={article.image}
          alt={article.title}
          width={700}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-charcoal shadow-sm">
          {article.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-xs text-charcoal/50">
          <span>{formatDate(article.date)}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {article.readTime}
          </span>
        </p>
        <h3 className="mt-2 font-display text-lg leading-snug font-extrabold text-charcoal">
          <Link to={`/journal/${article.slug}`} className="transition group-hover:text-cravely">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/65 line-clamp-3">{article.excerpt}</p>
        <p className="mt-auto pt-4 text-xs font-bold text-charcoal/55">By {article.author}</p>
      </div>
    </motion.article>
  );
}
