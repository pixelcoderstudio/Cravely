import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, List as ListIcon, Search, SlidersHorizontal, UtensilsCrossed, X } from 'lucide-react';
import type { CategoryId, DietaryTag } from '../types';
import { CATEGORIES, getCategory } from '../data/categories';
import { MAX_PRICE, PRODUCTS } from '../data/products';
import { MenuFilter, DIETARY_TAGS } from '../components/menu/MenuFilter';
import { FoodGrid } from '../components/food/FoodGrid';
import { FoodList } from '../components/food/FoodList';
import { FoodImage } from '../components/ui/FoodImage';
import { LocationPill } from '../components/ui/LocationPill';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { useSEO } from '../hooks/useSEO';
import { useLocalStorage } from '../hooks/useLocalStorage';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'newest', label: 'New arrivals first' },
];

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get('category');
  const category: CategoryId | 'all' = CATEGORIES.some((item) => item.id === categoryParam)
    ? (categoryParam as CategoryId)
    : 'all';
  const sort = (searchParams.get('sort') as SortOption) || 'popular';
  const onlyNew = searchParams.get('new') === '1';
  const qParam = searchParams.get('q') ?? '';
  const dietParam = searchParams.get('diet') as DietaryTag | null;

  const [search, setSearch] = useState(qParam);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [dietary, setDietary] = useState<DietaryTag[]>(dietParam ? [dietParam] : []);
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [view, setView] = useLocalStorage<'grid' | 'list'>('cravely.menuView.v1', 'grid');

  useEffect(() => setSearch(qParam), [qParam]);
  useEffect(() => setDietary(dietParam ? [dietParam] : []), [dietParam]);

  const activeCategory = category === 'all' ? null : getCategory(category);
  useSEO({
    title: activeCategory ? `${activeCategory.name} Menu` : 'Menu',
    description: activeCategory
      ? `${activeCategory.description} Order ${activeCategory.name.toLowerCase()} from CRAVELY.`
      : 'Explore the full CRAVELY menu — burgers, pizza, pasta, bowls, desserts and drinks. Filter by price, dietary needs and spice level.',
  });

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '') next.delete(key);
      else next.set(key, value);
    });
    setSearchParams(next, { replace: true });
  };

  const toggleDietary = (tag: DietaryTag) => {
    setDietary((prev) => (prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]));
    updateParams({ diet: null });
  };

  const resetFilters = () => {
    setSearch('');
    setMaxPrice(MAX_PRICE);
    setDietary([]);
    setVegetarianOnly(false);
    setSpicyOnly(false);
    setSearchParams({}, { replace: true });
  };

  const activeCount =
    (search.trim() ? 1 : 0) +
    (maxPrice < MAX_PRICE ? 1 : 0) +
    dietary.length +
    (vegetarianOnly ? 1 : 0) +
    (spicyOnly ? 1 : 0) +
    (onlyNew ? 1 : 0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (q) {
        const haystack = `${product.name} ${product.description} ${product.ingredients.join(' ')} ${product.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (product.price > maxPrice) return false;
      if (onlyNew && !product.isNew) return false;
      if (vegetarianOnly && !product.dietary.includes('vegetarian') && !product.dietary.includes('vegan')) {
        return false;
      }
      if (spicyOnly && product.spice < 2) return false;
      if (dietary.length > 0 && !dietary.every((tag) => product.dietary.includes(tag))) return false;
      return true;
    });

    return list.sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating || b.popularity - a.popularity;
        case 'newest':
          return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.popularity - a.popularity;
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [category, dietary, maxPrice, onlyNew, search, sort, spicyOnly, vegetarianOnly]);

  const grouped = useMemo(() => {
    if (category !== 'all' || sort !== 'popular') return null;
    return CATEGORIES.map((item) => ({
      category: item,
      products: filtered.filter((product) => product.category === item.id),
    })).filter((group) => group.products.length > 0);
  }, [category, filtered, sort]);

  const filterProps = {
    maxPrice,
    onMaxPrice: setMaxPrice,
    dietary,
    onToggleDietary: toggleDietary,
    vegetarianOnly,
    onVegetarian: setVegetarianOnly,
    spicyOnly,
    onSpicy: setSpicyOnly,
    onlyNew,
    onOnlyNew: (value: boolean) => updateParams({ new: value ? '1' : null }),
    onReset: resetFilters,
    activeCount,
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-beige/55 pt-8 pb-8 sm:pt-12">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                The menu
              </span>
              <h1 className="mt-3 font-display text-4xl leading-none font-black text-charcoal sm:text-6xl">
                {activeCategory ? activeCategory.name : 'Our Menu'}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
                {activeCategory
                  ? activeCategory.description
                  : `${PRODUCTS.length} dishes across ${CATEGORIES.length} categories — cooked fresh to order and customizable to your taste.`}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <LocationPill />
                <span className="text-xs font-medium text-charcoal/55">
                  Delivering hot in 15–30 mins · Free over $35
                </span>
              </div>
            </div>

            <div className="w-full lg:max-w-md">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-charcoal/40" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search dishes or ingredients…"
                  aria-label="Search dishes or ingredients"
                  className="h-12 w-full rounded-full bg-white pr-10 pl-12 text-sm font-medium text-charcoal shadow-card placeholder:text-charcoal/40 focus:ring-2 focus:ring-cravely focus:outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-charcoal/40 hover:bg-beige hover:text-charcoal"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category rail */}
      <div className="sticky top-16 z-30 border-b border-charcoal/8 bg-cream/95 backdrop-blur lg:top-20">
        <div className="container-x">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-3">
            <button
              type="button"
              onClick={() => updateParams({ category: null })}
              aria-pressed={category === 'all'}
              className={`inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-bold transition ${
                category === 'all'
                  ? 'bg-charcoal text-white'
                  : 'bg-white text-charcoal shadow-sm hover:bg-cravely hover:text-white'
              }`}
            >
              All dishes
            </button>
            {CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateParams({ category: item.id })}
                  aria-pressed={active}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full pr-4 pl-1.5 text-sm font-bold transition ${
                    active
                      ? 'bg-cravely text-white shadow-[0_10px_22px_-12px_rgba(243,107,63,0.9)]'
                      : 'bg-white text-charcoal shadow-sm hover:bg-beige'
                  }`}
                >
                  <span className="h-7 w-7 overflow-hidden rounded-full">
                    <FoodImage src={item.image} alt="" width={100} className="h-full w-full object-cover" />
                  </span>
                  {item.short}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container-x pt-6 sm:pt-8">
        <div className="flex gap-8">
          {/* Desktop filters */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-40 rounded-3xl bg-white p-5 shadow-card">
              <MenuFilter {...filterProps} />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-charcoal/65">
                Showing <strong className="font-display text-charcoal">{filtered.length}</strong>{' '}
                {filtered.length === 1 ? 'dish' : 'dishes'}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilterOpen(true)}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-charcoal shadow-sm ring-1 ring-charcoal/10 lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeCount > 0 && (
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-cravely px-1 text-[11px] text-white">
                      {activeCount}
                    </span>
                  )}
                </button>

                <div
                  className="flex items-center gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-charcoal/10"
                  role="group"
                  aria-label="Menu layout"
                >
                  {(
                    [
                      { id: 'grid', icon: LayoutGrid, label: 'Grid view' },
                      { id: 'list', icon: ListIcon, label: 'List view' },
                    ] as const
                  ).map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setView(option.id)}
                        aria-pressed={view === option.id}
                        aria-label={option.label}
                        className={`grid h-8 w-8 place-items-center rounded-full transition ${
                          view === option.id ? 'bg-charcoal text-white' : 'text-charcoal/50 hover:text-charcoal'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </button>
                    );
                  })}
                </div>

                <label htmlFor="menu-sort" className="sr-only">
                  Sort dishes
                </label>
                <select
                  id="menu-sort"
                  value={sort}
                  onChange={(event) => updateParams({ sort: event.target.value })}
                  className="h-10 rounded-full bg-white px-4 text-sm font-semibold text-charcoal shadow-sm ring-1 ring-charcoal/10 focus:ring-2 focus:ring-cravely focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active filter chips */}
            {activeCount > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {search.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1.5 text-xs font-bold text-white"
                  >
                    “{search.trim()}” <X className="h-3 w-3" />
                  </button>
                )}
                {maxPrice < MAX_PRICE && (
                  <button
                    type="button"
                    onClick={() => setMaxPrice(MAX_PRICE)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Under ${maxPrice} <X className="h-3 w-3" />
                  </button>
                )}
                {vegetarianOnly && (
                  <button
                    type="button"
                    onClick={() => setVegetarianOnly(false)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-basil px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Vegetarian <X className="h-3 w-3" />
                  </button>
                )}
                {spicyOnly && (
                  <button
                    type="button"
                    onClick={() => setSpicyOnly(false)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cravely px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Spicy <X className="h-3 w-3" />
                  </button>
                )}
                {onlyNew && (
                  <button
                    type="button"
                    onClick={() => updateParams({ new: null })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-basil px-3 py-1.5 text-xs font-bold text-white"
                  >
                    New arrivals <X className="h-3 w-3" />
                  </button>
                )}
                {dietary.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleDietary(tag)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-basil px-3 py-1.5 text-xs font-bold text-white"
                  >
                    {DIETARY_TAGS.find((item) => item.id === tag)?.label} <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-bold text-cravely underline underline-offset-2"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Category banner */}
            {activeCategory && (
              <div className="mb-6 flex items-center gap-4 rounded-3xl bg-white p-4 shadow-card">
                <span className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                  <FoodImage src={activeCategory.image} alt={activeCategory.name} width={240} className="h-full w-full object-cover" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-extrabold text-charcoal">{activeCategory.name}</h2>
                  <p className="text-sm text-charcoal/60">{activeCategory.description}</p>
                </div>
              </div>
            )}

            {filtered.length === 0 ? (
              <EmptyState
                icon={<UtensilsCrossed className="h-9 w-9" />}
                title="No dishes match those filters"
                description="Try widening your price range or clearing a dietary filter to see more of the menu."
                action={{ label: 'Reset filters', onClick: resetFilters }}
                secondary={{ label: 'Browse everything', to: '/menu' }}
              />
            ) : grouped ? (
              <div className="space-y-12">
                {grouped.map((group) => (
                  <section key={group.category.id} id={`section-${group.category.id}`}>
                    <div className="mb-5 flex items-center gap-4">
                      <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full shadow-sm ring-2 ring-white">
                        <FoodImage src={group.category.image} alt="" width={200} className="h-full w-full object-cover" />
                      </span>
                      <div>
                        <h2 className="font-display text-2xl font-extrabold text-charcoal">{group.category.name}</h2>
                        <p className="text-sm text-charcoal/60">{group.category.description}</p>
                      </div>
                      <span className="ml-auto hidden text-xs font-bold text-charcoal/45 sm:block">
                        {group.products.length} dishes
                      </span>
                    </div>
                    {view === 'list' ? (
                      <FoodList products={group.products} />
                    ) : (
                      <FoodGrid products={group.products} compact />
                    )}
                  </section>
                ))}
              </div>
            ) : view === 'list' ? (
              <FoodList products={filtered} />
            ) : (
              <FoodGrid products={filtered} compact />
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filterOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
            <motion.div
              className="absolute inset-0 bg-charcoal/55 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 max-h-[86vh] overflow-y-auto rounded-t-[2rem] bg-cream p-5 pb-8 shadow-float"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            >
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-charcoal/15" />
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-charcoal">Filter dishes</h2>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full bg-beige text-charcoal"
                  aria-label="Close filters"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <MenuFilter {...filterProps} />
              <Button variant="primary" size="lg" className="mt-6 w-full" onClick={() => setFilterOpen(false)}>
                Show {filtered.length} dishes
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
