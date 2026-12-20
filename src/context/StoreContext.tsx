import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  CartItem,
  CartSelection,
  CustomerDetails,
  DeliveryDetails,
  DeliveryMethod,
  Offer,
  Order,
  Product,
  Profile,
  Toast,
  ToastType,
  Totals,
} from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculateTotals, cartItemKey, DELIVERY_FEES, validateCoupon } from '../utils/pricing';
import { generateOrderRef } from '../utils/format';
import { PRODUCTS } from '../data/products';

export const STORAGE_KEYS = {
  cart: 'cravely.cart.v1',
  wishlist: 'cravely.wishlist.v1',
  orders: 'cravely.orders.v1',
  profile: 'cravely.profile.v1',
  coupon: 'cravely.coupon.v1',
  method: 'cravely.method.v1',
  newsletter: 'cravely.newsletter.v1',
  seeded: 'cravely.seeded.v1',
  location: 'cravely.location.v1',
};

export interface DeliveryLocation {
  city: string;
  postcode: string;
}

const DEFAULT_LOCATION: DeliveryLocation = { city: 'Portland', postcode: '97204' };

const DEFAULT_PROFILE: Profile = {
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  phone: '+1 555 014 2290',
  addresses: [
    {
      id: 'addr-home',
      label: 'Home',
      country: 'United States',
      city: 'Portland',
      address: '742 Alder Street, Apt 4B',
      instructions: 'Ring the bell twice',
    },
    {
      id: 'addr-office',
      label: 'Office',
      country: 'United States',
      city: 'Portland',
      address: '1200 NW Lovejoy St, Floor 3',
      instructions: 'Leave at reception',
    },
  ],
  preferences: {
    dietary: [],
    spicy: true,
    newsletter: true,
    utensils: false,
    defaultMethod: 'standard',
  },
};

const ETA_BY_METHOD: Record<DeliveryMethod, number> = { standard: 35, express: 18, pickup: 12 };

const buildSeedOrder = (): Order | null => {
  const burger = PRODUCTS.find((p) => p.slug === 'cravely-smash-burger');
  const fries = PRODUCTS.find((p) => p.slug === 'sweet-potato-fries');
  const lemonade = PRODUCTS.find((p) => p.slug === 'fresh-mint-lemonade');
  if (!burger || !fries || !lemonade) return null;

  const items: CartItem[] = [
    {
      key: burger.id,
      productId: burger.id,
      slug: burger.slug,
      name: burger.name,
      image: burger.image,
      category: burger.category,
      basePrice: burger.price,
      unitPrice: burger.price + 3,
      quantity: 1,
      kind: 'product',
      selections: [
        { groupId: 'patty', groupName: 'Patty stack', optionId: 'double', label: 'Double patty', price: 3 },
        { groupId: 'cheese', groupName: 'Cheese', optionId: 'cheddar', label: 'Aged cheddar', price: 0 },
        { groupId: 'bun', groupName: 'Bun', optionId: 'brioche', label: 'Brioche', price: 0 },
        { groupId: 'sauce', groupName: 'Sauce', optionId: 'smoky', label: 'House smoky sauce', price: 0 },
      ],
    },
    {
      key: fries.id,
      productId: fries.id,
      slug: fries.slug,
      name: fries.name,
      image: fries.image,
      category: fries.category,
      basePrice: fries.price,
      unitPrice: fries.price,
      quantity: 1,
      kind: 'product',
      selections: [],
    },
    {
      key: lemonade.id,
      productId: lemonade.id,
      slug: lemonade.slug,
      name: lemonade.name,
      image: lemonade.image,
      category: lemonade.category,
      basePrice: lemonade.price,
      unitPrice: lemonade.price,
      quantity: 2,
      kind: 'product',
      selections: [],
    },
  ];

  const createdAt = new Date(Date.now() - 1000 * 60 * 8).toISOString();
  return {
    ref: 'CRV-DEMO01',
    createdAt,
    items,
    customer: { name: DEFAULT_PROFILE.name, email: DEFAULT_PROFILE.email, phone: DEFAULT_PROFILE.phone },
    delivery: {
      country: 'United States',
      city: 'Portland',
      address: '742 Alder Street, Apt 4B',
      instructions: 'Ring the bell twice',
    },
    method: 'standard',
    payment: 'Demo card ending 4242',
    couponCode: null,
    totals: calculateTotals(items, null, 'standard'),
    stage: 1,
    etaMinutes: ETA_BY_METHOD.standard,
  };
};

