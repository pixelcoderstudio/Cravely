import { IMG } from './images';

/**
 * Editable brand content. Everything here is fictional sample copy created for the
 * CRAVELY template — replace it with your own story, photography and details.
 */
export const BRAND = {
  name: 'CRAVELY',
  tagline: 'Good Food. Great Mood.',
  founded: '2019',
  city: 'Portland',
  intro:
    'Cravely started with one idea: the food you crave should also be the food you can trust. We cook from scratch, source from people we know by name and deliver it while it is still at its best.',
  story: [
    'Cravely began in 2019 in a tiny Portland kitchen with a secondhand plancha, a notebook of recipes and a simple rule: never serve anything we would not serve our own family. The first menu had four burgers and one lemon tart. The line outside was three people long, and every one of them came back.',
    'Word travelled the way it always does — through people who love food. We added pizza, then ramen, then bowls, hiring cooks who cared as much about a Tuesday lunch as a Saturday night. Today the menu has more than seventy dishes, but the rule has not changed.',
    'We are not a marketplace. We are one kitchen, one team and one standard. That is why the bread is baked here, the broths simmer overnight and the sauces are made from scratch every morning.',
  ],
  philosophy: [
    {
      title: 'Flavor first',
      text: 'Every dish starts with taste. We season in layers, taste at every stage and only stop when the dish is genuinely exciting.',
    },
    {
      title: 'Honest ingredients',
      text: 'No shortcuts, no fillers. We buy whole vegetables, real cheese and responsibly raised meat, and we tell you exactly what is in each dish.',
    },
    {
      title: 'Made for real life',
      text: 'Great food should fit into a busy week. That means fair prices, clear allergens, fast delivery and a menu with something for everyone at the table.',
    },
  ],
  ingredients: [
    {
      title: 'Brioche baked in-house',
      text: 'A 48-hour cold ferment gives our buns a soft crumb and a subtle tang that stands up to a juicy patty.',
      image: IMG.bakeryCakes,
    },
    {
      title: 'Produce from partner farms',
      text: 'Tomatoes, greens and herbs arrive within 24 hours of harvest from farms we visit every season.',
      image: IMG.tomatoesGreen,
    },
    {
      title: 'Cheese with a name',
      text: 'We work with small dairies for cheddar, gouda and mozzarella — aged properly and full of character.',
      image: IMG.vegMarble,
    },
    {
      title: 'Spices ground weekly',
      text: 'Curry pastes, chili oils and spice blends are made in-house so the aroma hits before the first bite.',
      image: IMG.spices,
    },
  ],
  kitchen: [
    'Walk into the Cravely kitchen at 6am and the first thing you notice is the quiet. Bread is proofing, broths are simmering and the prep team is breaking down the day’s produce. By 10am the ovens are at full heat and the line is ready.',
    'Each station has one job and one standard. The plancha is seasoned every morning. Pizza dough is stretched to order. Ramen bowls are assembled to the gram. Nothing is plated until it is checked by a second pair of eyes.',
  ],
  whyChoose: [
    { title: 'Scratch kitchen', text: 'Buns, sauces, broths and doughs are made in-house every day.' },
    { title: 'Transparent menu', text: 'Ingredients, allergens, calories and spice levels on every dish.' },
    { title: 'Built for sharing', text: 'Combos, family feasts and platters that make group ordering easy.' },
    { title: 'Fair pricing', text: 'Honest portions at prices that make ordering in a regular habit.' },
    { title: 'Delightful details', text: 'From live customization pricing to real-time order tracking.' },
  ],
  stats: [
    { value: '48h', label: 'Brioche fermentation' },
    { value: '12h', label: 'Ramen broth simmer' },
    { value: '70+', label: 'Dishes on the menu' },
    { value: '25 min', label: 'Average delivery (demo)' },
  ],
  gallery: [
    { src: IMG.chefsPlating, caption: 'The pass, 7:40pm' },
    { src: IMG.pizzaiolo, caption: 'Stretching the sourdough' },
    { src: IMG.flamingPan, caption: 'Wok station' },
    { src: IMG.restaurantCozy, caption: 'The dining room' },
    { src: IMG.chefIngredients, caption: 'Morning prep' },
    { src: IMG.vegFlatLay, caption: 'Market delivery day' },
    { src: IMG.stirringSauce, caption: 'Twelve-hour broth' },
    { src: IMG.peopleRestaurant, caption: 'Friday night service' },
  ],
  contact: {
    address: '214 Alder Street, Portland, OR 97204',
    phone: '+1 (555) 234-8890',
    email: 'hello@cravely.example',
    hours: [
      { days: 'Mon–Thu', time: '11:00 – 22:00' },
      { days: 'Fri–Sat', time: '11:00 – 23:30' },
      { days: 'Sunday', time: '11:00 – 21:30' },
    ],
    note: 'Sample contact details for demonstration. Replace with your own.',
  },
  socials: [
    { name: 'Instagram', href: '#instagram', handle: '@cravely.kitchen' },
    { name: 'TikTok', href: '#tiktok', handle: '@cravely' },
    { name: 'Facebook', href: '#facebook', handle: 'Cravely Kitchen' },
    { name: 'YouTube', href: '#youtube', handle: 'Cravely Kitchen' },
  ],
};

