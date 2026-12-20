import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import type { CartItem } from '../../types';
import { FoodImage } from '../ui/FoodImage';
import { QuantityStepper } from '../ui/QuantityStepper';
import { useStore } from '../../context/StoreContext';
import { money } from '../../utils/format';

interface CartItemRowProps {
  item: CartItem;
  index?: number;
}

export function CartItemRow({ item, index = 0 }: CartItemRowProps) {
  const { updateQuantity, removeFromCart } = useStore();

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.2) }}
      className="flex gap-3 overflow-hidden rounded-2xl bg-white p-3 shadow-card"
    >
      <Link
        to={item.slug ? `/dish/${item.slug}` : '/offers'}
        className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-beige"
      >
        <FoodImage src={item.image} alt={item.name} width={220} className="h-full w-full object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {item.kind === 'offer' && (
              <span className="mb-0.5 inline-block rounded-full bg-butter px-2 py-0.5 text-[9px] font-bold tracking-wider text-charcoal uppercase">
                Offer
              </span>
            )}
            <h4 className="font-display text-sm leading-snug font-bold text-charcoal">{item.name}</h4>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(item.key)}
            className="shrink-0 rounded-full p-1 text-charcoal/35 transition hover:bg-cravely-soft hover:text-cravely"
            aria-label={`Remove ${item.name} from bag`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        {item.selections.length > 0 && (
          <p className="mt-0.5 text-[11px] leading-relaxed text-charcoal/55 line-clamp-2">
            {item.selections.map((selection) => selection.label).join(' · ')}
          </p>
        )}
        {item.includes && (
          <p className="mt-0.5 text-[11px] leading-relaxed text-charcoal/55 line-clamp-2">
            {item.includes.join(' · ')}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper
            size="sm"
            value={item.quantity}
            onChange={(quantity) => updateQuantity(item.key, quantity)}
            label={`Quantity for ${item.name}`}
          />
          <span className="font-display text-sm font-extrabold text-charcoal">
            {money(item.unitPrice * item.quantity)}
          </span>
        </div>
      </div>
    </motion.li>
  );
}
