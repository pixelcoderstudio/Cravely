import { motion } from 'framer-motion';
import { Check, ShoppingBag, Users } from 'lucide-react';
import type { Offer } from '../../types';
import { FoodImage } from '../ui/FoodImage';
import { useStore } from '../../context/StoreContext';
import { money } from '../../utils/format';

export function OfferCard({ offer }: { offer: Offer }) {
  const { addOfferToCart } = useStore();
  const saving = Math.round(((offer.originalPrice - offer.price) / offer.originalPrice) * 100);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-charcoal/5"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-beige">
        <FoodImage
          src={offer.image}
          alt={offer.title}
          width={800}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-cravely px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase shadow-sm">
          {offer.badge}
        </span>
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-charcoal shadow-sm">
          <Users className="h-3 w-3 text-cravely" /> {offer.serves}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-bold tracking-[0.14em] text-cravely uppercase">{offer.validity}</p>
        <h3 className="mt-1 font-display text-xl font-extrabold text-charcoal sm:text-2xl">{offer.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{offer.description}</p>

        <ul className="mt-4 space-y-1.5">
          {offer.includes.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-charcoal/70">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-basil" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <span className="text-xs text-charcoal/40 line-through">{money(offer.originalPrice)}</span>
            <span className="block font-display text-2xl font-extrabold text-charcoal">{money(offer.price)}</span>
            <span className="text-[11px] font-semibold text-basil">You save {saving}%</span>
          </div>
          <button
            type="button"
            onClick={() => addOfferToCart(offer)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-4 text-sm font-bold text-white transition hover:bg-cravely active:scale-[0.97]"
          >
            <ShoppingBag className="h-4 w-4" /> Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
