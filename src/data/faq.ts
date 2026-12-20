import type { FAQItem } from '../types';

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'f1',
    category: 'Ordering',
    question: 'How do I place an order?',
    answer:
      'Browse the menu, add dishes to your bag, then head to checkout. You can customize eligible dishes in the Customization Studio before adding them. This template is a frontend demonstration — no real order is created and no payment is processed.',
  },
  {
    id: 'f2',
    category: 'Ordering',
    question: 'Can I customize my burger, pizza or drink?',
    answer:
      'Yes. Look for the "Customize" button on burgers, pizzas, drinks, coffee and meal-eligible dishes. Choose your patty stack, crust, size, toppings, sauces and sides — the price updates live as you build.',
  },
  {
    id: 'f3',
    category: 'Ordering',
    question: 'Which coupon codes can I use?',
    answer:
      'Try CRAVELY10 (10% off), WELCOME5 ($5 off orders over $25), MOOD20 (20% off over $50), FREEDEL (free delivery) or PIXEL15 (15% off over $30). All codes are demonstration codes and can be edited in src/utils/pricing.ts.',
  },
  {
    id: 'f4',
    category: 'Ordering',
    question: 'Can I change or cancel an order after placing it?',
    answer:
      'In a live store, orders can be changed before the kitchen starts preparing them. In this demo, orders are saved only in your browser and can be removed at any time from the Account page or by resetting demo data.',
  },
  {
    id: 'f5',
    category: 'Delivery',
    question: 'How long does delivery take?',
    answer:
      'Standard delivery is estimated at 30–40 minutes, Express at 15–20 minutes and Pickup at 10–15 minutes. Times shown are sample data for demonstration.',
  },
  {
    id: 'f6',
    category: 'Delivery',
    question: 'What does delivery cost?',
    answer:
      'Standard delivery is $3.99 and free on orders of $35 or more. Express delivery is $6.99. Pickup is always free. Fees are demonstration values you can change in one place.',
  },
  {
    id: 'f7',
    category: 'Delivery',
    question: 'Where do you deliver?',
    answer:
      'This demo does not restrict delivery areas. A live store would validate addresses against delivery zones — see the Delivery Information page for a suggested structure.',
  },
  {
    id: 'f8',
    category: 'Delivery',
    question: 'How do I track my order?',
    answer:
      'After checkout you receive a demo order reference. Open Order Tracking to see the five stages — received, preparing, ready, on the way and delivered. Use the demo controls to simulate progress.',
  },
  {
    id: 'f9',
    category: 'Food & Allergens',
    question: 'Do you offer vegetarian, vegan or gluten-free dishes?',
    answer:
      'Yes. Use the dietary filters on the menu page to find vegetarian, vegan, gluten-free, dairy-free and nut-free dishes. Every product page lists ingredients and allergens.',
  },
  {
    id: 'f10',
    category: 'Food & Allergens',
    question: 'How do I know the spice level of a dish?',
    answer:
      'Each dish shows a spice level from mild to fiery on its product page, and you can filter the menu by "Spicy". Spice levels are sample data for this template.',
  },
  {
    id: 'f11',
    category: 'Food & Allergens',
    question: 'Is the allergen information reliable?',
    answer:
      'The allergen data in this template is demonstration content. A live restaurant must publish accurate allergen information for every dish and handle cross-contamination guidance.',
  },
  {
    id: 'f12',
    category: 'Account & Demo',
    question: 'Do I need an account to order?',
    answer:
      'No. This template has no real authentication. The Account area is a frontend demonstration where you can edit a profile, saved addresses and preferences stored in your browser.',
  },
  {
    id: 'f13',
    category: 'Account & Demo',
    question: 'Where is my data stored?',
    answer:
      'Everything — cart, wishlist, demo orders and preferences — is stored in your browser using LocalStorage. Nothing is sent to a server. You can clear it from the Account page.',
  },
  {
    id: 'f14',
    category: 'Account & Demo',
    question: 'Is payment processed?',
    answer:
      'No. The checkout offers demonstration payment methods only. No card details are collected and no payment gateway is connected.',
  },
];

export const FAQ_CATEGORIES = ['Ordering', 'Delivery', 'Food & Allergens', 'Account & Demo'] as const;
