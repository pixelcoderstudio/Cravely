import { useMemo, useState } from 'react';
import { Check, Copy, ShoppingBag, Ticket } from 'lucide-react';
import type { OfferType } from '../types';
import { OFFERS, OFFER_TYPES } from '../data/offers';
import { OfferCard } from '../components/offers/OfferCard';
import { FoodImage } from '../components/ui/FoodImage';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { useSEO } from '../hooks/useSEO';
import { useStore } from '../context/StoreContext';
import { COUPONS } from '../utils/pricing';
import { money } from '../utils/format';

export default function Offers() {
  useSEO({
    title: 'Special Offers',
    description:
      'Daily specials, combo meals, family deals, lunch offers and dessert treats. Add a CRAVELY offer straight to your bag.',
  });

  const { addOfferToCart, toast } = useStore();
  const [activeType, setActiveType] = useState<'all' | OfferType>('all');
  const [copied, setCopied] = useState<string | null>(null);

  const featured = OFFERS[0];

  const visibleTypes = useMemo(
    () => OFFER_TYPES.filter((type) => activeType === 'all' || type.id === activeType),
    [activeType]
  );

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard may be unavailable — the code is still shown on screen.
    }
    setCopied(code);
    toast(`Code ${code} copied — apply it in your bag.`);
    window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="pb-20">
      <section className="bg-beige/55 pt-8 pb-10 sm:pt-12">
        <div className="container-x">
          <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Special offers
          </span>
          <h1 className="mt-3 font-display text-4xl leading-none font-black text-charcoal sm:text-6xl">
            More food. Better mood.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Combos, feasts and daily specials — all priced to share. Every offer can be added to your
            bag with one tap. Prices are demonstration values.
          </p>

          <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveType('all')}
              aria-pressed={activeType === 'all'}
              className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${
                activeType === 'all'
                  ? 'bg-charcoal text-white'
                  : 'bg-white text-charcoal shadow-sm hover:bg-cravely hover:text-white'
              }`}
            >
              All offers
            </button>
            {OFFER_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setActiveType(type.id)}
                aria-pressed={activeType === type.id}
                className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${
                  activeType === type.id
                    ? 'bg-cravely text-white'
                    : 'bg-white text-charcoal shadow-sm hover:bg-beige'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x pt-10">
        {activeType === 'all' && (
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-cravely text-white">
              <div className="grid items-center lg:grid-cols-12">
                <div className="p-6 sm:p-10 lg:col-span-6 lg:p-14">
                  <span className="inline-flex rounded-full bg-butter px-3.5 py-1 text-xs font-bold tracking-wide text-charcoal uppercase">
                    Featured · {featured.badge}
                  </span>
                  <h2 className="mt-4 font-display text-3xl leading-tight font-black sm:text-5xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                    {featured.description}
                  </p>
                  <ul className="mt-5 space-y-1.5">
                    {featured.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm font-medium text-white/90">
                        <Check className="h-4 w-4 text-butter" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <div>
                      <span className="text-sm text-white/60 line-through">{money(featured.originalPrice)}</span>
                      <span className="block font-display text-3xl font-black">{money(featured.price)}</span>
                    </div>
                    <Button variant="white" size="lg" onClick={() => addOfferToCart(featured)}>
                      <ShoppingBag className="h-4 w-4" /> Add to bag
                    </Button>
                  </div>
                </div>
                <div className="relative h-64 sm:h-80 lg:col-span-6 lg:h-full lg:min-h-[420px]">
                  <FoodImage
                    src={featured.image}
                    alt={featured.title}
                    width={1000}
                    className="h-full w-full object-cover lg-mask-fade-left"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <div className="mt-12 space-y-14">
          {visibleTypes.map((type) => {
            const offers = OFFERS.filter((offer) => offer.type === type.id);
            if (offers.length === 0) return null;
            return (
              <section key={type.id} id={type.id}>
                <div className="mb-6">
                  <h2 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">{type.label}</h2>
                  <p className="mt-1 text-sm text-charcoal/60">{type.description}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {offers.map((offer, index) => (
                    <Reveal key={offer.id} delay={index * 0.06}>
                      <OfferCard offer={offer} />
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Coupons */}
        <section className="mt-16 rounded-[2.5rem] bg-charcoal p-6 text-white sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-butter uppercase">
                <Ticket className="h-3.5 w-3.5" /> Coupon codes
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">Stack the savings</h2>
              <p className="mt-2 max-w-xl text-sm text-white/65">
                Copy a code and apply it in your bag or at checkout. Demonstration codes — edit them in
                src/utils/pricing.ts.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {COUPONS.map((coupon) => (
              <button
                key={coupon.code}
                type="button"
                onClick={() => copyCode(coupon.code)}
                className="group flex flex-col items-start rounded-2xl bg-white/8 p-4 text-left ring-1 ring-white/10 transition hover:bg-white/14"
              >
                <span className="font-display text-lg font-black tracking-wide text-butter">{coupon.code}</span>
                <span className="mt-1 text-xs text-white/70">{coupon.description}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-white/60 group-hover:text-white">
                  {copied === coupon.code ? <Check className="h-3.5 w-3.5 text-basil" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied === coupon.code ? 'Copied' : 'Copy code'}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
