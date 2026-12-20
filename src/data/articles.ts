import type { Article, ArticleCategory } from '../types';
import { IMG } from './images';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Food Inspiration',
  'Cooking Tips',
  'Healthy Eating',
  'Restaurant Stories',
  'Food Trends',
  'Recipes',
];

/** Sample editorial content written for the CRAVELY template. */
export const ARTICLES: Article[] = [
  {
    id: 'a01',
    slug: 'smash-burger-explained',
    title: 'The Smash Burger, Explained: Why Thin Patties Win',
    excerpt:
      'Pressing a patty flat on hot steel is not a shortcut — it is a technique. Here is what happens in the pan, and how to do it at home.',
    category: 'Cooking Tips',
    image: IMG.burgerSliced,
    author: 'Chef Elena Vance',
    date: '2025-02-18',
    readTime: '5 min read',
    featured: true,
    sections: [
      {
        heading: 'What smashing actually does',
        body: [
          'When a ball of minced beef hits a hot surface and is pressed flat, two things happen at once. The patty becomes thin, so it cooks in under a minute, and the meat makes far more contact with the pan, creating a deep brown crust.',
          'That crust is the Maillard reaction — the same chemistry that makes toast, seared steak and roasted coffee taste good. More surface contact means more crust, and more crust means more flavor in every bite.',
        ],
      },
      {
        heading: 'The rules that matter',
        body: [
          'Use beef with at least 20% fat, loosely packed into balls — never compact them into tight patties. The pan should be nearly smoking. Smash hard in the first ten seconds, then leave the patty alone until the edges turn lace-like and crisp.',
          'Season only after the smash, and add cheese in the last twenty seconds so it melts without steaming the crust. Serve immediately on a toasted bun.',
        ],
      },
    ],
    takeaway: 'Loose meat, a very hot pan, one confident press and no moving. That is the whole technique.',
  },
  {
    id: 'a02',
    slug: 'five-pantry-sauces',
    title: 'Five Pantry Sauces That Rescue Any Weeknight Dinner',
    excerpt:
      'A jar of something bright or rich turns plain protein and vegetables into a meal. These five take minutes and keep for weeks.',
    category: 'Cooking Tips',
    image: IMG.spices,
    author: 'Marcus Okafor',
    date: '2025-02-11',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Bright, creamy and spicy',
        body: [
          'Start with a garlic aioli: whisk egg yolk, mustard, grated garlic and lemon juice, then stream in neutral oil. It upgrades sandwiches, fries and roasted vegetables in seconds.',
          'Next, a chipotle mayo — aioli with a spoonful of minced chipotle in adobo. Smoky, tangy and hot enough to wake up a bowl of rice.',
        ],
      },
      {
        heading: 'Savory and herby',
        body: [
          'A quick chimichurri of parsley, garlic, red wine vinegar, chili flakes and olive oil is the fastest way to make grilled vegetables taste deliberate. Basil pesto does the same job with a different mood.',
          'Finally, keep a jar of chili crisp and a bottle of toasted sesame oil. A spoonful of either at the end of cooking adds texture and aroma that taste like effort.',
        ],
      },
    ],
    takeaway: 'Two sauces you make, two you buy, one you whisk. Dinner is never more than twenty minutes away.',
  },
  {
    id: 'a03',
    slug: 'build-a-better-bowl',
    title: 'How to Build a Better Bowl: The Cravely Formula',
    excerpt:
      'A good bowl is not a salad in disguise. It is a balance of base, protein, crunch, fat and acid — and it follows a simple ratio.',
    category: 'Healthy Eating',
    image: IMG.bowlQuinoa,
    author: 'Nadia Lindqvist',
    date: '2025-02-04',
    readTime: '6 min read',
    sections: [
      {
        heading: 'Start with the base',
        body: [
          'Half the bowl should be plants: a grain for staying power (quinoa, brown rice, farro) and a generous handful of greens. Warm grains with cold greens gives a bowl contrast in temperature as well as texture.',
          'Do not be shy with volume. A bowl that looks abundant is a bowl you actually want to eat.',
        ],
      },
      {
        heading: 'Layer the rest',
        body: [
          'Add a palm-sized portion of protein, two or three colorful vegetables, and something crunchy — toasted seeds, nuts or crispy chickpeas. Then finish with a fat and an acid: tahini and lemon, olive oil and vinegar, or yogurt and lime.',
          'That final hit of acid is what most homemade bowls are missing. Taste, then add a little more.',
        ],
      },
    ],
    takeaway: 'Base + protein + color + crunch + dressing. Miss the acid and the bowl falls flat.',
  },
  {
    id: 'a04',
    slug: 'inside-our-48-hour-brioche',
    title: 'Inside Our 48-Hour Brioche Buns',
    excerpt:
      'Two days before a burger reaches your table, the flour, butter and eggs are already mixing. Our head baker explains why patience makes a better bun.',
    category: 'Restaurant Stories',
    image: IMG.bakeryCakes,
    author: 'Tomas Ferreira',
    date: '2025-01-28',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Why two days',
        body: [
          'A long, cold fermentation gives yeast time to develop flavor compounds slowly, while the butter and eggs create a tender, rich crumb. The result is a bun that is soft but sturdy — it soaks up sauce without falling apart.',
          'We shape the dough on day one, let it rest overnight, then proof and bake on day two. The kitchen smells like warm butter at 4am, and nobody complains.',
        ],
      },
      {
        heading: 'The details we fuss over',
        body: [
          'We weigh every bun so they bake evenly, brush them with egg wash for shine, and toast them to order just before service. That last step matters more than most people think: a toasted bun keeps its structure and adds a little crunch.',
        ],
      },
    ],
    takeaway: 'A great burger is at least 40% bun. Give the bread the time it deserves.',
  },
  {
    id: 'a05',
    slug: 'slow-rise-of-hot-honey',
    title: 'The Slow Rise of Hot Honey — And Why We Are Not Done',
    excerpt:
      'Sweet heat has been on restaurant menus for a decade, but the best versions are getting more nuanced. Here is where it goes next.',
    category: 'Food Trends',
    image: IMG.pizzaPepperoniPull,
    author: 'Marcus Okafor',
    date: '2025-01-21',
    readTime: '4 min read',
    sections: [
      {
        heading: 'From pizza to everything',
        body: [
          'Hot honey started as a pizza topping, then moved to fried chicken, cheese boards, ice cream and cocktails. The appeal is obvious: it is a two-note flavor that makes everything else taste more like itself.',
          'The versions worth keeping are the ones with real chili character — fruity habanero, smoky chipotle, bright jalapeño — rather than generic heat.',
        ],
      },
      {
        heading: 'What is next',
        body: [
          'Expect more regional honeys, more infusions with herbs and citrus peel, and more savory applications. A drizzle over roasted vegetables or a sharp cheddar is as good as it sounds.',
        ],
      },
    ],
    takeaway: 'Look for the chili, not just the heat. The best hot honeys taste like a place.',
  },
  {
    id: 'a06',
    slug: 'neapolitan-vs-roman-pizza',
    title: "Neapolitan vs. Roman Pizza: A Crust Lover's Guide",
    excerpt:
      'Soft and blistered or crisp and airy? Two Italian traditions, two very different eating experiences — and neither is wrong.',
    category: 'Food Inspiration',
    image: IMG.pizzaiolo,
    author: 'Chef Elena Vance',
    date: '2025-01-14',
    readTime: '6 min read',
    sections: [
      {
        heading: 'Neapolitan: soft, blistered, foldable',
        body: [
          'Neapolitan pizza is baked at very high heat for around ninety seconds. The centre stays soft and the edge puffs into a blistered cornicione. It is eaten with a knife and fork, or folded.',
          'The dough is simple — flour, water, yeast, salt — and the toppings are restrained so the crust can shine.',
        ],
      },
      {
        heading: 'Roman: thin, crisp, generous',
        body: [
          'Roman pizza is rolled thin and baked until crisp, then topped more generously. It is the pizza you can hold in one hand, and it holds up to heartier ingredients.',
          'At Cravely we sit somewhere between the two: a 48-hour ferment, a stone deck oven and a crust with chew and crunch in equal measure.',
        ],
      },
    ],
    takeaway: 'Soft or crisp is a mood, not a loyalty. Order the one that matches the day you are having.',
  },
  {
    id: 'a07',
    slug: 'crispy-tofu-playbook',
    title: 'Crispy Tofu, Properly: A Beginner’s Playbook',
    excerpt:
      'Tofu gets a bad reputation from bad cooking. Press it, coat it, crisp it — and it becomes the best thing in the bowl.',
    category: 'Recipes',
    image: IMG.stirFryNoodles,
    author: 'Nadia Lindqvist',
    date: '2025-01-07',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Press, then coat',
        body: [
          'Wrap firm tofu in a clean towel and press it under a heavy pan for twenty minutes. Removing water is the single step that separates soggy tofu from crisp tofu.',
          'Toss the cubes in a tablespoon of cornstarch and a pinch of salt. Cornstarch dries the surface so it can brown.',
        ],
      },
      {
        heading: 'High heat, then sauce',
        body: [
          'Pan-fry in a hot skillet with a little oil, turning only when the underside releases easily. Once golden, add your sauce off the heat so the coating stays crisp.',
          'Serve over rice with scallions, sesame and something pickled.',
        ],
      },
    ],
    takeaway: 'Press it, dust it, leave it alone. Crisp tofu is mostly patience.',
  },
  {
    id: 'a08',
    slug: 'one-family-farm-tomatoes',
    title: 'Why We Source Tomatoes from One Family Farm',
    excerpt:
      'A single relationship beats a long list of suppliers. Our produce partner explains what changes when a restaurant commits to a farm.',
    category: 'Restaurant Stories',
    image: IMG.tomatoesGreen,
    author: 'Tomas Ferreira',
    date: '2024-12-17',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Picked for flavor, not for shipping',
        body: [
          'Supermarket tomatoes are bred to survive transport. Ours are picked ripe and delivered the next morning, which is why they taste like tomatoes.',
          'We plan the menu around what is ready: in late summer that means tomato-heavy specials, and in winter we lean on roots, brassicas and preserved produce.',
        ],
      },
      {
        heading: 'A relationship, not a transaction',
        body: [
          'Knowing the grower means we can ask for specific varieties, agree on fair prices ahead of time and waste less. The farm knows exactly how much to plant because we commit early.',
        ],
      },
    ],
    takeaway: 'Better ingredients come from fewer, deeper relationships.',
  },
  {
    id: 'a09',
    slug: 'non-alcoholic-drinks-boom',
    title: 'The Non-Alcoholic Drinks Boom Is Actually Fun',
    excerpt:
      'Bitter, botanical and complex — alcohol-free drinks have grown up. Here is how to build one at home without a mocktail kit.',
    category: 'Food Trends',
    image: IMG.citrusCocktail,
    author: 'Marcus Okafor',
    date: '2024-12-10',
    readTime: '4 min read',
    sections: [
      {
        heading: 'The secret is bitterness',
        body: [
          'Most homemade alcohol-free drinks fail because they are simply sweet. Complexity comes from bitterness and tannin: grapefruit peel, tonic water, cold-brewed tea, or a splash of verjus.',
          'Add acid for brightness and a pinch of salt to make the flavors pop.',
        ],
      },
      {
        heading: 'Three combinations to try',
        body: [
          'Grapefruit juice, tonic and rosemary. Cold-brewed oolong with orange peel and a little honey. Or cucumber, lime, mint and sparkling water with a pinch of salt.',
          'Serve in a proper glass with ice and a garnish — the ritual matters as much as the recipe.',
        ],
      },
    ],
    takeaway: 'Bitter + acid + fizz. That is the whole formula for a grown-up alcohol-free drink.',
  },
  {
    id: 'a10',
    slug: 'ten-minute-pickled-onions',
    title: 'Ten-Minute Pickled Onions (and Six Ways to Use Them)',
    excerpt:
      'One jar, ten minutes, and a week of brighter meals. This is the single most useful thing in our test kitchen.',
    category: 'Recipes',
    image: IMG.slicedVeg,
    author: 'Nadia Lindqvist',
    date: '2024-12-03',
    readTime: '3 min read',
    sections: [
      {
        heading: 'The method',
        body: [
          'Slice one red onion thinly. Warm half a cup of vinegar with a tablespoon of sugar, a teaspoon of salt and a few peppercorns until dissolved, then pour it over the onions. They are ready in ten minutes and keep for two weeks in the fridge.',
          'Add a bay leaf, a strip of orange peel or a pinch of chili flakes to change the mood.',
        ],
      },
      {
        heading: 'Six ways to use them',
        body: [
          'On tacos and burritos. In a grilled cheese. Over a grain bowl. Alongside any curry. On a burger. Or straight from the jar, standing at the fridge, which we do not recommend but understand.',
        ],
      },
    ],
    takeaway: 'Keep a jar in the fridge and every meal gets a little brighter.',
  },
  {
    id: 'a11',
    slug: 'eating-well-on-a-busy-week',
    title: 'Eating Well on a Busy Week: Five Habits That Stick',
    excerpt:
      'No meal plans, no weighing food. Just five small habits that make the week easier and the food better.',
    category: 'Healthy Eating',
    image: IMG.bowlProtein,
    author: 'Nadia Lindqvist',
    date: '2024-11-26',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Set the defaults',
        body: [
          'Decide once what a good breakfast and lunch look like, then repeat them. A bowl with protein, or a sandwich with a side of vegetables, takes the decision fatigue out of midday.',
          'Keep the building blocks in the house: grains, eggs, greens, yogurt, frozen vegetables and one sauce you love.',
        ],
      },
      {
        heading: 'Aim for consistency, not perfection',
        body: [
          'Add a vegetable to one meal rather than redesigning your diet. Drink water before coffee. Order the side salad instead of fries twice a week.',
          'The best eating pattern is the one you can keep going for a year, not the one you can follow for a week.',
        ],
      },
    ],
    takeaway: 'Repeat good defaults. Perfection is not required.',
  },
  {
    id: 'a12',
    slug: 'short-history-ice-cream-sundae',
    title: 'A Short History of the Ice Cream Sundae',
    excerpt:
      'A happy accident, a blue law and a lot of soda fountain rivalry. The sundae has a better origin story than most desserts.',
    category: 'Food Inspiration',
    image: IMG.iceCreamNuts,
    author: 'Marcus Okafor',
    date: '2024-11-19',
    readTime: '4 min read',
    sections: [
      {
        heading: 'A Sunday with no soda',
        body: [
          'The most popular story credits a late nineteenth-century soda fountain in Illinois, where a ban on selling carbonated drinks on Sundays led a pharmacist to serve ice cream with syrup instead — the “Sunday soda”, later spelled “sundae”.',
          'Other towns claim the invention too, which is exactly the kind of rivalry dessert deserves.',
        ],
      },
      {
        heading: 'Why it endures',
        body: [
          'A sundae is a canvas. Hot fudge, caramel, fruit, nuts, whipped cream — it is the most forgiving dessert there is, and it always feels like a celebration.',
        ],
      },
    ],
    takeaway: 'The best desserts are the ones you can make your own.',
  },
  {
    id: 'a13',
    slug: 'how-our-kitchen-preps-300-orders',
    title: 'How Our Kitchen Preps 300 Orders a Day',
    excerpt:
      'Mise en place, a tight line and a two-minute ticket target. A behind-the-scenes look at a Friday service.',
    category: 'Restaurant Stories',
    image: IMG.chefsTeam,
    author: 'Tomas Ferreira',
    date: '2024-11-12',
    readTime: '6 min read',
    sections: [
      {
        heading: 'The morning',
        body: [
          'Prep starts at six. Vegetables are cut, sauces are made, doughs are stretched and proteins are portioned. By ten, every station has the exact number of portions it needs for the day, labelled and within reach.',
          'The goal is that nobody has to search for anything during service. A line cook should be able to plate a burger in thirty seconds without taking a step.',
        ],
      },
      {
        heading: 'The rush',
        body: [
          'At 7pm, tickets arrive every few seconds. The expeditor calls each order, checks every plate and makes the final call on quality. Our target is two minutes from ticket to pass.',
          'When it goes wrong — and it does — the team communicates, fixes it and moves on. Calm is a skill you practise.',
        ],
      },
    ],
    takeaway: 'Speed on the line is a by-product of preparation, not effort.',
  },
  {
    id: 'a14',
    slug: 'ramen-broth-101',
    title: 'Ramen Broth 101: The Difference Is in the Simmer',
    excerpt:
      'Tonkotsu, shoyu, miso — three broths, three techniques. Here is what makes each one work.',
    category: 'Cooking Tips',
    image: IMG.ramenTraditional,
    author: 'Chef Elena Vance',
    date: '2024-11-05',
    readTime: '7 min read',
    sections: [
      {
        heading: 'Tonkotsu: the long simmer',
        body: [
          'Tonkotsu is made by boiling pork bones at a rolling boil for many hours. The agitation emulsifies fat and collagen into the broth, turning it opaque, creamy and rich.',
          'It is the most demanding of the three and the most rewarding. Twelve hours is our minimum.',
        ],
      },
      {
        heading: 'Shoyu and miso: the quick broths',
        body: [
          'Shoyu and miso broths start with a clear chicken or seafood stock, simmered gently, then seasoned with soy sauce or miso paste at the end. They are lighter, cleaner and faster — but no less careful.',
          'The tare (seasoning) is added to the bowl first, then the broth, then the noodles. Order matters.',
        ],
      },
    ],
    takeaway: 'Boil for richness, simmer for clarity, season at the end.',
  },
  {
    id: 'a15',
    slug: 'global-pantry-seven-ingredients',
    title: 'The Global Pantry: Seven Ingredients We Are Cooking With',
    excerpt:
      'From gochujang to tahini, these are the jars and tins that quietly make our menu more interesting.',
    category: 'Food Trends',
    image: IMG.vegDark,
    author: 'Marcus Okafor',
    date: '2024-10-29',
    readTime: '5 min read',
    sections: [
      {
        heading: 'The savory ones',
        body: [
          'Gochujang brings sweet heat and depth to glazes. White miso adds umami to everything from dressings to caramel. Tahini turns a squeeze of lemon into a complete sauce.',
          'Together they are the reason our bowls and salads never taste like “healthy food”.',
        ],
      },
      {
        heading: 'The bright ones',
        body: [
          'Yuzu kosho, preserved lemon and pickled jalapeños are our secret weapons. A tiny amount at the end of cooking lifts a whole dish.',
          'Keep them next to the salt and use them like a finishing touch.',
        ],
      },
    ],
    takeaway: 'A small jar of something fermented or pickled can change how you cook.',
  },
  {
    id: 'a16',
    slug: 'homemade-lemonade-three-ways',
    title: 'Homemade Lemonade, Three Ways',
    excerpt:
      'The base takes five minutes. From there, mint, raspberry or a salty twist are one step away.',
    category: 'Recipes',
    image: IMG.lemonadeMint,
    author: 'Nadia Lindqvist',
    date: '2024-10-22',
    readTime: '3 min read',
    sections: [
      {
        heading: 'The base',
        body: [
          'Juice six lemons, add three quarters of a cup of sugar and six cups of cold water, and stir until the sugar dissolves. Taste and adjust — more lemon for tartness, more sugar for sweetness.',
          'A pinch of salt makes the lemon taste more like itself. Try it before you add more sugar.',
        ],
      },
      {
        heading: 'Three variations',
        body: [
          'Mint: muddle a handful of mint leaves in the pitcher. Raspberry: blend a cup of raspberries and strain. Salty: add a quarter teaspoon of flaky salt and a splash of sparkling water.',
        ],
      },
    ],
    takeaway: 'Lemon, sugar, water, salt. Everything else is a variation.',
  },
  {
    id: 'a17',
    slug: 'comfort-food-map',
    title: 'The Comfort Food Map: What the World Eats When It Rains',
    excerpt:
      'From ramen to stew to grilled cheese, comfort food is universal — and every version says something about home.',
    category: 'Food Inspiration',
    image: IMG.ramenChicken,
    author: 'Chef Elena Vance',
    date: '2024-10-15',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Broth, bread and cheese',
        body: [
          'Almost every comfort dish is one of three things: a long-simmered broth, a carbohydrate with cheese, or a stew that has been cooking since morning. The pattern is the same everywhere — slow, warm and generous.',
          'In Japan it is ramen; in Italy, a bowl of pasta with ragù; in the American South, chicken and dumplings.',
        ],
      },
      {
        heading: 'Why we crave it',
        body: [
          'Comfort food works because it is predictable. You know exactly what it will taste like, and it asks nothing of you. That is a kind of care, and it is why we keep a grilled cheese on the menu all year.',
        ],
      },
    ],
    takeaway: 'Comfort food is memory you can eat. Make more of it.',
  },
];

export const getArticleBySlug = (slug: string): Article | undefined =>
  ARTICLES.find((article) => article.slug === slug);

export const FEATURED_ARTICLE = ARTICLES.find((article) => article.featured) ?? ARTICLES[0];

export const getRelatedArticles = (article: Article, count = 3): Article[] =>
  ARTICLES.filter((item) => item.id !== article.id)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, count);
