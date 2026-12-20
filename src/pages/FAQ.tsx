import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../data/faq';
import { FAQAccordion } from '../components/faq/FAQAccordion';
import { Button } from '../components/ui/Button';
import { useSEO } from '../hooks/useSEO';

export default function FAQ() {
  useSEO({
    title: 'Frequently Asked Questions',
    description: 'Answers about ordering, delivery, allergens and the CRAVELY demo account.',
  });

  const [category, setCategory] = useState<'All' | (typeof FAQ_CATEGORIES)[number]>('All');
  const items = category === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <div className="container-x py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          Help centre
        </span>
        <h1 className="mt-3 font-display text-4xl leading-none font-black text-charcoal sm:text-6xl">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
          Everything you need to know about ordering, delivery, allergens and how this demo works.
        </p>

        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          {(['All', ...FAQ_CATEGORIES] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${
                category === item ? 'bg-cravely text-white' : 'bg-white text-charcoal shadow-sm hover:bg-beige'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8">
          <FAQAccordion key={category} items={items} />
        </div>

        <div className="mt-12 rounded-[2rem] bg-charcoal p-8 text-center text-white">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Still need a hand?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/70">
            Send us a message and we will get back to you. In this demo, messages are not sent anywhere.
          </p>
          <Button to="/contact" variant="primary" size="lg" className="mt-6">
            Contact support <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
