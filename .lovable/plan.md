# Premium Health Mix Brand — Homepage Build

Build a polished D2C wellness homepage that feels like a premium Ayurvedic brand (not a grocery store), using the exact palette, typography, and section order provided.

## Design foundation

Update `src/styles.css` with the specified tokens:
- `--primary` #3A7D44 (deep green), `--leaf` #5E9C5A, `--turmeric` #D9A441, `--beige` #F6F2E8, `--earth` #6B4F3A, `--background` #FAF9F5, `--foreground` #1D1D1D
- Register earthy gradients (`--gradient-hero`, `--gradient-turmeric`), soft natural shadows, 16px base radius, pill CTA radius
- Load Poppins (headings), Inter (body), Manrope (numerics) via `<link>` tags in `__root.tsx` head; set font-family utilities via `@theme`
- Global `@layer base` for smooth 300ms transitions, container max-width 1440px, 8px spacing rhythm

Update `__root.tsx` head: real title/description/OG ("Poushtiq-style" premium Indian health mix brand), Google Fonts preconnect + stylesheet links.

## Homepage sections (single route: `src/routes/index.tsx`)

Replace placeholder. Compose from small components under `src/components/home/`:

1. `AnnouncementBar` — thin turmeric strip, 3 rotating trust items
2. `Header` — sticky, glass blur on scroll, logo + primary nav (Shop, Health Mix, Kids, Women's Health, Diabetic, Recipes, Blog, About) + search/wishlist/account/cart icons
3. `Hero` — split layout, left headline "Healthy Living Starts With Every Spoon" + dual CTAs, right hero pouch image with floating ingredient chips (ragi, almond, dates, cardamom, dry ginger, cashew), leaf pattern background, soft farm gradient
4. `ShopByGoal` — 8 circular cards (Weight Gain, Kids Growth, Immunity, Pregnancy, Diabetes Care, Protein, Women's Health, Senior Nutrition) with hover lift
5. `BestSellers` — 4 large product cards (image, rating, name, benefits chips, ₹ price, Add to Cart, quick-view/wishlist icons); 24px radius, organic + best-seller badges
6. `WhyChooseUs` — 4 feature cards (100% Natural, No Artificial Sugar, Stone Ground, Traditional Recipe) with outline icons
7. `IngredientShowcase` — horizontal scroll carousel of 10 ingredient cards (Ragi, Foxtail Millet, Almond, Dates, Cardamom, Dry Ginger, Cashew, Palm Jaggery, Horse Gram, Green Gram)
8. `NutritionComparison` — two-column comparison table (Our Mix vs Commercial Powder) with checkmarks
9. `HowToPrepare` — 3-step illustrated flow (Add 2 tbsp → Mix milk/water → Enjoy)
10. `Testimonials` — 3 large review cards with customer photo, 5 stars, quote, name, location
11. `Recipes` — 6-card grid (Dosa, Porridge, Smoothie, Laddu, Pancake, Energy Balls)
12. `BrandStory` — split layout, farmer image left, "Rooted in Tradition — Since 1998" copy right
13. `Blog` — 4 article previews
14. `InstagramGallery` — 6-image grid with hover overlay
15. `Newsletter` — full-width earthy gradient band with email capture
16. `Footer` — 5 link columns + payment badges + certificates strip

## Motion

Use `framer-motion` (already available) for: floating hero ingredient chips (gentle y-loop), scroll-reveal fade-ups on sections, card hover lift, ingredient carousel slide-in. Keep 300ms easings.

## Imagery

Generate premium food/farm photography with `imagegen` (standard quality) into `src/assets/`:
- Hero pouch on organic backdrop
- 8 goal circle thumbnails (small)
- 4 best-seller pouches
- 10 ingredient close-ups
- Farmer/village brand story image
- 6 recipe dish photos
- 6 instagram lifestyle squares

Batch generation to keep it manageable; use `fast` tier for thumbnails, `standard` for hero and story.

## Technical notes

- All colors via CSS tokens; no hardcoded hex in components
- Product/ingredient data as typed arrays in `src/lib/home-data.ts`
- Reuse shadcn `Button`, `Card`, `Badge`, `Carousel` where they fit; restyle with `cva` variants for the premium pill/rounded look
- No backend; static content only (matches "UI change" scope)
- Route file only in `src/routes/index.tsx`; head() stays on `__root.tsx` (home inherits)

## Out of scope (this pass)

Product detail page, cart logic, auth, blog article pages, ingredient detail pages, health calculator. Homepage-only build — deeper pages can follow.