import type { Category, CategoryId } from '../types';
import { IMG } from './images';

export const CATEGORIES: Category[] = [
  {
    id: 'burgers',
    name: 'Burgers',
    short: 'Burgers',
    description: 'Smashed, stacked and sauced to order on 48-hour brioche.',
    image: IMG.burgerSliced,
    accent: 'cravely',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    short: 'Pizza',
    description: 'Hand-stretched dough, blistered in a stone deck oven.',
    image: IMG.pizzaMargherita,
    accent: 'butter',
  },
  {
    id: 'pasta',
    name: 'Pasta',
    short: 'Pasta',
    description: 'Bronze-die pasta tossed to order with slow-cooked sauces.',
    image: IMG.pastaCarbonara,
    accent: 'basil',
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    short: 'Sandwiches',
    description: 'Toasted, stacked and generously filled.',
    image: IMG.clubSandwich,
    accent: 'charcoal',
  },
  {
    id: 'fried-chicken',
    name: 'Fried Chicken',
    short: 'Fried Chicken',
    description: 'Buttermilk brined, double dredged, fried golden.',
    image: IMG.tendersPlate,
    accent: 'cravely',
  },
  {
    id: 'asian',
    name: 'Asian Cuisine',
    short: 'Asian Food',
    description: 'Ramen, sushi and wok classics with bold, layered flavor.',
    image: IMG.ramenEgg,
    accent: 'charcoal',
  },
  {
    id: 'mexican',
    name: 'Mexican Food',
    short: 'Mexican',
    description: 'Street-style tacos, burritos and bright salsas.',
    image: IMG.tacosRed,
    accent: 'cravely',
  },
  {
    id: 'salads',
    name: 'Salads',
    short: 'Salads',
    description: 'Crisp leaves, market vegetables and house dressings.',
    image: IMG.saladChicken,
    accent: 'basil',
  },
  {
    id: 'healthy-bowls',
    name: 'Healthy Bowls',
    short: 'Healthy Bowls',
    description: 'Grains, greens and protein, balanced in every bite.',
    image: IMG.bowlQuinoa,
    accent: 'basil',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    short: 'Desserts',
    description: 'Warm cakes, waffles and sweet finishes.',
    image: IMG.miniChocoCakes,
    accent: 'butter',
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    short: 'Ice Cream',
    description: 'Small-batch gelato, sorbet and sundaes.',
    image: IMG.iceCreamTrio,
    accent: 'butter',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    short: 'Drinks',
    description: 'Pressed lemonades, smoothies and thick shakes.',
    image: IMG.lemonadeMint,
    accent: 'cravely',
  },
  {
    id: 'coffee',
    name: 'Coffee',
    short: 'Coffee',
    description: 'Specialty espresso, dialed in every morning.',
    image: IMG.cappuccino,
    accent: 'charcoal',
  },
  {
    id: 'snacks',
    name: 'Snacks & Sides',
    short: 'Snacks',
    description: 'Loaded nachos, crispy fries and sharing platters.',
    image: IMG.loadedNachoFries,
    accent: 'butter',
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, Category>;

export const getCategory = (id: CategoryId): Category => CATEGORY_MAP[id] ?? CATEGORIES[0];

/** The eight categories featured on the homepage. */
export const QUICK_CATEGORIES: CategoryId[] = [
  'burgers',
  'pizza',
  'pasta',
  'asian',
  'desserts',
  'beverages',
  'healthy-bowls',
  'snacks',
];
