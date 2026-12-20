import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Sparkles } from 'lucide-react';
import type { CartSelection, CustomGroup, Product } from '../../types';
import { getGroupsForProduct, KIND_LABELS } from '../../data/ingredients';
import { IngredientSelector } from './IngredientSelector';
import { PortionSelector } from './PortionSelector';
import { FoodImage } from '../ui/FoodImage';
import { QuantityStepper } from '../ui/QuantityStepper';
import { useStore } from '../../context/StoreContext';
import { money } from '../../utils/format';

interface FoodCustomizerProps {
  product: Product;
  onAdded?: () => void;
  variant?: 'modal' | 'inline';
}

const buildDefaults = (groups: CustomGroup[]): Record<string, string[]> => {
  const defaults: Record<string, string[]> = {};
  groups.forEach((group) => {
    defaults[group.id] = group.type === 'radio' && group.options[0] ? [group.options[0].id] : [];
  });
  return defaults;
};

/**
 * CRAVELY Customization Studio.
 * Renders predefined option groups, calculates the price live and adds a
 * customized line item (with its selections) to the cart.
 */
export function FoodCustomizer({ product, onAdded, variant = 'inline' }: FoodCustomizerProps) {
  const { addToCart } = useStore();
  const groups = useMemo(() => getGroupsForProduct(product.customizations), [product.customizations]);
  const [selected, setSelected] = useState<Record<string, string[]>>(() => buildDefaults(groups));
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelected(buildDefaults(groups));
    setQuantity(1);
  }, [groups]);

  const selections = useMemo<CartSelection[]>(
    () =>
      groups.flatMap((group) =>
        (selected[group.id] ?? []).map((optionId) => {
          const option = group.options.find((item) => item.id === optionId)!;
          return {
            groupId: group.id,
            groupName: group.name,
            optionId,
            label: option.label,
            price: option.price,
          };
        })
      ),
    [groups, selected]
  );

  const extras = selections.reduce((sum, selection) => sum + selection.price, 0);
  const unitPrice = product.price + extras;
  const total = unitPrice * quantity;

  const handleToggle = (group: CustomGroup, optionId: string) => {
    setSelected((prev) => {
      if (group.type === 'radio') return { ...prev, [group.id]: [optionId] };
      const current = prev[group.id] ?? [];
      if (current.includes(optionId)) {
        return { ...prev, [group.id]: current.filter((id) => id !== optionId) };
      }
      if (group.max && current.length >= group.max) return prev;
      return { ...prev, [group.id]: [...current, optionId] };
    });
  };

  const handleAdd = () => {
    addToCart(product, quantity, selections);
    onAdded?.();
  };

  if (groups.length === 0) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
      <div className="space-y-4 lg:col-span-7">
        {groups.map((group) =>
          group.id === 'size' || group.id === 'patty' ? (
            <PortionSelector
              key={group.id}
              group={group}
              selected={selected[group.id] ?? []}
              onToggle={(optionId) => handleToggle(group, optionId)}
            />
          ) : (
            <IngredientSelector
              key={group.id}
              group={group}
              selected={selected[group.id] ?? []}
              onToggle={(optionId) => handleToggle(group, optionId)}
            />
          )
        )}
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-3xl bg-white p-5 shadow-card lg:sticky lg:top-6">
          <div className="flex items-center gap-3.5">
            <div className="h-18 w-18 shrink-0 overflow-hidden rounded-2xl bg-beige">
              <FoodImage src={product.image} alt={product.name} width={240} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-cravely uppercase">
                <Sparkles className="h-3 w-3" /> Live summary
              </p>
              <h3 className="truncate font-display text-lg font-extrabold text-charcoal">{product.name}</h3>
              <p className="text-xs text-charcoal/55">
                {product.customizations.map((kind) => KIND_LABELS[kind].title).join(' + ')}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-charcoal/8 pt-4">
            <p className="text-[11px] font-bold tracking-[0.14em] text-charcoal/45 uppercase">Your build</p>
            <ul className="mt-2.5 space-y-1.5 text-sm">
              <li className="flex items-center justify-between gap-3">
                <span className="text-charcoal/70">Base price</span>
                <span className="font-semibold text-charcoal">{money(product.price)}</span>
              </li>
              <AnimatePresence initial={false}>
                {selections
                  .filter((selection) => selection.price > 0)
                  .map((selection) => (
                    <motion.li
                      key={`${selection.groupId}-${selection.optionId}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-between gap-3 overflow-hidden"
                    >
                      <span className="text-charcoal/70">{selection.label}</span>
                      <span className="font-semibold text-cravely">+{money(selection.price)}</span>
                    </motion.li>
                  ))}
              </AnimatePresence>
            </ul>
            <p className="mt-3 rounded-2xl bg-cream px-3 py-2 text-xs leading-relaxed text-charcoal/65">
              {selections.map((selection) => selection.label).join(' · ')}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-charcoal/8 pt-4">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <div className="text-right">
              <span className="block text-[11px] font-semibold text-charcoal/50">Total</span>
              <motion.span
                key={total}
                initial={{ scale: 1.12, color: '#F36B3F' }}
                animate={{ scale: 1, color: '#252321' }}
                transition={{ duration: 0.3 }}
                className="font-display text-2xl font-extrabold"
              >
                {money(total)}
              </motion.span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 hidden h-13 w-full items-center justify-center gap-2 rounded-full bg-cravely px-6 text-base font-semibold text-white shadow-[0_12px_28px_-12px_rgba(243,107,63,0.75)] transition hover:bg-cravely-dark active:scale-[0.98] lg:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" />
            Add customized meal · {money(total)}
          </button>
          <p className="mt-2 text-center text-[11px] text-charcoal/45">
            Demo — no real order is placed.
          </p>
        </div>
      </div>

      {/* Compact sticky bar for small screens */}
      <div
        className={`sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-3 border-t border-charcoal/10 bg-cream/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden ${
          variant === 'modal' ? '' : 'rounded-b-3xl'
        }`}
      >
        <div>
          <span className="block text-[11px] font-semibold text-charcoal/55">
            {quantity} × {money(unitPrice)}
          </span>
          <span className="font-display text-xl font-extrabold text-charcoal">{money(total)}</span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-cravely px-5 text-sm font-bold text-white shadow-sm transition hover:bg-cravely-dark active:scale-[0.98]"
        >
          <ShoppingBag className="h-4 w-4" /> Add to bag
        </button>
      </div>
    </div>
  );
}
