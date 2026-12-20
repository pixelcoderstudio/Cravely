import { motion } from 'framer-motion';
import { ArrowRight, Bike, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBurger from '../../assets/hero-burger.webp';
import { Button } from '../ui/Button';
import { FoodImage } from '../ui/FoodImage';
import { LocationPill } from '../ui/LocationPill';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { RATING_SUMMARY } from '../../data/reviews';
import { currency } from '../../utils/format';

const floatTransition = (duration: number, delay = 0) => ({
  y: [0, -10, 0],
  transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' as const },
});

export function HeroSection() {
  const { addToCart } = useStore();
  const smash = PRODUCTS.find((product) => product.slug === 'cravely-smash-burger') ?? PRODUCTS[0];

  return (
    <section className="relative overflow-hidden pt-4 pb-12 sm:pt-8 lg:pt-6 lg:pb-20">
      {/* Ambient shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full bg-butter/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[-6%] h-[300px] w-[300px] rounded-full bg-cravely/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-8 lg:grid-cols-12 lg:gap-4">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-charcoal shadow-card">
              <span className="h-2 w-2 rounded-full bg-basil" />
              Freshly made · Delivered in 25 min
            </span>
            <LocationPill />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[2.9rem] leading-[0.96] font-black tracking-tight text-charcoal sm:text-6xl lg:text-[4.4rem] xl:text-[5.25rem]"
          >
            Cravings
            <br />
            Made{' '}
            <span className="relative inline-block text-cravely">
              Delicious.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                className="absolute -bottom-2 left-0 w-full text-butter"
                fill="none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M4 12C40 2 78 16 112 8s72-8 104 2"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.6, ease: 'easeInOut' }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-charcoal/70 sm:text-lg"
          >
            Fresh flavors, unforgettable bites. Discover your favorites and get ready for something
            delicious.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Button to="/menu" variant="primary" size="lg">
              Explore Menu <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/menu?sort=popular" variant="dark" size="lg">
              Order Now
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {[
                  { initials: 'MR', color: '#F36B3F' },
                  { initials: 'DK', color: '#527A52' },
                  { initials: 'PS', color: '#252321' },
                ].map((avatar) => (
                  <span
                    key={avatar.initials}
                    className="grid h-9 w-9 place-items-center rounded-full font-display text-[11px] font-bold text-white ring-2 ring-cream"
                    style={{ backgroundColor: avatar.color }}
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1 font-display text-sm font-extrabold text-charcoal">
                  {RATING_SUMMARY.average}
                  <Star className="h-3.5 w-3.5 fill-butter text-butter" />
                </p>
                <p className="text-[11px] text-charcoal/55">Sample rating</p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-charcoal/10 sm:block" />

            <div>
              <p className="font-display text-sm font-extrabold text-charcoal">70+ dishes</p>
              <p className="text-[11px] text-charcoal/55">Made to order</p>
            </div>

            <span className="hidden h-8 w-px bg-charcoal/10 sm:block" />

            <div>
              <p className="font-display text-sm font-extrabold text-charcoal">25 min</p>
              <p className="text-[11px] text-charcoal/55">Average delivery (demo)</p>
            </div>
          </motion.div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-[520px] lg:max-w-[600px]"
          >
            {/* Brand circle */}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[14%] left-1/2 h-[74%] w-[74%] -translate-x-1/2 rounded-full bg-cravely shadow-[0_40px_80px_-30px_rgba(243,107,63,0.75)]"
            />
            <div
              aria-hidden="true"
              className="absolute top-[14%] left-1/2 h-[74%] w-[74%] -translate-x-1/2 scale-110 rounded-full border border-dashed border-charcoal/15"
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 overflow-hidden drop-shadow-[0_30px_28px_rgba(37,35,33,0.28)]"
            >
              <img
                src={heroBurger}
                alt="Cravely double smash cheeseburger surrounded by fresh basil, tomatoes, cheddar and crispy fries"
                className="w-full scale-[1.035]"
                fetchPriority="high"
              />
            </motion.div>

            {/* Delivery badge */}
            <motion.div
              animate={floatTransition(5)}
              className="absolute top-2 left-0 z-20 flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 shadow-soft sm:left-2"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-butter text-charcoal">
                <Bike className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-sm font-extrabold text-charcoal">25 min</span>
                <span className="block text-[11px] text-charcoal/55">Avg. delivery</span>
              </span>
            </motion.div>

            {/* Rotating stamp */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="absolute top-0 right-0 z-20 hidden h-24 w-24 sm:block lg:-right-2"
              aria-hidden="true"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <path id="stamp" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <circle cx="50" cy="50" r="48" fill="#FFF8F0" />
                <text className="fill-charcoal text-[9px] font-bold uppercase">
                  <textPath href="#stamp" startOffset="0" textLength="216" lengthAdjust="spacing">
                    Good Food • Great Mood •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-charcoal text-butter">
                  <Star className="h-4 w-4 fill-current" />
                </span>
              </span>
            </motion.div>

            {/* Product card */}
            <motion.div
              animate={floatTransition(6, 1.2)}
              className="absolute right-0 bottom-2 z-20 flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-soft sm:bottom-6 sm:pr-4"
            >
              <Link to={`/dish/${smash.slug}`} className="h-13 w-13 shrink-0 overflow-hidden rounded-xl">
                <FoodImage src={smash.image} alt={smash.name} width={200} className="h-full w-full object-cover" />
              </Link>
              <div className="hidden pr-1 sm:block">
                <p className="font-display text-sm font-extrabold text-charcoal">{smash.name}</p>
                <p className="text-xs font-semibold text-cravely">{currency(smash.price)}</p>
              </div>
              <button
                type="button"
                onClick={() => addToCart(smash, 1)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-charcoal text-white transition hover:bg-cravely"
                aria-label={`Add ${smash.name} to bag`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