export const DELIVERY_INFO = {
  zones: [
    { name: 'Zone A · City centre', time: '20–30 min', fee: '$3.99 or free over $35' },
    { name: 'Zone B · Inner suburbs', time: '30–40 min', fee: '$3.99 or free over $35' },
    { name: 'Zone C · Outer suburbs', time: '40–55 min', fee: '$6.99 express only' },
  ],
  methods: [
    {
      name: 'Standard delivery',
      eta: '30–40 min',
      fee: '$3.99 · free over $35',
      text: 'Our everyday delivery. Orders are routed to the nearest courier and arrive in insulated bags.',
    },
    {
      name: 'Express delivery',
      eta: '15–20 min',
      fee: '$6.99',
      text: 'Priority courier assigned the moment your order is confirmed. Available for most menu items.',
    },
    {
      name: 'Pickup',
      eta: '10–15 min',
      fee: 'Free',
      text: 'Order ahead and collect from the Cravely counter. Skip the queue with the express pickup shelf.',
    },
  ],
  notes: [
    'Delivery times are estimates and depend on distance, weather and order size.',
    'Large orders (8+ items) may take an additional 10 minutes to prepare.',
    'Allergens: please add a note at checkout if a severe allergy applies to your order.',
    'This page is demonstration content — replace zones, fees and times with your own.',
  ],
};

export const REFUND_POLICY = {
  intro:
    'We want every order to be right. In a live store, the policy below is a starting point you can adapt to your local consumer law.',
  sections: [
    {
      title: 'Missing or incorrect items',
      text: 'Contact us within 24 hours of delivery with your order reference and a photo. We will remake the item, credit your account or refund the item in full.',
    },
    {
      title: 'Cold or damaged food',
      text: 'If your order arrives cold, damaged or spilled, let us know the same day. We will send a replacement or issue a full refund for the affected items.',
    },
    {
      title: 'Late deliveries',
      text: 'If Express delivery arrives more than 20 minutes after the estimated window, we will refund the express fee automatically.',
    },
    {
      title: 'Cancellations',
      text: 'Orders can be cancelled free of charge before the kitchen begins preparation. Once preparation has started, cancellations are refunded at our discretion.',
    },
    {
      title: 'How refunds are issued',
      text: 'Refunds are returned to the original payment method, typically within 3–5 business days depending on your bank.',
    },
  ],
  note: 'Demonstration policy for a frontend template. No real payments or refunds occur in this demo.',
};

export const ALLERGEN_INFO = {
  intro:
    'Every dish on the Cravely menu lists its ingredients and the allergens it contains. Use the dietary filters on the menu page to find dishes that suit you.',
  allergens: [
    { name: 'Gluten', text: 'Found in buns, pizza dough, pasta, breaded items and soy sauce.' },
    { name: 'Dairy', text: 'Found in cheese, cream, butter, yogurt and ice cream.' },
    { name: 'Eggs', text: 'Found in mayonnaise, aioli, fresh pasta, batters and baked goods.' },
    { name: 'Tree nuts', text: 'Found in pesto (pine nuts), some desserts and garnishes.' },
    { name: 'Peanuts', text: 'Not used as an ingredient in the core menu, but traces may occur.' },
    { name: 'Soy', text: 'Found in miso, soy sauce, tofu and some plant-based products.' },
    { name: 'Sesame', text: 'Found in tahini, sushi garnishes and Asian dressings.' },
    { name: 'Fish & shellfish', text: 'Found in sushi, seafood pasta and some sauces.' },
    { name: 'Mustard', text: 'Found in dressings, honey mustard and some sauces.' },
  ],
  crossContamination:
    'Our kitchen handles all of the allergens above. While we take care to prepare allergen-aware orders separately, we cannot guarantee a completely allergen-free environment.',
  note: 'Demonstration content. A live restaurant must publish accurate, legally reviewed allergen information.',
};
