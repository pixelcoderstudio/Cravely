import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const accent = {
  success: 'text-basil',
  error: 'text-cravely',
  info: 'text-butter',
};

export function ToastNotification() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-20 z-[90] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:items-start"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = icons[toast.type];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl bg-charcoal px-4 py-3 text-sm font-medium text-white shadow-float"
              role="status"
            >
              <Icon className={`h-5 w-5 shrink-0 ${accent[toast.type]}`} />
              <span className="leading-snug">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="ml-1 rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
