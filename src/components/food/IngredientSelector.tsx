import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { CustomGroup } from '../../types';
import { money } from '../../utils/format';

interface IngredientSelectorProps {
  group: CustomGroup;
  selected: string[];
  onToggle: (optionId: string) => void;
}

/** Radio / checkbox option group used by the Customization Studio. */
export function IngredientSelector({ group, selected, onToggle }: IngredientSelectorProps) {
  const isRadio = group.type === 'radio';
  const atMax = !isRadio && !!group.max && selected.length >= group.max;

  return (
    <fieldset className="rounded-3xl bg-white p-4 shadow-card sm:p-5">
      <legend className="sr-only">{group.name}</legend>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-bold text-charcoal">{group.name}</h4>
          {group.hint && <p className="text-xs text-charcoal/55">{group.hint}</p>}
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${
            group.required ? 'bg-cravely-soft text-cravely-dark' : 'bg-beige text-charcoal/60'
          }`}
        >
          {group.required ? 'Required' : group.max ? `Up to ${group.max}` : 'Optional'}
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {group.options.map((option) => {
          const active = selected.includes(option.id);
          const disabled = atMax && !active;
          return (
            <motion.button
              key={option.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              role={isRadio ? 'radio' : 'checkbox'}
              aria-checked={active}
              disabled={disabled}
              onClick={() => onToggle(option.id)}
              className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition ${
                active
                  ? 'border-cravely bg-cravely-soft/45 shadow-[0_8px_20px_-12px_rgba(243,107,63,0.8)]'
                  : 'border-charcoal/8 hover:border-charcoal/25'
              } ${disabled ? 'cursor-not-allowed opacity-40' : ''}`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center border-2 transition ${
                    isRadio ? 'rounded-full' : 'rounded-md'
                  } ${active ? 'border-cravely bg-cravely text-white' : 'border-charcoal/25'}`}
                >
                  {active &&
                    (isRadio ? (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    ) : (
                      <Check className="h-3.5 w-3.5" />
                    ))}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-charcoal">{option.label}</span>
                  {option.note && <span className="block text-[11px] text-charcoal/50">{option.note}</span>}
                </span>
              </span>
              <span
                className={`shrink-0 text-xs font-bold ${
                  option.price > 0 ? 'text-cravely' : 'text-charcoal/40'
                }`}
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
