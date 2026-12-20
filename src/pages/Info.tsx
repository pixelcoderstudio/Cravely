import { Link } from 'react-router-dom';
import { AlertTriangle, Info as InfoIcon, Truck } from 'lucide-react';
import { ALLERGEN_INFO, DELIVERY_INFO, REFUND_POLICY } from '../data/brand';
import { useSEO } from '../hooks/useSEO';

type InfoPage = 'delivery' | 'refund' | 'allergen';

const TABS: { id: InfoPage; label: string; to: string }[] = [
  { id: 'delivery', label: 'Delivery information', to: '/delivery-info' },
  { id: 'refund', label: 'Refund policy', to: '/refund-policy' },
  { id: 'allergen', label: 'Allergen information', to: '/allergen-info' },
];

const TITLES: Record<InfoPage, { title: string; description: string }> = {
  delivery: {
    title: 'Delivery Information',
    description: 'CRAVELY delivery zones, methods, fees and estimated times. Demonstration content.',
  },
  refund: {
    title: 'Refund Policy',
    description: 'How CRAVELY handles missing items, cold food, late deliveries and cancellations. Demonstration policy.',
  },
  allergen: {
    title: 'Allergen Information',
    description: 'Allergens used in the CRAVELY kitchen and how to find allergen information for every dish.',
  },
};

export default function Info({ page }: { page: InfoPage }) {
  useSEO(TITLES[page]);

  return (
    <div className="container-x py-10 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          Customer information
        </span>
        <h1 className="mt-3 font-display text-4xl leading-none font-black text-charcoal sm:text-6xl">
          {TITLES[page].title}
        </h1>

        <nav className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="Information pages">
          {TABS.map((tab) => (
            <Link
              key={tab.id}
              to={tab.to}
              aria-current={tab.id === page ? 'page' : undefined}
              className={`h-10 shrink-0 rounded-full px-4 text-sm leading-10 font-bold transition ${
                tab.id === page ? 'bg-cravely text-white' : 'bg-white text-charcoal shadow-sm hover:bg-beige'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        {page === 'delivery' && (
          <div className="mt-8 space-y-8">
            <p className="text-base leading-relaxed text-charcoal/75">{DELIVERY_INFO.methods[0].text.split('.')[0]}. Choose the option that suits your day.</p>

            <div className="grid gap-4 md:grid-cols-3">
              {DELIVERY_INFO.methods.map((method) => (
                <div key={method.name} className="rounded-3xl bg-white p-6 shadow-card">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cravely-soft text-cravely-dark">
                    <Truck className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-display text-lg font-extrabold text-charcoal">{method.name}</h2>
                  <p className="mt-1 text-sm font-bold text-cravely">{method.eta}</p>
                  <p className="text-xs font-semibold text-charcoal/55">{method.fee}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{method.text}</p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-3xl bg-white shadow-card">
              <div className="border-b border-charcoal/8 px-6 py-4">
                <h2 className="font-display text-lg font-extrabold text-charcoal">Delivery zones</h2>
              </div>
              <div className="divide-y divide-charcoal/8">
                {DELIVERY_INFO.zones.map((zone) => (
                  <div key={zone.name} className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
                    <span className="font-semibold text-charcoal">{zone.name}</span>
                    <span className="text-sm text-charcoal/65">
                      {zone.time} · {zone.fee}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-butter-soft p-6">
              <div className="flex items-start gap-3">
                <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-charcoal" />
                <ul className="space-y-2 text-sm leading-relaxed text-charcoal/80">
                  {DELIVERY_INFO.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {page === 'refund' && (
          <div className="mt-8 space-y-6">
            <p className="text-base leading-relaxed text-charcoal/75">{REFUND_POLICY.intro}</p>
            <div className="space-y-4">
              {REFUND_POLICY.sections.map((section, index) => (
                <div key={section.title} className="rounded-3xl bg-white p-6 shadow-card">
                  <span className="font-display text-xs font-black tracking-[0.2em] text-cravely">0{index + 1}</span>
                  <h2 className="mt-2 font-display text-xl font-extrabold text-charcoal">{section.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{section.text}</p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl bg-butter-soft p-6">
              <div className="flex items-start gap-3">
                <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-charcoal" />
                <p className="text-sm leading-relaxed text-charcoal/80">{REFUND_POLICY.note}</p>
              </div>
            </div>
          </div>
        )}

        {page === 'allergen' && (
          <div className="mt-8 space-y-8">
            <p className="text-base leading-relaxed text-charcoal/75">{ALLERGEN_INFO.intro}</p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ALLERGEN_INFO.allergens.map((allergen) => (
                <div key={allergen.name} className="rounded-3xl bg-white p-5 shadow-card">
                  <h2 className="font-display text-base font-extrabold text-charcoal">{allergen.name}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{allergen.text}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-cravely-soft p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-cravely-dark" />
                <div>
                  <h2 className="font-display text-lg font-extrabold text-charcoal">Cross-contamination</h2>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/80">{ALLERGEN_INFO.crossContamination}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-butter-soft p-6">
              <div className="flex items-start gap-3">
                <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-charcoal" />
                <p className="text-sm leading-relaxed text-charcoal/80">
                  {ALLERGEN_INFO.note}{' '}
                  <Link to="/menu" className="font-bold text-cravely underline underline-offset-2">
                    Browse the menu
                  </Link>{' '}
                  to see ingredients and allergens for each dish.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
