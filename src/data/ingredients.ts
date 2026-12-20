import type { CustomGroup, CustomizationKind } from '../types';

/**
 * CRAVELY Customization Studio — predefined options and pricing rules.
 * Every `price` is added to the base product price. The first option of each
 * required radio group is the default selection.
 */
export const CUSTOMIZATIONS: Record<CustomizationKind, CustomGroup[]> = {
  burger: [
    {
      id: 'patty',
      name: 'Patty stack',
      hint: 'Choose how hungry you are',
      type: 'radio',
      required: true,
      options: [
        { id: 'single', label: 'Single patty', price: 0, note: '90 g' },
        { id: 'double', label: 'Double patty', price: 3, note: '2 × 90 g' },
        { id: 'triple', label: 'Triple patty', price: 5.5, note: '3 × 90 g' },
      ],
    },
    {
      id: 'cheese',
      name: 'Cheese',
      hint: 'Pick one',
      type: 'radio',
      required: true,
      options: [
        { id: 'cheddar', label: 'Aged cheddar', price: 0 },
        { id: 'none', label: 'No cheese', price: 0 },
        { id: 'swiss', label: 'Swiss', price: 1 },
        { id: 'gouda', label: 'Smoked gouda', price: 1.5 },
        { id: 'blue', label: 'Blue cheese', price: 1.5 },
        { id: 'vegan', label: 'Vegan cheddar', price: 2 },
      ],
    },
    {
      id: 'bun',
      name: 'Bun',
      type: 'radio',
      required: true,
      options: [
        { id: 'brioche', label: 'Brioche', price: 0 },
        { id: 'sesame', label: 'Sesame seed', price: 0 },
        { id: 'multigrain', label: 'Multigrain', price: 0.5 },
        { id: 'lettuce', label: 'Lettuce wrap', price: 0, note: 'Gluten-free' },
        { id: 'gf-bun', label: 'Gluten-free bun', price: 1.5 },
      ],
    },
    {
      id: 'sauce',
      name: 'Sauce',
      type: 'radio',
      required: true,
      options: [
        { id: 'smoky', label: 'House smoky sauce', price: 0 },
        { id: 'aioli', label: 'Garlic aioli', price: 0 },
        { id: 'chipotle', label: 'Chipotle mayo', price: 0.5 },
        { id: 'bbq', label: 'Smoky BBQ', price: 0 },
        { id: 'mustard', label: 'Honey mustard', price: 0 },
      ],
    },
    {
      id: 'toppings',
      name: 'Extra toppings',
      hint: 'Choose up to 5',
      type: 'checkbox',
      required: false,
      max: 5,
      options: [
        { id: 'bacon', label: 'Crispy bacon', price: 2 },
        { id: 'avocado', label: 'Avocado', price: 2 },
        { id: 'onions', label: 'Caramelized onions', price: 1.2 },
        { id: 'jalapenos', label: 'Pickled jalapeños', price: 0.9 },
        { id: 'egg', label: 'Fried egg', price: 1.5 },
        { id: 'mushrooms', label: 'Roasted mushrooms', price: 1.2 },
        { id: 'shallots', label: 'Crispy shallots', price: 0.9 },
        { id: 'pickles', label: 'Extra pickles', price: 0.5 },
      ],
    },
    {
      id: 'remove',
      name: 'Remove ingredients',
      hint: 'No charge — leave out anything you do not want',
      type: 'checkbox',
      required: false,
      options: [
        { id: 'no-onions', label: 'No onions', price: 0 },
        { id: 'no-pickles', label: 'No pickles', price: 0 },
        { id: 'no-lettuce', label: 'No lettuce', price: 0 },
        { id: 'no-tomato', label: 'No tomato', price: 0 },
      ],
    },
  ],

  pizza: [
    {
      id: 'size',
      name: 'Size',
      hint: 'All pizzas are 6 slices',
      type: 'radio',
      required: true,
      options: [
        { id: 'personal', label: '9" Personal', price: 0, note: 'Serves 1' },
        { id: 'classic', label: '12" Classic', price: 4, note: 'Serves 2' },
        { id: 'sharing', label: '16" Sharing', price: 8, note: 'Serves 3–4' },
      ],
    },
    {
      id: 'crust',
      name: 'Crust',
      type: 'radio',
      required: true,
      options: [
        { id: 'classic', label: 'Hand-stretched', price: 0 },
        { id: 'thin', label: 'Thin & crispy', price: 0 },
        { id: 'sourdough', label: 'Sourdough', price: 2.5, note: '48-hour ferment' },
        { id: 'stuffed', label: 'Cheese-stuffed', price: 3 },
        { id: 'gf', label: 'Gluten-free', price: 2.5 },
      ],
    },
    {
      id: 'sauce',
      name: 'Sauce',
      type: 'radio',
      required: true,
      options: [
        { id: 'tomato', label: 'San Marzano tomato', price: 0 },
        { id: 'pesto', label: 'Basil pesto', price: 1.5 },
        { id: 'alfredo', label: 'Creamy alfredo', price: 1.5 },
        { id: 'bbq', label: 'Smoky BBQ', price: 1 },
        { id: 'garlic', label: 'Garlic olive oil', price: 1 },
      ],
    },
    {
      id: 'cheese',
      name: 'Cheese',
      type: 'radio',
      required: true,
      options: [
        { id: 'mozzarella', label: 'Classic mozzarella', price: 0 },
        { id: 'extra', label: 'Extra mozzarella', price: 2 },
        { id: 'parmesan', label: 'Aged parmesan', price: 2.5 },
        { id: 'vegan', label: 'Vegan mozzarella', price: 2.5 },
      ],
    },
    {
      id: 'toppings',
      name: 'Toppings',
      hint: 'Choose up to 6',
      type: 'checkbox',
      required: false,
      max: 6,
      options: [
        { id: 'pepperoni', label: 'Pepperoni', price: 1.8 },
        { id: 'sausage', label: 'Italian sausage', price: 2 },
        { id: 'mushrooms', label: 'Mushrooms', price: 1.2 },
        { id: 'olives', label: 'Black olives', price: 1 },
        { id: 'peppers', label: 'Sweet peppers', price: 1 },
        { id: 'onion', label: 'Red onion', price: 0.8 },
        { id: 'pineapple', label: 'Pineapple', price: 1.2 },
        { id: 'basil', label: 'Fresh basil', price: 0.8 },
        { id: 'jalapenos', label: 'Jalapeños', price: 0.9 },
      ],
    },
    {
      id: 'remove',
      name: 'Remove ingredients',
      hint: 'No charge — leave out anything you do not want',
      type: 'checkbox',
      required: false,
      options: [
        { id: 'no-onion', label: 'No red onion', price: 0 },
        { id: 'no-olives', label: 'No olives', price: 0 },
        { id: 'no-basil', label: 'No basil', price: 0 },
      ],
    },
  ],

  drink: [
    {
      id: 'size',
      name: 'Size',
      type: 'radio',
      required: true,
      options: [
        { id: 'regular', label: 'Regular', price: 0, note: '400 ml' },
        { id: 'large', label: 'Large', price: 1.2, note: '600 ml' },
        { id: 'pitcher', label: 'Sharing pitcher', price: 4, note: '1.2 L' },
      ],
    },
    {
      id: 'ice',
      name: 'Ice',
      type: 'radio',
      required: true,
      options: [
        { id: 'regular', label: 'Regular ice', price: 0 },
        { id: 'light', label: 'Light ice', price: 0 },
        { id: 'none', label: 'No ice', price: 0 },
        { id: 'extra', label: 'Extra ice', price: 0 },
      ],
    },
    {
      id: 'sugar',
      name: 'Sweetness',
      type: 'radio',
      required: true,
      options: [
        { id: 'regular', label: 'Regular', price: 0 },
        { id: 'half', label: '50% less', price: 0 },
        { id: 'quarter', label: '25% less', price: 0 },
        { id: 'none', label: 'No sugar', price: 0 },
        { id: 'honey', label: 'Swap for honey', price: 0.6 },
      ],
    },
  ],

  meal: [
    {
      id: 'side',
      name: 'Side dish',
      hint: 'Make it a meal',
      type: 'radio',
      required: true,
      options: [
        { id: 'fries', label: 'Crispy fries', price: 0 },
        { id: 'sweet-fries', label: 'Sweet potato fries', price: 1.5 },
        { id: 'rings', label: 'Onion rings', price: 1.8 },
        { id: 'salad', label: 'Garden salad', price: 1.5 },
        { id: 'slaw', label: 'House slaw', price: 0 },
        { id: 'no-side', label: 'No side', price: 0 },
      ],
    },
    {
      id: 'drink',
      name: 'Drink',
      type: 'radio',
      required: true,
      options: [
        { id: 'no-drink', label: 'No drink', price: 0 },
        { id: 'cola', label: 'Craft cola', price: 2.5 },
        { id: 'lemonade', label: 'Fresh lemonade', price: 3 },
        { id: 'iced-tea', label: 'Iced tea', price: 2.5 },
        { id: 'sparkling', label: 'Sparkling water', price: 2 },
        { id: 'smoothie', label: 'Mango smoothie', price: 4.5 },
      ],
    },
    {
      id: 'dips',
      name: 'Extra sauces',
      hint: 'Choose up to 3',
      type: 'checkbox',
      required: false,
      max: 3,
      options: [
        { id: 'smoky', label: 'House smoky', price: 0.8 },
        { id: 'chipotle', label: 'Chipotle mayo', price: 0.8 },
        { id: 'aioli', label: 'Garlic aioli', price: 0.8 },
        { id: 'bbq', label: 'Smoky BBQ', price: 0.8 },
        { id: 'cheese', label: 'Cheese dip', price: 1.2 },
      ],
    },
  ],
};

export const KIND_LABELS: Record<CustomizationKind, { title: string; subtitle: string }> = {
  burger: { title: 'Burger builder', subtitle: 'Patty, cheese, bun, sauce and toppings' },
  pizza: { title: 'Pizza builder', subtitle: 'Size, crust, sauce, cheese and toppings' },
  drink: { title: 'Drink options', subtitle: 'Size, ice and sweetness' },
  meal: { title: 'Make it a meal', subtitle: 'Side, drink and extra sauces' },
};

export const getGroupsForProduct = (kinds: CustomizationKind[]): CustomGroup[] =>
  kinds.flatMap((kind) => CUSTOMIZATIONS[kind]);
