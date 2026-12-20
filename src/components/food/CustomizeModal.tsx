import { X } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { FoodCustomizer } from './FoodCustomizer';
import { useStore } from '../../context/StoreContext';

/** Full-screen Customization Studio dialog. */
export function CustomizeModal() {
  const { customizerProduct, setCustomizerProduct } = useStore();
  const close = () => setCustomizerProduct(null);

  return (
    <Modal
      open={!!customizerProduct}
      onClose={close}
      maxWidth="max-w-5xl"
      label="Customization Studio"
    >
      {customizerProduct && (
        <div className="p-5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                Customization Studio
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-charcoal sm:text-4xl">
                Build your {customizerProduct.name}
              </h2>
              <p className="mt-1 text-sm text-charcoal/65">
                Make it exactly yours. The price updates as you choose.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-charcoal hover:text-white"
              aria-label="Close customization studio"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <FoodCustomizer product={customizerProduct} variant="modal" onAdded={close} />
        </div>
      )}
    </Modal>
  );
}
