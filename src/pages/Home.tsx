import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CakeSlice,
  Check,
  Flame,
  Heart,
  HeartHandshake,
  Leaf,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Smile,
  Sparkles,
  Star,
  Ticket,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { HeroSection } from '../components/home/HeroSection';
import { MarqueeBand } from '../components/home/MarqueeBand';
import { CategoryCard } from '../components/home/CategoryCard';
import { Newsletter } from '../components/home/Newsletter';
import { FoodGrid } from '../components/food/FoodGrid';
import { FoodCard } from '../components/food/FoodCard';
import { OfferCard } from '../components/offers/OfferCard';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { FoodImage } from '../components/ui/FoodImage';
import { useSEO } from '../hooks/useSEO';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, QUICK_CATEGORIES, getCategory } from '../data/categories';
import { FAVORITES, PRODUCTS, SIGNATURE_DISHES } from '../data/products';
import { OFFERS } from '../data/offers';
import { REVIEWS, RATING_SUMMARY } from '../data/reviews';
import { BRAND } from '../data/brand';
import { currency, money } from '../utils/format';

const MOODS = [
  { id: 'comfort', label: 'Comfort', icon: Heart, slugs: ['cravely-smash-burger', 'spaghetti-carbonara', 'grilled-cheese-deluxe', 'tonkotsu-ramen'] },
  { id: 'spicy', label: 'Spicy kick', icon: Flame, slugs: ['spicy-jalapeno-burger', 'nashville-hot-chicken', 'spicy-miso-ramen', 'birria-tacos'] },
  { id: 'light', label: 'Light & fresh', icon: Leaf, slugs: ['quinoa-power-bowl', 'grilled-chicken-caesar', 'avocado-buddha-bowl', 'fresh-mint-lemonade'] },
  { id: 'sweet', label: 'Sweet tooth', icon: CakeSlice, slugs: ['chocolate-fudge-cake', 'berry-belgian-waffle', 'gelato-trio', 'strawberry-milkshake'] },
  { id: 'sharing', label: 'Sharing', icon: Users, slugs: ['game-day-platter', 'sharing-snack-platter', 'loaded-nachos', 'margherita-classica'] },
];

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Favorites',
    text: 'Browse more than 70 dishes across 14 categories. Filter by dietary needs, spice level or price to find your match.',
    icon: UtensilsCrossed,
  },
  {
    number: '02',
    title: 'Customize Your Order',
    text: 'Build your burger, pizza or drink exactly how you like it. The price updates live as you choose.',
    icon: SlidersHorizontal,
  },
  {
    number: '03',
    title: 'Enjoy Every Bite',
    text: 'Check out in under a minute and follow your order from kitchen to doorstep with live tracking.',
    icon: Smile,
  },
];

const WHY = [
  { title: 'Fresh ingredients', text: 'Produce from partner farms, delivered within 24 hours of harvest.', icon: Leaf, span: 'lg:col-span-3' },
  { title: 'Quality preparation', text: 'Buns, sauces and broths are made from scratch in our kitchen every single day.', icon: UtensilsCrossed, span: 'lg:col-span-3' },
  { title: 'Easy ordering', text: 'Search, filter, customize and check out in a few taps on any device.', icon: Smartphone, span: 'lg:col-span-2' },
  { title: 'Delicious variety', text: 'From smash burgers to ramen to vegan bowls — something for every table.', icon: Sparkles, span: 'lg:col-span-2' },
  { title: 'Customer satisfaction', text: 'Clear allergens, honest portions and support that actually responds.', icon: HeartHandshake, span: 'lg:col-span-2' },
];

