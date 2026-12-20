import { Link } from 'react-router-dom';
import { Info, RotateCcw } from 'lucide-react';
import type { DietaryTag } from '../../types';
import { MAX_PRICE } from '../../data/products';
import { currency } from '../../utils/format';

export const DIETARY_TAGS: { id: DietaryTag; label: string }[] = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten-free', label: 'Gluten-free' },
  { id: 'dairy-free', label: 'Dairy-free' },
  { id: 'nut-free', label: 'Nut-free' },
];

interface MenuFilterProps {
  maxPrice: number;
  onMaxPrice: (value: number) => void;
  dietary: DietaryTag[];
  onToggleDietary: (tag: DietaryTag) => void;
  vegetarianOnly: boolean;
  onVegetarian: (value: boolean) => void;
  spicyOnly: boolean;
  onSpicy: (value: boolean) => void;
  onlyNew: boolean;
  onOnlyNew: (value: boolean) => void;
  onReset: () => void;
  activeCount: number;
}

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-1 py-1.5">
      <span>
        <span className="block text-sm font-semibold text-charcoal">{label}</span>
        <span className="block text-xs text-charcoal/50">{description}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? 'bg-cravely' : 'bg-beige'}`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </label>
  );
}

export function MenuFilter({
  maxPrice,
  onMaxPrice,
  dietary,
  onToggleDietary,
  vegetarianOnly,
  onVegetarian,
  spicyOnly,
  onSpicy,
  onlyNew,
  onOnlyNew,
  onReset,
  activeCount,
}: MenuFilterProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-extrabold text-charcoal">Filters</h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cravely hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset ({activeCount})
          </button>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="price-range" className="text-xs font-bold tracking-[0.14em] text-charcoal/50 uppercase">
            Max price
          </label>
          <span className="font-display text-sm font-extrabold text-charcoal">{currency(maxPrice)}</span>
        </div>
        <input
          id="price-range"
          type="range"
          min={4}
          max={MAX_PRICE}
          step={1}
          value={maxPrice}
          onChange={(event) => onMaxPrice(Number(event.target.value))}
          className="cravely-range mt-3 w-full"
        />
        <div className="mt-1 flex justify-between text-[11px] text-charcoal/45">
          <span>$4</span>
          <span>{currency(MAX_PRICE)}</span>
        </div>
      </div>

      <div className="space-y-1 border-t border-charcoal/8 pt-5">
        <p className="mb-2 text-xs font-bold tracking-[0.14em] text-charcoal/50 uppercase">Quick filters</p>
        <Toggle
          checked={vegetarianOnly}
          onChange={onVegetarian}
          label="Vegetarian"
          description="Meat-free and plant-based dishes"
        />
        <Toggle
          checked={spicyOnly}
          onChange={onSpicy}
          label="Spicy food"
          description="Hot and fiery dishes only"
        />
        <Toggle
          checked={onlyNew}
          onChange={onOnlyNew}
          label="New arrivals"
          description="Just added to the menu"
        />
      </div>

      <div className="border-t border-charcoal/8 pt-5">
        <p className="mb-3 text-xs font-bold tracking-[0.14em] text-charcoal/50 uppercase">Dietary</p>
        <div className="flex flex-wrap gap-2">
          {DIETARY_TAGS.map((tag) => {
            const active = dietary.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => onToggleDietary(tag.id)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-basil text-white'
                    : 'bg-beige text-charcoal/70 hover:bg-charcoal hover:text-white'
                }`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      </div>

      <Link
        to="/allergen-info"
        className="flex items-center gap-2 rounded-2xl bg-cream p-3 text-xs font-bold text-charcoal/75 transition hover:bg-cravely hover:text-white"
      >
        <Info className="h-4 w-4 text-cravely" />
        Allergen guide
      </Link>
    </div>
  );
}
