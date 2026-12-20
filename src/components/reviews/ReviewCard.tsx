import { Quote } from 'lucide-react';
import type { Review } from '../../types';
import { Stars } from '../ui/Stars';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-charcoal/5">
      <div className="flex items-center justify-between">
        <Stars rating={review.rating} showValue={false} />
        <Quote className="h-6 w-6 text-cravely/25" />
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/75">“{review.quote}”</p>
      <div className="mt-5 flex items-center gap-3 border-t border-charcoal/8 pt-4">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
          style={{ backgroundColor: review.color }}
        >
          {review.initials}
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-charcoal">{review.name}</p>
          <p className="truncate text-xs text-charcoal/55">
            {review.role} · {review.dish}
          </p>
        </div>
      </div>
    </article>
  );
}
