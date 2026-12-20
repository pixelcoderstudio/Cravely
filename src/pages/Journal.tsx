import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import type { ArticleCategory } from '../types';
import { ARTICLES, ARTICLE_CATEGORIES, FEATURED_ARTICLE } from '../data/articles';
import { ArticleCard } from '../components/journal/ArticleCard';
import { FoodImage } from '../components/ui/FoodImage';
import { EmptyState } from '../components/ui/EmptyState';
import { Newsletter } from '../components/home/Newsletter';
import { useSEO } from '../hooks/useSEO';
import { formatDate } from '../utils/format';

export default function Journal() {
  useSEO({
    title: 'Food Journal',
    description:
      'Recipes, cooking tips, healthy eating ideas and stories from the CRAVELY kitchen. Sample editorial content for the template.',
  });

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ArticleCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      if (category !== 'All' && article.category !== category) return false;
      if (q) {
        const haystack = `${article.title} ${article.excerpt} ${article.category} ${article.author}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  const showFeatured = category === 'All' && !query.trim();

  return (
    <div className="pb-10">
      <section className="bg-beige/55 pt-8 pb-10 sm:pt-12">
        <div className="container-x">
          <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Food journal
          </span>
          <h1 className="mt-3 font-display text-4xl leading-none font-black text-charcoal sm:text-6xl">
            Stories from the kitchen
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Recipes, techniques and the occasional love letter to a good sauce. Sample editorial content
            written for this template.
          </p>

          <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {(['All', ...ARTICLE_CATEGORIES] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${
                    category === item
                      ? 'bg-cravely text-white'
                      : 'bg-white text-charcoal shadow-sm hover:bg-beige'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles…"
                aria-label="Search articles"
                className="h-11 w-full rounded-full bg-white pr-10 pl-11 text-sm font-medium text-charcoal shadow-card placeholder:text-charcoal/40 focus:ring-2 focus:ring-cravely focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-charcoal/40 hover:bg-beige hover:text-charcoal"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container-x pt-10">
        {showFeatured && (
          <Link
            to={`/journal/${FEATURED_ARTICLE.slug}`}
            className="group grid overflow-hidden rounded-[2.5rem] bg-white shadow-card lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-beige lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
              <FoodImage
                src={FEATURED_ARTICLE.image}
                alt={FEATURED_ARTICLE.title}
                width={1100}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <span className="absolute top-4 left-4 rounded-full bg-cravely px-3.5 py-1 text-xs font-bold text-white uppercase">
                Featured
              </span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.14em] text-cravely uppercase">
                {FEATURED_ARTICLE.category}
              </span>
              <h2 className="mt-2 font-display text-2xl leading-tight font-extrabold text-charcoal transition group-hover:text-cravely sm:text-4xl">
                {FEATURED_ARTICLE.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{FEATURED_ARTICLE.excerpt}</p>
              <p className="mt-5 flex items-center gap-2 text-xs text-charcoal/50">
                <span>{FEATURED_ARTICLE.author}</span>
                <span>·</span>
                <span>{formatDate(FEATURED_ARTICLE.date)}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {FEATURED_ARTICLE.readTime}
                </span>
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-cravely">
                Read the article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        )}

        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-2xl font-extrabold text-charcoal">
              {category === 'All' ? 'Latest articles' : category}
            </h2>
            <p className="text-sm text-charcoal/55">
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="h-9 w-9" />}
              title="No articles found"
              description="Try another search term or pick a different category."
              action={{
                label: 'Reset filters',
                onClick: () => {
                  setQuery('');
                  setCategory('All');
                },
              }}
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-10">
        <Newsletter />
      </div>
    </div>
  );
}
