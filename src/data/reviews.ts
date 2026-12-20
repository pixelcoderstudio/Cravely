import type { Review } from '../types';

/**
 * Demonstration testimonials. These are fictional sample reviews created for the
 * template — replace them with real customer feedback before going live.
 */
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Maya R.',
    role: 'Ordered the Family Feast',
    rating: 5,
    quote:
      'The smash burger is genuinely one of the best I have had. Crispy edges, proper cheese, and the bun holds together. The whole feast arrived hot.',
    dish: 'Cravely Smash Burger',
    initials: 'MR',
    color: '#F36B3F',
  },
  {
    id: 'r2',
    name: 'Daniel K.',
    role: 'Customization Studio fan',
    rating: 5,
    quote:
      'I love that I can build the burger exactly how I want — double patty, no cheese, lettuce wrap. The live price updates make it easy to stay on budget.',
    dish: 'Garden Plant Burger',
    initials: 'DK',
    color: '#527A52',
  },
  {
    id: 'r3',
    name: 'Priya S.',
    role: 'Weekend regular',
    rating: 5,
    quote:
      'Hot honey pepperoni is a revelation. Sweet first, then the heat arrives. We order it every Friday and have not found anything better nearby.',
    dish: 'Hot Honey Pepperoni',
    initials: 'PS',
    color: '#252321',
  },
  {
    id: 'r4',
    name: 'Lucas M.',
    role: 'Lunch orderer',
    rating: 4,
    quote:
      'The Express Lunch Box is my weekday ritual. Fifteen minutes, still hot, and the sweet potato fries are dangerously good.',
    dish: 'Express Lunch Box',
    initials: 'LM',
    color: '#DB5529',
  },
  {
    id: 'r5',
    name: 'Hannah T.',
    role: 'Ramen enthusiast',
    rating: 5,
    quote:
      'That broth. Twelve hours of simmering is not marketing — you can taste it. The soft egg and chashu are spot on.',
    dish: 'Tonkotsu Ramen',
    initials: 'HT',
    color: '#527A52',
  },
  {
    id: 'r6',
    name: 'Omar A.',
    role: 'First-time orderer',
    rating: 5,
    quote:
      'Everything felt considered, from the allergen info to the delivery updates. The birria tacos with consommé are a must.',
    dish: 'Birria Tacos',
    initials: 'OA',
    color: '#F36B3F',
  },
];

export const RATING_SUMMARY = {
  average: 4.8,
  count: 1240,
  note: 'Sample rating shown for demonstration',
};
