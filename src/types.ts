export type CategoryId =
  | 'burgers'
  | 'pizza'
  | 'pasta'
  | 'sandwiches'
  | 'fried-chicken'
  | 'asian'
  | 'mexican'
  | 'salads'
  | 'healthy-bowls'
  | 'desserts'
  | 'ice-cream'
  | 'beverages'
  | 'coffee'
  | 'snacks';

export type DietaryTag = 'vegetarian' | 'vegan' | 'gluten-free' | 'dairy-free' | 'nut-free';

export type CustomizationKind = 'burger' | 'pizza' | 'drink' | 'meal';

export type Badge = 'Bestseller' | 'Popular' | 'New' | "Chef's Pick" | 'Spicy' | 'Signature';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  /** Short card description */
  description: string;
  /** Full storytelling description for the product page */
  longDescription: string;
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  /** Preparation time in minutes */
  prepTime: number;
  calories: number;
  portion: string;
  /** 0 = not spicy, 3 = fiery */
  spice: 0 | 1 | 2 | 3;
  dietary: DietaryTag[];
  ingredients: string[];
  allergens: string[];
  badge?: Badge;
  isNew?: boolean;
  /** Used for "Popularity" sorting */
  popularity: number;
  customizations: CustomizationKind[];
}

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
  image: string;
  /** Tailwind-friendly accent token */
  accent: 'cravely' | 'basil' | 'butter' | 'charcoal';
}

export type OfferType = 'daily' | 'combo' | 'family' | 'lunch' | 'weekend' | 'dessert';

export interface Offer {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  type: OfferType;
  image: string;
  originalPrice: number;
  price: number;
  /** Product names included in the bundle (demo data) */
  includes: string[];
  /** Product ids that make up the bundle, used for the cart label */
  productIds: string[];
  badge: string;
  validity: string;
  featured?: boolean;
  serves: string;
}

export interface CustomOption {
  id: string;
  label: string;
  price: number;
  note?: string;
}

export interface CustomGroup {
  id: string;
  name: string;
  hint?: string;
  type: 'radio' | 'checkbox';
  required: boolean;
  /** Max selections for checkbox groups */
  max?: number;
  options: CustomOption[];
}

export interface CartSelection {
  groupId: string;
  groupName: string;
  optionId: string;
  label: string;
  price: number;
}

export interface CartItem {
  key: string;
  productId: string;
  slug?: string;
  name: string;
  image: string;
  category: string;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  selections: CartSelection[];
  kind: 'product' | 'offer';
  includes?: string[];
}

export type DeliveryMethod = 'standard' | 'express' | 'pickup';

export interface Totals {
  itemCount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  freeDeliveryRemaining: number;
  freeDeliveryProgress: number;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
}

export interface DeliveryDetails {
  country: string;
  city: string;
  address: string;
  instructions: string;
}

export interface Order {
  ref: string;
  createdAt: string;
  items: CartItem[];
  customer: CustomerDetails;
  delivery: DeliveryDetails;
  method: DeliveryMethod;
  payment: string;
  couponCode: string | null;
  totals: Totals;
  /** 0 = received … 4 = delivered */
  stage: number;
  etaMinutes: number;
}

export interface Address {
  id: string;
  label: string;
  country: string;
  city: string;
  address: string;
  instructions: string;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  preferences: {
    dietary: DietaryTag[];
    spicy: boolean;
    newsletter: boolean;
    utensils: boolean;
    defaultMethod: DeliveryMethod;
  };
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  dish: string;
  initials: string;
  color: string;
}

export type ArticleCategory =
  | 'Food Inspiration'
  | 'Cooking Tips'
  | 'Healthy Eating'
  | 'Restaurant Stories'
  | 'Food Trends'
  | 'Recipes';

export interface ArticleSection {
  heading: string;
  body: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  image: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  sections: ArticleSection[];
  takeaway: string;
}

export interface FAQItem {
  id: string;
  category: 'Ordering' | 'Delivery' | 'Food & Allergens' | 'Account & Demo';
  question: string;
  answer: string;
}

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}
