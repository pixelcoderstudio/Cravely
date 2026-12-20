import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  label?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  size = 'md',
  label = 'Quantity',
}: QuantityStepperProps) {
  const buttonClass =
    size === 'sm'
      ? 'grid h-7 w-7 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-cravely hover:text-white disabled:opacity-40'
      : 'grid h-10 w-10 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-cravely hover:text-white disabled:opacity-40';

  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-white p-1 ring-1 ring-charcoal/10" role="group" aria-label={label}>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-8 text-center font-display text-sm font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
