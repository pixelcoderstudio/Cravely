import { motion } from 'framer-motion';
import { Bike, ChefHat, ClipboardCheck, PackageCheck, PartyPopper } from 'lucide-react';

export const ORDER_STAGES = [
  { key: 'received', title: 'Order Received', description: 'We have your order and sent it to the kitchen.', icon: ClipboardCheck },
  { key: 'preparing', title: 'Preparing Your Food', description: 'Our cooks are making your dishes fresh to order.', icon: ChefHat },
  { key: 'ready', title: 'Ready for Dispatch', description: 'Packed, checked and waiting for the courier.', icon: PackageCheck },
  { key: 'on-the-way', title: 'On the Way', description: 'Your courier is heading to your address.', icon: Bike },
  { key: 'delivered', title: 'Delivered', description: 'Enjoy every bite!', icon: PartyPopper },
] as const;

export function ProgressIndicator({ stage }: { stage: number }) {
  const progress = stage / (ORDER_STAGES.length - 1);

  return (
    <div>
      {/* Desktop horizontal */}
      <div className="hidden md:block">
        <div className="relative flex justify-between">
          <div className="absolute top-6 right-[10%] left-[10%] h-1 rounded-full bg-beige" />
          <motion.div
            className="absolute top-6 right-[10%] left-[10%] h-1 origin-left rounded-full bg-cravely"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          {ORDER_STAGES.map((item, index) => {
            const done = index <= stage;
            const current = index === stage;
            const Icon = item.icon;
            return (
              <div key={item.key} className="relative z-10 flex w-1/5 flex-col items-center text-center">
                <motion.span
                  animate={{ scale: current ? 1.14 : 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`grid h-12 w-12 place-items-center rounded-full transition-colors duration-300 ${
                    done
                      ? 'bg-cravely text-white shadow-[0_14px_26px_-14px_rgba(243,107,63,0.95)]'
                      : 'bg-white text-charcoal/35 ring-1 ring-charcoal/10'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </motion.span>
                <p className={`mt-3 font-display text-sm font-bold ${done ? 'text-charcoal' : 'text-charcoal/40'}`}>
                  {item.title}
                </p>
                <p className="mt-0.5 max-w-[150px] text-xs leading-relaxed text-charcoal/55">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile vertical */}
      <ol className="space-y-0 md:hidden">
        {ORDER_STAGES.map((item, index) => {
          const done = index <= stage;
          const current = index === stage;
          const Icon = item.icon;
          const last = index === ORDER_STAGES.length - 1;
          return (
            <li key={item.key} className="relative flex gap-4 pb-6 last:pb-0">
              {!last && (
                <span
                  aria-hidden="true"
                  className={`absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 rounded-full transition-colors duration-500 ${
                    index < stage ? 'bg-cravely' : 'bg-beige'
                  }`}
                />
              )}
              <motion.span
                animate={{ scale: current ? 1.12 : 1 }}
                className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                  done ? 'bg-cravely text-white' : 'bg-white text-charcoal/35 ring-1 ring-charcoal/10'
                }`}
              >
                <Icon className="h-5 w-5" />
              </motion.span>
              <div className="pt-1">
                <p className={`font-display text-sm font-bold ${done ? 'text-charcoal' : 'text-charcoal/40'}`}>
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-charcoal/55">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