interface PlaceOrderInput {
  customer: CustomerDetails;
  delivery: DeliveryDetails;
  method: DeliveryMethod;
  payment: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  profile: Profile;
  coupon: string | null;
  deliveryMethod: DeliveryMethod;
  totals: Totals;
  cartCount: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  quickViewProduct: Product | null;
  customizerProduct: Product | null;
  toasts: Toast[];
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setCustomizerProduct: (product: Product | null) => void;
  toast: (message: string, type?: ToastType) => void;
  dismissToast: (id: string) => void;
  addToCart: (product: Product, quantity?: number, selections?: CartSelection[]) => void;
  addOfferToCart: (offer: Offer, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (input: PlaceOrderInput) => Order;
  setOrderStage: (ref: string, stage: number) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  subscribeNewsletter: (email: string) => void;
  newsletterEmail: string | null;
  location: DeliveryLocation;
  setLocation: (next: DeliveryLocation) => void;
  isLocationOpen: boolean;
  setLocationOpen: (open: boolean) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLocalStorage<CartItem[]>(STORAGE_KEYS.cart, []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>(STORAGE_KEYS.wishlist, []);
  const [orders, setOrders] = useLocalStorage<Order[]>(STORAGE_KEYS.orders, []);
  const [profile, setProfile] = useLocalStorage<Profile>(STORAGE_KEYS.profile, DEFAULT_PROFILE);
  const [coupon, setCoupon] = useLocalStorage<string | null>(STORAGE_KEYS.coupon, null);
  const [deliveryMethod, setDeliveryMethodState] = useLocalStorage<DeliveryMethod>(
    STORAGE_KEYS.method,
    'standard'
  );
  const [newsletterEmail, setNewsletterEmail] = useLocalStorage<string | null>(
    STORAGE_KEYS.newsletter,
    null
  );
  const [seeded, setSeeded] = useLocalStorage<boolean>(STORAGE_KEYS.seeded, false);
  const [location, setLocationState] = useLocalStorage<DeliveryLocation>(
    STORAGE_KEYS.location,
    DEFAULT_LOCATION
  );
  const [isLocationOpen, setLocationOpen] = useState(false);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [customizerProduct, setCustomizerProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Seed one demonstration order so Account and Order Tracking are explorable on first visit.
  useEffect(() => {
    if (seeded) return;
    if (orders.length === 0) {
      const seed = buildSeedOrder();
      if (seed) setOrders([seed]);
    }
    setSeeded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seeded]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, type: ToastType = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => dismissToast(id), 3400);
    },
    [dismissToast]
  );

  const totals = useMemo(
    () => calculateTotals(cart, coupon, deliveryMethod),
    [cart, coupon, deliveryMethod]
  );

  const addToCart = useCallback(
    (product: Product, quantity = 1, selections: CartSelection[] = []) => {
      const extras = selections.reduce((sum, selection) => sum + selection.price, 0);
      const key = cartItemKey(product.id, selections);
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        const next: CartItem = {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          category: product.category,
          basePrice: product.price,
          unitPrice: product.price + extras,
          quantity,
          selections,
          kind: 'product',
        };
        return [...prev, next];
      });
      toast(
        selections.length > 0
          ? `Customized ${product.name} added to your bag`
          : `${product.name} added to your bag`
      );
    },
    [setCart, toast]
  );

  const addOfferToCart = useCallback(
    (offer: Offer, quantity = 1) => {
      const key = `offer:${offer.id}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        const next: CartItem = {
          key,
          productId: offer.id,
          name: offer.title,
          image: offer.image,
          category: 'offer',
          basePrice: offer.originalPrice,
          unitPrice: offer.price,
          quantity,
          selections: [],
          kind: 'offer',
          includes: offer.includes,
        };
        return [...prev, next];
      });
      toast(`${offer.title} added to your bag`);
    },
    [setCart, toast]
  );

  const updateQuantity = useCallback(
    (key: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((item) => item.key !== key));
        return;
      }
      setCart((prev) =>
        prev.map((item) => (item.key === key ? { ...item, quantity } : item))
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      toast('Item removed from your bag', 'info');
    },
    [setCart, toast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCoupon(null);
  }, [setCart, setCoupon]);

  const applyCoupon = useCallback(
    (code: string) => {
      const subtotal = calculateTotals(cart, null, deliveryMethod).subtotal;
      const result = validateCoupon(code, subtotal);
      if (result.ok) {
        setCoupon(result.coupon!.code);
        toast(result.message, 'success');
      } else {
        toast(result.message, 'error');
      }
      return { ok: result.ok, message: result.message };
    },
    [cart, deliveryMethod, setCoupon, toast]
  );

  const removeCoupon = useCallback(() => {
    setCoupon(null);
    toast('Coupon removed', 'info');
  }, [setCoupon, toast]);

  const setDeliveryMethod = useCallback(
    (method: DeliveryMethod) => {
      setDeliveryMethodState(method);
      setProfile((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, defaultMethod: method },
      }));
    },
    [setDeliveryMethodState, setProfile]
  );

  const setLocation = useCallback(
    (next: DeliveryLocation) => {
      setLocationState(next);
      toast(`Delivering to ${next.city}${next.postcode ? ` ${next.postcode}` : ''} · est. 25 min`);
    },
    [setLocationState, toast]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlist.includes(product.id);
      setWishlist((prev) =>
        exists ? prev.filter((id) => id !== product.id) : [...prev, product.id]
      );
      toast(
        exists ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
        exists ? 'info' : 'success'
      );
    },
    [setWishlist, toast, wishlist]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput): Order => {
      const orderTotals = calculateTotals(cart, coupon, input.method);
      const order: Order = {
        ref: generateOrderRef(),
        createdAt: new Date().toISOString(),
        items: cart,
        customer: input.customer,
        delivery: input.delivery,
        method: input.method,
        payment: input.payment,
        couponCode: coupon,
        totals: orderTotals,
        stage: 0,
        etaMinutes: ETA_BY_METHOD[input.method],
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setCoupon(null);
      return order;
    },
    [cart, coupon, setCart, setCoupon, setOrders]
  );

  const setOrderStage = useCallback(
    (ref: string, stage: number) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.ref === ref ? { ...order, stage: Math.max(0, Math.min(4, stage)) } : order
        )
      );
    },
    [setOrders]
  );

  const updateProfile = useCallback(
    (patch: Partial<Profile>) => setProfile((prev) => ({ ...prev, ...patch })),
    [setProfile]
  );

  const subscribeNewsletter = useCallback(
    (email: string) => setNewsletterEmail(email),
    [setNewsletterEmail]
  );

  const resetDemoData = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // ignore
      }
    });
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setProfile(DEFAULT_PROFILE);
    setCoupon(null);
    setDeliveryMethodState('standard');
    setNewsletterEmail(null);
    setLocationState(DEFAULT_LOCATION);
    setSeeded(false);
    toast('Demo data cleared', 'info');
  }, [
    setCart,
    setCoupon,
    setDeliveryMethodState,
    setLocationState,
    setNewsletterEmail,
    setOrders,
    setProfile,
    setSeeded,
    setWishlist,
    toast,
  ]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      profile,
      coupon,
      deliveryMethod,
      totals,
      cartCount: totals.itemCount,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      customizerProduct,
      toasts,
      setCartOpen,
      setSearchOpen,
      setMobileMenuOpen,
      setQuickViewProduct,
      setCustomizerProduct,
      toast,
      dismissToast,
      addToCart,
      addOfferToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyCoupon,
      removeCoupon,
      setDeliveryMethod,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      setOrderStage,
      updateProfile,
      subscribeNewsletter,
      newsletterEmail,
      location,
      setLocation,
      isLocationOpen,
      setLocationOpen,
      resetDemoData,
    }),
    [
      addOfferToCart,
      isLocationOpen,
      location,
      setLocation,
      addToCart,
      applyCoupon,
      cart,
      clearCart,
      coupon,
      customizerProduct,
      deliveryMethod,
      dismissToast,
      isCartOpen,
      isMobileMenuOpen,
      isSearchOpen,
      isWishlisted,
      newsletterEmail,
      orders,
      placeOrder,
      profile,
      quickViewProduct,
      removeCoupon,
      removeFromCart,
      resetDemoData,
      setDeliveryMethod,
      setOrderStage,
      subscribeNewsletter,
      toast,
      toggleWishlist,
      totals,
      toasts,
      updateProfile,
      updateQuantity,
      wishlist,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}

export { DELIVERY_FEES };
