
# Full Storefront Build (Frontend-only)

Extend the current homepage into a real, browseable shop. No backend — cart, wishlist, orders, and auth are simulated in `localStorage` via typed React contexts. All new pages match the existing premium Ayurvedic aesthetic (tokens in `src/styles.css`, Poppins/Inter/Manrope, 16px radius, earthy palette).

## 1. State layer (contexts + localStorage)

Create `src/lib/store/` with:

- `types.ts` — `Product`, `Ingredient`, `CartItem`, `WishlistItem`, `Order`, `User`, `Address`.
- `catalog.ts` — 16 products (2 per Shop-by-Goal category × 8 goals), each with slug, name, category, price, MRP, rating, hero image, gallery (reuse existing product-*.jpg + variants), short + long description, benefits, ingredient slugs, nutrition table, FAQ, "how to use". Ingredients (14) with slug, name, image, benefits, sourcing, uses-in-mixes.
- `CartContext.tsx` — items[{productId, qty}], add/remove/updateQty/clear, subtotal, shipping (free > ₹499), total. Persist to `poushtiq.cart`.
- `WishlistContext.tsx` — Set<productId>, toggle. Persist to `poushtiq.wishlist`.
- `AuthContext.tsx` — mock signup/login/logout, current user, orders[]. Persist to `poushtiq.auth`. Passwords hashed with a trivial obfuscation (clearly labeled as demo, not real security).
- Providers wrapped in `__root.tsx` around `<Outlet />`.

Header cart/wishlist/account icons wired to real counts + dropdowns.

## 2. New routes (file-based)

```
src/routes/
  shop.tsx                       -> /shop  (PLP, all products, filter by goal)
  shop.$category.tsx             -> /shop/kids-growth etc.
  product.$slug.tsx              -> /product/ragi-kids-mix
  ingredients.tsx                -> /ingredients (grid)
  ingredients.$slug.tsx          -> /ingredients/ragi
  quiz.tsx                       -> /quiz (Health Calculator)
  cart.tsx                       -> /cart
  checkout.tsx                   -> /checkout (multi-step)
  order-success.$orderId.tsx     -> /order-success/POU-12345
  account.tsx                    -> /account (layout with tabs: Profile, Orders, Addresses, Wishlist)
  auth.login.tsx                 -> /auth/login
  auth.signup.tsx                -> /auth/signup
  wishlist.tsx                   -> /wishlist
```

Each route file gets its own `head()` with unique title + description + og tags.

## 3. Page details

**PLP `/shop` + `/shop/$category`**: sticky filter rail (goal, price range, dietary tags), sort dropdown (popular/price/rating), 3-column product grid, breadcrumb, hero band per category.

**PDP `/product/$slug`**: 2-col layout — left gallery with thumbnails, right info (badges, rating, price w/ MRP strike, pack size selector, qty stepper, Add to Cart + Wishlist buttons, trust chips), tabs below (Description, Nutrition Facts table, Ingredients w/ links to ingredient pages, How to Use, FAQ, Reviews), "You may also like" 4-card rail.

**Ingredient pages `/ingredients/$slug`**: hero image, benefits chips, sourcing story (farm partner, region), "used in these mixes" grid linking to products.

**Health Calculator `/quiz`**: 5-step Framer Motion stepper — Goal, Age group, Gender, Dietary preference, Activity level. On submit, scores every product against inputs and shows top 3 with reasoning + Add to Cart.

**Cart `/cart`**: line items with image/qty/subtotal, coupon field (accepts `POUSHTIQ10`), order summary card, "Proceed to Checkout" CTA. Empty state.

**Checkout `/checkout`**: 3 accordion steps — Contact (email, phone), Shipping (address form w/ Zod validation), Payment (radio: COD / Card / UPI — all mocked, card fields are display-only). Sticky order summary. On "Place Order": generate `POU-{6-digit}`, push to `auth.orders`, clear cart, navigate to `/order-success/$orderId`.

**Order success**: confetti-free calm success card, order number, itemized summary, delivery ETA, "Continue Shopping" + "View Orders".

**Auth `/auth/login`, `/auth/signup`**: split screen — left form (react-hook-form + Zod), right brand imagery panel. Signup collects name/email/password. Redirects to `?redirect=` param or `/account`. Wishlist/cart survive login (merge guest → user).

**Account `/account`**: sidebar tabs, orders list w/ status pills, address book (CRUD), profile edit, wishlist tab reuses wishlist grid.

**Wishlist `/wishlist`**: grid of saved products, "Move to Cart" per card.

## 4. Header + Footer updates

- Header cart icon opens a slide-over Sheet (`components/ui/sheet`) with mini-cart preview + "View cart" + "Checkout".
- Account icon: dropdown — signed-out shows Login/Signup; signed-in shows Account/Orders/Wishlist/Logout.
- Nav categories become real Links to `/shop/$category`.
- Footer product columns link to real routes.

## 5. Shared components (`src/components/shop/`)

`ProductCard`, `ProductGrid`, `PriceBlock`, `RatingStars`, `QtyStepper`, `Breadcrumb`, `EmptyState`, `MiniCartSheet`, `AccountShell`.

## 6. Technical notes

- No new backend, no Cloud, no payments SDK. A banner on `/checkout` clearly states "Demo checkout — no real payment is taken."
- All prices in ₹, `font-num` for numerics.
- `useServerFn` / server functions not used — everything is client-side.
- Every route sets `head()` with real title/description.
- `errorComponent` + `notFoundComponent` on data-driven routes (`product.$slug`, `ingredients.$slug`, `shop.$category`) throw `notFound()` on unknown slugs.
- Route architecture follows TanStack conventions; no hash anchors for these top-level pages.
- Reuse existing product images; generate 8 extra pouch variants + missing ingredient/goal thumbnails only if slots are empty.

## Out of scope

Real payments, real accounts, real inventory, real reviews submission (reviews are static per-product), blog article pages, admin.

