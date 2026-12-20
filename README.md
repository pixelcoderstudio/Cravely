# CRAVELY — Good Food. Great Mood.

**Premium Food Ordering & Restaurant E-Commerce Website Template**
Designed by **PixelCoderStudio at Megamart**.

CRAVELY is a complete, frontend-only food ordering experience: an editorial homepage, a 70-dish
menu with filters, a Customization Studio, cart, multi-step checkout, order tracking, wishlist,
account area, brand story, food journal and customer support pages.

> **Demonstration template.** There is no backend, no database and no payment gateway. Orders,
> payments, reviews, ratings and delivery times are simulated in the browser. All data is stored
> locally with LocalStorage.

---

## 1. Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + Vite 7 (TypeScript) |
| Styling | Tailwind CSS 4 (design tokens in `src/index.css`) |
| Routing | React Router DOM 7 |
| Animation | Framer Motion (respects `prefers-reduced-motion`) |
| Icons | Lucide React |
| State | React Context API + LocalStorage |
| Data | Predefined JavaScript/TypeScript data in `src/data` |

No database · no backend · no Firebase · no Supabase · no paid APIs · no real payments · no external authentication.

## 2. Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:5173)
npm run dev

# 3. Build for production (outputs dist/index.html)
npm run build

# 4. Preview the production build locally
npm run preview
```

Requirements: Node.js 20.19+ or 22.12+ and npm 9+ (required by Vite 7).

The production build is a **single self-contained file** (`dist/index.html`) thanks to
`vite-plugin-singlefile` — easy to host anywhere.

## 3. Features

- **Homepage** — hero, marquee, quick categories, customer favorites, mood matcher, special offers,
  signature dishes, how it works, why Cravely, reviews and newsletter.
- **Menu** — 70 products in 14 categories, search, category rail, price range, dietary, vegetarian,
  spicy and new-arrival filters, sorting, grid and list views, mobile filter drawer.
- **Product detail** — gallery, ingredients, allergens, spice level, portion, calories, quantity,
  related dishes and an inline Customization Studio.
- **Customization Studio** — burgers, pizzas, drinks and meals with radio/checkbox controls, free
  "remove ingredients" options, dynamic pricing and a live order summary.
- **All-in-one ordering** — delivery location with ETA, Delivery/Pickup switch in the bag, sticky
  "Your order" bar, ⌘K / Ctrl+K search, one-tap first-order coupon (`FIRST20`).
- **Offers** — daily specials, combos, family deals, lunch, weekend and dessert offers plus coupon codes.
- **Cart** — drawer and full page, quantity controls, coupon codes, free-delivery progress, live totals.
- **Checkout** — 5 steps with validation, saved addresses, delivery methods, demo payment and confirmation.
- **Order tracking** — 5 animated stages with demo controls (next stage / auto-simulate / reset).
- **Wishlist, Account, About, Journal (17 articles), Contact, FAQ, Delivery, Refund and Allergen pages.**
- **Search overlay, mega menu, mobile drawer, toast notifications, quick view.**

## 4. Project structure

```
src/
  assets/            # Brand images bundled into the build (hero, combo)
  components/
    cart/            # CartDrawer, CartItemRow, CouponBox, OrderSummary
    checkout/        # CheckoutSteps
    faq/             # FAQAccordion
    food/            # FoodCard, FoodGrid, FoodGallery, FoodDetails, FoodCustomizer,
                     # IngredientSelector, PortionSelector, QuickViewModal, CustomizeModal, WishlistButton
    home/            # HeroSection, CategoryCard, MarqueeBand, Newsletter
    journal/         # ArticleCard
    layout/          # AnnouncementBar, Navbar, MegaMenu, MobileDrawer, LocationModal, Footer, Layout
    menu/            # MenuFilter
    food/            # FoodList (alternate editorial menu view)
    offers/          # OfferCard
    orders/          # OrderTracker, ProgressIndicator
    reviews/         # ReviewCard
    search/          # SearchOverlay
    ui/              # Button, Modal, ToastNotification, EmptyState, Reveal, Stars, …
  context/           # StoreContext (cart, wishlist, orders, profile, toasts, overlays)
  data/              # products, categories, offers, ingredients, reviews, articles, faq, brand, images
  hooks/             # useLocalStorage, useSEO, useLockBody, useFocusTrap
  pages/             # One file per route
  utils/             # pricing rules, currency/format helpers, image helper
  types.ts           # Shared TypeScript types
  App.tsx            # Routes
  main.tsx           # Entry point
