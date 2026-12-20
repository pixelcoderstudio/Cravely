import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const MESSAGES = [
  'Free standard delivery on orders over $35',
  'Use code CRAVELY10 for 10% off your order',
  'Made fresh to order — never held under a lamp',
];

/** Top announcement bar. The primary message is always visible. */
export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 4200);
    return () => window.clearInterval(id);
  }, []);

  if (hidden) return null;

  return (
    <div className="relative z-50 bg-charcoal text-white">
      <div className="container-x flex h-10 items-center justify-between gap-3 text-xs sm:text-sm">
        <p className="flex items-center gap-2 font-semibold">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-butter" />
          <span>Something delicious is waiting for you!</span>
        </p>

        <div className="hidden h-5 overflow-hidden md:block" aria-live="off">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="text-white/70"
            >
              {MESSAGES[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-butter uppercase sm:inline-flex">
            Demo store
          </span>
          <button
            type="button"
            onClick={() => setHidden(true)}
            className="rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
            aria-label="Dismiss announcement"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
