import { useState, type FormEvent } from 'react';
import { Tag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { COUPONS } from '../../utils/pricing';

/** Coupon entry with clickable demo codes. */
export function CouponBox() {
  const { coupon, applyCoupon, removeCoupon } = useStore();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!code.trim()) return;
    const result = applyCoupon(code);
    setFeedback({ ok: result.ok, text: result.message });
    if (result.ok) setCode('');
  };

  if (coupon) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-basil-soft px-3.5 py-2.5 text-xs font-semibold text-basil">
        <span className="flex items-center gap-2">
          <Tag className="h-3.5 w-3.5" /> {coupon} applied
        </span>
        <button
          type="button"
          onClick={() => {
            removeCoupon();
            setFeedback(null);
          }}
          className="font-bold underline underline-offset-2"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2">
        <label className="sr-only" htmlFor="coupon-code">
          Coupon code
        </label>
        <input
          id="coupon-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Coupon code"
          className="h-11 min-w-0 flex-1 rounded-full bg-cream px-4 text-sm font-medium text-charcoal uppercase placeholder:normal-case placeholder:text-charcoal/40 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none"
        />
        <button
          type="submit"
          className="h-11 shrink-0 rounded-full bg-charcoal px-5 text-sm font-bold text-white transition hover:bg-cravely"
        >
          Apply
        </button>
      </form>

      {feedback && (
        <p className={`mt-2 text-xs font-medium ${feedback.ok ? 'text-basil' : 'text-cravely-dark'}`}>
          {feedback.text}
        </p>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-charcoal/45">Try:</span>
        {COUPONS.slice(0, 3).map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => setCode(item.code)}
            className="rounded-full bg-beige px-2 py-0.5 text-[10px] font-bold tracking-wide text-charcoal/70 transition hover:bg-cravely hover:text-white"
            title={item.description}
          >
            {item.code}
          </button>
        ))}
      </div>
    </div>
  );
}