```

## 5. Customization guide

### Product data
Edit `src/data/products.ts`. Each product is a plain object:

```ts
{
  name: 'Cravely Smash Burger',
  category: 'burgers',          // must match an id in src/data/categories.ts
  price: 11.9,
  description: 'Short card text…',
  longDescription: 'Product page story…',
  image: IMG.burgerSliced,      // key from src/data/images.ts
  rating: 4.9, reviews: 412, prepTime: 14, calories: 780,
  portion: 'Regular · 2 patties', spice: 0,       // 0–3
  dietary: ['vegetarian'],                        // vegetarian | vegan | gluten-free | dairy-free | nut-free
  ingredients: ['…'], allergens: ['…'],
  badge: 'Bestseller',                            // Bestseller | Popular | New | Chef's Pick | Spicy
  isNew: false, popularity: 100,                  // popularity drives "Most popular" sorting
  customizations: ['burger', 'meal'],             // burger | pizza | drink | meal
}
```
Ids, slugs and galleries are generated automatically.

### Categories, offers, articles, reviews, FAQ, brand copy
- `src/data/categories.ts` — menu categories and the homepage quick categories
- `src/data/offers.ts` — bundles (original price, demo price, included items)
- `src/data/articles.ts` — journal articles
- `src/data/reviews.ts` — sample testimonials (clearly marked as demo)
- `src/data/faq.ts` — FAQ items
- `src/data/brand.ts` — story, philosophy, contact details, delivery/refund/allergen content

### Customization options and pricing rules
- `src/data/ingredients.ts` — every option group (patty, crust, size, toppings…) and its price
- `src/utils/pricing.ts` — delivery fees, free-delivery threshold, tax rate and coupon codes

```ts
export const FREE_DELIVERY_THRESHOLD = 35;
export const DELIVERY_FEES = { standard: 3.99, express: 6.99, pickup: 0 };
export const TAX_RATE = 0.08;
export const COUPONS = [{ code: 'FIRST20', type: 'percent', value: 20, min: 0, description: '20% off' }];
```

### Brand colors and fonts
Colors and fonts are Tailwind theme tokens in `src/index.css`:

```css
@theme {
  --color-cravely: #F36B3F;   /* Cravely Orange */
  --color-charcoal: #252321;  /* Deep Charcoal */
  --color-cream: #FFF8F0;     /* Cream */
  --color-beige: #F2E7D9;     /* Warm Beige */
  --color-basil: #527A52;     /* Fresh Basil */
  --color-butter: #F6CD72;    /* Butter Yellow */
  --font-display: "Outfit", …;
  --font-sans: "Plus Jakarta Sans", …;
}
```
Change a value and every component updates. Fonts are loaded in `index.html` (Google Fonts).

### Replacing images
- All food photography is defined in `src/data/images.ts` (Pexels URLs, free license).
- To use your own photos, either paste a URL or put files in `public/images/…` and reference
  them as `/images/your-photo.jpg`. The `img()` helper in `src/utils/img.ts` optimizes Pexels URLs
  and passes other sources through untouched.
- The two bundled brand images live in `src/assets/` (`hero-burger.webp`, `combo-feast.jpg`) and are
  imported directly, so they are inlined into the single-file build.

## 6. LocalStorage and resetting demo data

Everything is persisted under these keys:

| Key | Purpose |
| --- | --- |
| `cravely.cart.v1` | Shopping bag |
| `cravely.wishlist.v1` | Saved dishes |
| `cravely.orders.v1` | Demo order history |
| `cravely.profile.v1` | Profile, addresses, preferences |
| `cravely.coupon.v1` | Applied coupon |
| `cravely.method.v1` | Selected delivery method |
| `cravely.newsletter.v1` | Newsletter email |
| `cravely.location.v1` | Delivery city and postcode |
| `cravely.menuView.v1` | Grid or list menu layout |
| `cravely.seeded.v1` | Whether the sample order was created |

**Reset:** go to **Account → Preferences → Reset demo data**, or clear site data in your browser.

## 7. Deployment

The build output is a single `dist/index.html`. Because the app uses clean URLs, configure a
single-page-app rewrite so deep links (e.g. `/menu`) resolve to `index.html`.

### Vercel
`vercel.json` is included:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```
1. Push the project to a Git repository.
2. Import it in Vercel — framework preset **Vite**, build command `npm run build`, output `dist`.
3. Deploy.

### Netlify
`netlify.toml` is included (build command, publish directory and SPA redirect).
1. Drag-and-drop the `dist` folder into Netlify Drop, or connect the Git repository.
2. Build command `npm run build`, publish directory `dist`.

### Any static host
Upload `dist/index.html`. If you cannot configure rewrites, the app automatically falls back to
hash routing (`#/menu`) when opened from `file://` or a sandboxed frame.

## 8. Demo limitations

- No real orders, payments, refunds or deliveries are created.
- No authentication: the Account area is a browser-only demonstration.
- Reviews, ratings, delivery times, delivery zones and allergen data are sample content.
- Order tracking is simulated — no GPS, courier or restaurant connection.
- The contact and newsletter forms validate input but do not send anything.

## 9. Image licensing

Food photography is sourced from [Pexels](https://www.pexels.com) under the Pexels License (free
for commercial use, no attribution required). The hero burger and combo images were generated for
this template. Replace all imagery with your own photography before launching a real brand.

## 10. Quality checklist

- [x] Every route renders and all navigation links work
- [x] Search, filters, sorting and quick view
- [x] Customization with dynamic pricing
- [x] Cart calculations, coupons and free-delivery progress
- [x] Wishlist and orders persist in LocalStorage
- [x] Checkout validation and demo confirmation
- [x] Order tracking simulation
- [x] Responsive from 320px to 1440px+
- [x] Unique page titles and meta descriptions, alt text, keyboard navigation, focus states
- [x] Reduced-motion support

## 11. License

Editable license placeholder — replace with your own before distribution.

```
Copyright (c) 2025 PixelCoderStudio at Megamart
All rights reserved. [Choose a license: Regular / Extended / MIT / Custom]
```

---

**CRAVELY — Designed by PixelCoderStudio at Megamart.**
"# Cravely" 
