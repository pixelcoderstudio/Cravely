import { motion } from 'framer-motion';
import type { CustomGroup } from '../../types';
import { money } from '../../utils/format';

interface PortionSelectorProps {
  group: CustomGroup;
  selected: string[];
  onToggle: (optionId: string) => void;
}

/** Large portion cards used for size and patty-stack choices. */
export function PortionSelector({ group, selected, onToggle }: PortionSelectorProps) {
  return (
    <fieldset className="rounded-3xl bg-white p-4 shadow-card sm:p-5">
      <legend className="sr-only">{group.name}</legend>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-bold text-charcoal">{group.name}</h4>
          {group.hint && <p className="text-xs text-charcoal/55">{group.hint}</p>}
        </div>
        <span className="shrink-0 rounded-full bg-cravely-soft px-2.5 py-1 text-[10px] font-bold tracking-wider text-cravely-dark uppercase">
          Required
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {group.options.map((option) => {
          const active = selected.includes(option.id);
          return (
            <motion.button
              key={option.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              role="radio"
              aria-checked={active}
              onClick={() => onToggle(option.id)}
              className={`relative flex flex-col items-start rounded-2xl border-2 p-3 text-left transition sm:p-4 ${
                active
                  ? 'border-cravely bg-cravely text-white shadow-[0_14px_28px_-14px_rgba(243,107,63,0.9)]'
                  : 'border-charcoal/8 bg-cream/60 hover:border-charcoal/25'
              }`}
            >
              <span
                className={`font-display text-sm font-extrabold sm:text-base ${
                  active ? 'text-white' : 'text-charcoal'
                }`}
              >
                {option.label}
              </span>
              {option.note && (
                <span className={`mt-0.5 text-[11px] ${active ? 'text-white/80' : 'text-charcoal/55'}`}>
                  {option.note}
                </span>
              )}
              <span
                className={`mt-2 text-xs font-bold ${active ? 'text-butter' : 'text-cravely'}`}
              >
                {option.price > 0 ? `+${money(option.price)}` : 'Included'}
              </span>
            </motion.button>
          );
        })}
      </div>
    </fieldset>
  );
}