export default function Home() {
  useSEO({
    title: 'Good Food. Great Mood.',
    description:
      'CRAVELY — Cravings Made Delicious. Explore burgers, pizza, pasta, bowls and desserts, customize your meal and order in a few taps. Frontend demo.',
  });

  const { addToCart, addOfferToCart, applyCoupon } = useStore();
  const [mood, setMood] = useState(MOODS[0].id);

  const quickCategories = QUICK_CATEGORIES.map((id) => getCategory(id));
  const featuredOffer = OFFERS[0];
  const secondaryOffers = OFFERS.filter((offer) =>
    ['family-feast', 'pizza-night', 'dessert-treat'].includes(offer.slug)
  );

  const moodDishes = useMemo(() => {
    const current = MOODS.find((item) => item.id === mood) ?? MOODS[0];
    return current.slugs
      .map((slug) => PRODUCTS.find((product) => product.slug === slug))
      .filter((product): product is NonNullable<typeof product> => Boolean(product));
  }, [mood]);

  return (
    <>
      <HeroSection />
      <MarqueeBand />

      {/* Quick categories */}
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Quick categories"
            title="What are you craving?"
            description="Eight ways to start your order. Every category is cooked fresh to order."
            action={{ label: 'Browse all 14 categories', to: '/menu' }}
          />
          <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-4 lg:grid-cols-8">
            {quickCategories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer favorites */}
      <section className="bg-beige/45 py-14 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Customer favorites"
              title="The dishes people come back for"
              description="Our highest-rated signatures — loved by regulars and first-timers alike."
            />
            <Button to="/menu?sort=popular" variant="outline" size="md" className="self-start sm:self-auto">
              See all dishes <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <FoodGrid products={FAVORITES} className="mt-8" />
        </div>
      </section>

      {/* First-order promo */}
      <section className="pt-14 sm:pt-20">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-butter px-6 py-10 sm:px-12 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-white/40 blur-2xl"
              />
              <div className="relative grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-charcoal px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-white uppercase">
                    <Ticket className="h-3.5 w-3.5 text-butter" /> First order
                  </span>
                  <h2 className="mt-4 font-display text-3xl leading-[1.02] font-black text-balance text-charcoal sm:text-5xl">
                    Get 20% off your first order
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
                    Use code <strong className="font-display font-black">FIRST20</strong> — no minimum spend. Apply it
                    now and it will be waiting in your bag.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
                  <Button variant="dark" size="lg" onClick={() => applyCoupon('FIRST20')}>
                    Apply FIRST20
                  </Button>
                  <Link to="/menu" className="text-sm font-bold text-charcoal underline underline-offset-4">
                    Browse the menu
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mood picker */}
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <div className="rounded-[2.5rem] bg-charcoal p-5 text-white sm:p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-butter uppercase">
                  <Sparkles className="h-3.5 w-3.5" /> Mood matcher
                </span>
                <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold sm:text-4xl">
                  What is your mood today?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Pick a mood and we will suggest four dishes that fit the moment.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {MOODS.map((item) => {
                    const Icon = item.icon;
                    const active = item.id === mood;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMood(item.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                          active
                            ? 'bg-cravely text-white shadow-[0_12px_24px_-12px_rgba(243,107,63,0.9)]'
                            : 'bg-white/8 text-white/80 hover:bg-white/15'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mood}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
                  >
                    {moodDishes.map((product) => (
                      <FoodCard key={product.id} product={product} />
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special offers */}
      <section className="bg-beige/45 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Special offers"
            title="Deals worth craving"
            description="Combos, feasts and treats — add them straight to your bag."
            action={{ label: 'Explore all offers', to: '/offers' }}
          />

          <Reveal className="mt-8">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-cravely text-white">
              <div className="grid items-center lg:grid-cols-12">
                <div className="p-6 sm:p-10 lg:col-span-6 lg:p-14">
                  <span className="inline-flex rounded-full bg-butter px-3.5 py-1 text-xs font-bold tracking-wide text-charcoal uppercase">
                    {featuredOffer.badge} · {featuredOffer.validity}
                  </span>
                  <h3 className="mt-4 font-display text-3xl leading-tight font-black sm:text-5xl">
                    {featuredOffer.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                    {featuredOffer.description}
                  </p>
                  <ul className="mt-5 space-y-1.5">
                    {featuredOffer.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm font-medium text-white/90">
                        <Check className="h-4 w-4 text-butter" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <div>
                      <span className="text-sm text-white/60 line-through">
                        {money(featuredOffer.originalPrice)}
                      </span>
                      <span className="block font-display text-3xl font-black">
                        {money(featuredOffer.price)}
                      </span>
                    </div>
                    <Button variant="white" size="lg" onClick={() => addOfferToCart(featuredOffer)}>
                      <ShoppingBag className="h-4 w-4" /> Add to bag
                    </Button>
                  </div>
                </div>

                <div className="relative h-64 sm:h-80 lg:col-span-6 lg:h-full lg:min-h-[440px]">
                  <FoodImage
                    src={featuredOffer.image}
                    alt={featuredOffer.title}
                    width={1000}
                    className="h-full w-full object-cover lg-mask-fade-left"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryOffers.map((offer, index) => (
              <Reveal key={offer.id} delay={index * 0.08}>
                <OfferCard offer={offer} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Signature dishes */}
      <section className="py-14 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Signature dishes"
            title="Three dishes that define Cravely"
            description="Each one has a story, a technique and a following. Taste them once and you will understand the kitchen."
            align="center"
          />

          <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-24">
            {SIGNATURE_DISHES.map((entry, index) => {
              const { item } = entry;
              const reversed = index % 2 === 1;
              return (
                <div key={item.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <Reveal className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                    <Link
                      to={`/dish/${item.slug}`}
                      className="group relative block aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-beige"
                    >
                      <FoodImage
                        src={item.image}
                        alt={item.name}
                        width={1100}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-5 left-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-charcoal shadow-sm">
                        {entry.highlight}
                      </span>
                    </Link>
                  </Reveal>

                  <Reveal delay={0.1} className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <span className="font-display text-sm font-black tracking-[0.2em] text-cravely">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-display text-3xl leading-tight font-extrabold text-charcoal sm:text-4xl">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-charcoal/70">{entry.story}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.ingredients.slice(0, 5).map((ingredient) => (
                        <span
                          key={ingredient}
                          className="rounded-full bg-beige px-3 py-1 text-xs font-semibold text-charcoal/75"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <span className="font-display text-2xl font-extrabold text-charcoal">
                        {currency(item.price)}
                      </span>
                      <Button variant="primary" size="md" onClick={() => addToCart(item, 1)}>
                        Order now
                      </Button>
                      <Link
                        to={`/dish/${item.slug}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-bold text-charcoal/70 transition hover:text-cravely"
                      >
                        Full story
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-beige/45 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="How it works"
            title="From craving to table in three steps"
            align="center"
          />
          <div className="relative mt-10 grid gap-5 lg:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-charcoal/15 lg:block"
            />
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.1}>
                  <div className="relative h-full rounded-[2rem] bg-white p-7 text-center shadow-card">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-cravely text-white shadow-[0_14px_28px_-14px_rgba(243,107,63,0.9)]">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="mt-4 block font-display text-xs font-black tracking-[0.25em] text-cravely">
                      STEP {step.number}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-charcoal">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Cravely */}
      <section className="bg-charcoal py-16 text-white sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Cravely"
            title="Good food is only half the story"
            description="We obsess over the details you taste — and the ones you never see."
            light
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {WHY.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.07} className={item.span}>
                  <div className="group h-full rounded-3xl bg-white/6 p-6 ring-1 ring-white/8 transition hover:bg-white/10">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cravely text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-extrabold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl bg-white/6 p-6 ring-1 ring-white/8 lg:grid-cols-4 lg:p-8">
            {BRAND.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl font-black text-butter sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs text-white/60 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Customer reviews"
              title="What guests are saying"
              description="Sample testimonials created for this template — replace them with your own."
            />
            <span className="inline-flex self-start rounded-full bg-beige px-3.5 py-1.5 text-xs font-bold text-charcoal/70 sm:self-auto">
              Demonstration content
            </span>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.slice(0, 3).map((review, index) => (
              <Reveal key={review.id} delay={index * 0.08}>
                <ReviewCard review={review} />
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-cravely p-6 text-white">
                <div>
                  <p className="font-display text-5xl font-black">{RATING_SUMMARY.average}</p>
                  <div className="mt-2 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-butter text-butter" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-white/85">
                    Based on {RATING_SUMMARY.count.toLocaleString()} sample ratings.
                  </p>
                </div>
                <div className="mt-6">
                  <p className="text-xs text-white/70">{RATING_SUMMARY.note}</p>
                  <Button to="/menu" variant="white" size="sm" className="mt-3">
                    Taste it yourself
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <p className="mt-6 text-center text-xs text-charcoal/45">
            Categories on the menu: {CATEGORIES.map((category) => category.short).join(' · ')}
          </p>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
