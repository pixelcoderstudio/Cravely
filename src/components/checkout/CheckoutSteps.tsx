import { Check } from 'lucide-react';

interface CheckoutStepsProps {
  steps: string[];
  current: number;
  onStepClick?: (index: number) => void;
  /** Highest step the user may jump back to. */
  maxReachable?: number;
}

export function CheckoutSteps({ steps, current, onStepClick, maxReachable = current }: CheckoutStepsProps) {
  return (
    <div>
      <ol className="flex items-center justify-between gap-2" aria-label="Checkout progress">
        {steps.map((label, index) => {
          const done = index < current;
          const active = index === current;
          const clickable = Boolean(onStepClick) && index <= maxReachable && index !== current;
          return (
            <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onStepClick?.(index)}
                aria-current={active ? 'step' : undefined}
                className={`flex items-center gap-2.5 text-left ${clickable ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm font-extrabold transition ${
                    done
                      ? 'bg-basil text-white'
                      : active
                        ? 'bg-cravely text-white ring-4 ring-cravely-soft'
                        : 'bg-white text-charcoal/45 ring-1 ring-charcoal/10'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : index + 1}
                </span>
                <span
                  className={`hidden text-sm font-bold sm:block ${
                    active ? 'text-charcoal' : done ? 'text-charcoal/70' : 'text-charcoal/40'
                  }`}
                >
                  {label}
                </span>
              </button>
              {index < steps.length - 1 && (
                <span className={`h-0.5 flex-1 rounded-full ${done ? 'bg-basil' : 'bg-charcoal/10'}`} />
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-center text-xs font-bold text-charcoal/60 sm:hidden">
        Step {current + 1} of {steps.length} · {steps[current]}
      </p>
    </div>
  );
}
