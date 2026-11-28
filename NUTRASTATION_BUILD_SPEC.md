# NutraStation Storefront — Build Spec for Antigravity

> **For the Antigravity agent:** this file is the single source of truth. Build the site exactly as described, in the order given in **§13 Build plan**. Do not invent prices, products, reviews or claims that are not in this file. Where something is a placeholder it is marked `[PLACEHOLDER]`. When unsure, prefer the simpler option and leave a `TODO:` comment.

---

## 0. Project summary

| | |
|---|---|
| Brand | **NutraStation**, a Pakistani organic skincare and superfood brand |
| Site type | Shopify-style (Dawn-like) storefront, built custom |
| Currency | PKR, written as `Rs 1,999` (no decimals, comma thousands) |
| Locale | `en-PK`, mobile-first (most traffic is phones in Pakistan) |
| Payment | **Cash on Delivery only** at launch. Card, JazzCash/Easypaisa and Bank transfer are shown as **"Coming soon"** (disabled). |
| Support | WhatsApp (floating button + footer + checkout) |
| Offers | Free delivery on orders **≥ Rs 1,999** · **Buy 4, get 1 free** (on single products) · Combos at Rs 1,999 |
| Design reference | simplynootropics.com (layout, type, outlines, slider, benefit pills) in NutraStation's green theme |
| Repo | GitHub, deployed on Vercel |

---

## 1. Tech stack (do not change)

- **Next.js 15** (App Router, TypeScript, Server Components by default)
- **Tailwind CSS v4** + **shadcn/ui** (for admin and form primitives)
- **Supabase** (free plan): Postgres, Auth (admin only), Storage (product images)
- **Vercel** hosting (free plan)
- `next/font/google` for **Figtree**
- `zod` for validation, `react-hook-form` for checkout and admin forms
- Cart state: `zustand` with `persist` (localStorage key `ns-cart`)
- Carousel: `embla-carousel-react` (shadcn Carousel uses it)
- Icons: `lucide-react` for UI icons; custom SVGs (provided) for the 5 benefit badges
- No paid services. No Stripe at launch.

### Environment variables (`.env.local`, and in Vercel)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # server only, never exposed to the client
NEXT_PUBLIC_WHATSAPP_NUMBER=923000000000   # [PLACEHOLDER] real number, digits only
NEXT_PUBLIC_SITE_URL=https://nutrastation.co
ADMIN_EMAILS=owner@example.com      # [PLACEHOLDER] comma separated
```

---

## 2. Repository and folder structure

```
nutrastation/
├─ app/
│  ├─ (store)/
│  │  ├─ layout.tsx               # AnnouncementBar + Header + Footer + WhatsAppFab + CartDrawer
│  │  ├─ page.tsx                 # Home
│  │  ├─ collections/[slug]/page.tsx   # all | nutraglow | nutrahealth | nutracare | combos
│  │  ├─ products/[slug]/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  └─ policies/[slug]/page.tsx      # shipping | refund | privacy | terms
│  ├─ checkout/
│  │  ├─ layout.tsx               # minimal header (logo + cart icon), Footer
│  │  ├─ page.tsx
│  │  └─ thank-you/[orderNumber]/page.tsx
│  ├─ admin/                      # shadcn dashboard, protected
│  │  ├─ layout.tsx
│  │  ├─ page.tsx                 # overview: today's orders, revenue, pending COD
│  │  ├─ products/ (list, new, [id])
│  │  ├─ categories/
│  │  └─ orders/ (list, [id])
│  ├─ api/orders/route.ts         # POST create order (server-side price calc)
│  ├─ globals.css
│  └─ layout.tsx                  # <html lang="en">, Figtree font
├─ components/
│  ├─ store/  (AnnouncementBar, Header, MobileNav, HeroSlider, BenefitPills, ProductCard,
│  │          ProductGrid, CategoryTabs, CollectionTiles, ReviewsSection, ComboCard,
│  │          ReelsRail, WhyBlocks, ConcernChips, Newsletter, Footer, WhatsAppFab,
│  │          CartDrawer, QtyStepper, PriceTag, Badge, Breadcrumbs)
│  ├─ checkout/ (CheckoutForm, PaymentOptions, OrderSummary, MobileSummaryToggle)
│  ├─ admin/
│  └─ ui/      # shadcn generated
├─ lib/
│  ├─ supabase/ (client.ts, server.ts, admin.ts)
│  ├─ pricing.ts                  # buy-4-get-1, free delivery, totals (pure functions + tests)
│  ├─ format.ts                   # formatPKR()
│  ├─ cart-store.ts               # zustand
│  └─ validators.ts               # zod schemas (PK phone, address)
├─ public/
│  ├─ brand/ logo-dark.svg, logo-light.svg
│  ├─ icons/ vegan.svg, cruelty-free.svg, natural-ingredients.svg, non-gmo.svg, organic.svg
│  ├─ hero/ slide-1-nutraglow.jpg, slide-2-nutrahealth.jpg, slide-3-combos.jpg
│  └─ products/ *.jpg   (used only for the seed; production images live in Supabase Storage)
├─ supabase/
│  ├─ migrations/0001_init.sql
│  └─ seed.sql
├─ tests/pricing.test.ts
└─ README.md
```

**Assets:** unzip `nutrastation-assets.zip` (provided with this file) into `/public` so the paths above match.

---

## 3. Design system

### 3.1 Colour tokens

Put these in `app/globals.css` as CSS variables and expose them to Tailwind (`@theme`).

| Token | Hex | Use |
|---|---|---|
| `--ns-green` | `#1E7D4F` | Primary: buttons, announcement bar, footer bg, active tabs, badges, cart count, icon circles, links on hover |
| `--ns-green-hover` | `#17603D` | Hover / pressed state of primary |
| `--ns-green-50` | `#EFF9F4` | Light bands, benefit pill bg, product tags bg, checkout summary panel |
| `--ns-green-100` | `#DAF0E5` | Light borders on green surfaces, dividers in green areas |
| `--ns-green-200` | `#CFE6D6` | Input/stepper borders |
| `--ns-hero-center` | `#F4FCF7` | Hero radial gradient centre |
| `--ns-hero-edge` | `#C9E9D6` | Hero radial gradient edge |
| `--ns-ink` | `#1D1E17` | Body text and headings (matches logo) |
| `--ns-muted` | `#5C5C5C` | Secondary text |
| `--ns-muted-2` | `rgba(29,30,23,.72)` | Card sub-lines |
| `--ns-line` | `#DFDFDF` | **Card and component outlines (1.5px)** |
| `--ns-surface` | `#FFFFFF` | Page and product image backgrounds |
| `--ns-section-soft` | `#FBFBFB` | Reviews section background |
| `--ns-star` | `#F2A900` | Review stars only |
| `--ns-whatsapp` | `#25D366` | WhatsApp floating button and express checkout button only |

**Rules**
- The site is **white + green**. The **only** other colour comes from product packaging photos and the gold stars.
- **Product images always sit on pure white** (`#FFFFFF`).
- White text on `--ns-green` passes WCAG AA (≈5.1:1). Never put white text on `--ns-green-50/100`.

### 3.2 Typography

- **One family: Figtree** (Google Fonts) weights 400, 500, 600, 700, 800, 900. (Stand-in for Sofia Pro used by the reference site.)
- Headings use **weight 900**, `letter-spacing: -0.015em`, `line-height: 1.2`. `text-wrap: balance`.

| Role | Size (desktop → mobile) | Weight | Line height |
|---|---|---|---|
| Hero title (h1) | `clamp(40px, 5vw, 72px)` | 900 | 1.05 |
| Hero subtitle | `clamp(18px, 1.8vw, 26px)` | 400 | 1.4 |
| Section title (h2) | `clamp(28px, 2.6vw, 38px)` | 900 | 1.2 |
| Page title (collection h1) | `clamp(32px, 3.4vw, 46px)` | 900 | 1.2 |
| Product page title | `clamp(30px, 2.8vw, 40px)` | 900 | 1.2 |
| Card title | 20px (17px < 640px) | 900 | 1.3 |
| Section intro / description | 18px | 400 | 1.5 |
| Body | 16px | 400 | 1.6 |
| Card sub-line | 13.5px, colour `--ns-muted-2` | 400 | 1.5 |
| Price | 18px | 600 | — |
| Compare-at price | 14px, `rgba(29,30,23,.5)`, strikethrough | 400 | — |
| Small labels ("Helps with:", eyebrows) | 14px | 600 | — |
| Tags / badges | 12.5px | 400–500 | — |
| Announcement bar | 14px | 600 | — |
| Buttons | 17px (hero 19px) | 500 | — |

No uppercase letter-spaced eyebrows. Labels are sentence case, weight 600.

### 3.3 Shape, outlines, spacing

| Token | Value |
|---|---|
| `--ns-radius-card` | **30px** (product cards, combo cards, reels, review cards, why blocks, collection tiles, gallery image) |
| `--ns-radius-panel` | 20px (inner labels, offer box, cart thumbnails 14px) |
| `--ns-radius-input` | 12px |
| `--ns-radius-pill` | 999px (buttons, tabs, chips, badges, benefit pills) |
| Outline | **1.5px solid `--ns-line`** on every card, chip, pill, tile and panel |
| Button outline | 1.5px solid `--ns-green` |
| Container | `max-width: 1320px; padding-inline: 40px` (18px < 640px) |
| Section spacing | 96px top on desktop (64px tablet, 56px mobile) |
| Grid gaps | product grid `28px 20px` (12px < 640px) |
| Shadows | Only on hover of product cards: `0 10px 30px rgba(29,30,23,.08)` and on WhatsApp FAB |
| Touch targets | ≥ 44px |

### 3.4 Breakpoints

- `≥ 1100px` desktop: 4-col product grid, full nav.
- `640–1099px` tablet: 2-col grid, nav collapses to burger.
- `< 640px` phone: 2-col grid with tighter gaps, footer single column, hero text stacks over a white fade, hero arrows hidden, reels rail shows ~1.6 cards.

---

## 4. Core components

### Buttons
- **Primary**: bg `--ns-green`, white text, 1.5px border same colour, pill, min-height 50px (hero 58px), padding `0 30px`. Hover bg `--ns-green-hover`.
- **Secondary / ghost**: white bg, ink text, 1.5px `--ns-green` border. Hover fills green with white text.
- **Icon button**: 44px circle, transparent; hover bg `--ns-green-50`.
- **Slider arrow** (hero and reels): 60px white circle, 1.5px `--ns-green` border, green chevron icon (11×18 SVG below, stroke 2.5, `currentColor`). Hover: green fill, white chevron.

```html
<!-- prev --> <svg width="11" height="18" viewBox="0 0 11 18" fill="none"><path d="M10 17L2 9.4L10 1.8" stroke="currentColor" stroke-width="2.5"/></svg>
<!-- next --> <svg width="11" height="18" viewBox="0 0 11 18" fill="none"><path d="M1 17L9 9.4L1 1.8" stroke="currentColor" stroke-width="2.5"/></svg>
```

### Announcement bar
Full width, bg `--ns-green`, white 14px/600, centred: `Free delivery on orders above Rs 1,999 · Buy 4 products, get 1 free · Cash on Delivery across Pakistan`. On phones show only the first message (rotate the three every 4s, respect `prefers-reduced-motion`).

### Header (sticky, white 96% + backdrop blur, 1px bottom border `--ns-green-100`)
Height 80px (64px mobile). Left: logo (`logo-dark.svg`, 172px wide). Nav: **Shop all · NutraGlow · NutraHealth · NutraCare · Combos · About · Contact** (15px). Right: ghost pill "WhatsApp us" (hidden < 640px), Search, Account (hidden < 1100px), Cart with count badge (green circle, 11px white). Active nav item gets a 1px ink underline. < 1100px: burger opens a full-width sheet with the same links.

### Hero slider (full-bleed)
- Height `clamp(480px, 44vw, 660px)`, edge to edge, no radius.
- Each slide = background image (`/public/hero/*.jpg`, `object-fit: cover`, `object-position: 70% 50%`) whose background is a **green radial gradient** (centre `#F4FCF7` behind products → edge `#C9E9D6`) with products composited on the right. If you rebuild with new photos, recreate the gradient in CSS: `radial-gradient(ellipse 1000px 620px at 71% 47%, #F4FCF7 0%, #C9E9D6 100%)`.
- Left overlay for text legibility: `linear-gradient(90deg, #C9E9D6 0%, rgba(201,233,214,.6) 22%, rgba(201,233,214,0) 45%)`.
- Content (left, max-width 560px, vertically centred): eyebrow pill (white, 1.5px `--ns-green-100` border, green 14px/600 text) → h1 → subtitle → primary button.
- Controls: arrows left/right (24px inset), dots centred 60px from bottom (10px dots, active becomes 30px pill, inactive `rgba(30,125,79,.28)`). Autoplay every 6s, pause on hover/focus and stop after manual navigation. Swipe on touch. `aria-roledescription="carousel"`, `aria-live="polite"` on the text.
- Mobile: hide arrows, image `object-position: 80% 0`, overlay `linear-gradient(180deg, transparent 0%, rgba(255,255,255,.75) 55%)`.
- Slides are editable in admin later (table `hero_slides`), seed with:

| # | Eyebrow | Title | Subtitle | CTA → link | Image |
|---|---|---|---|---|---|
| 1 | NutraGlow · from Rs 299 | Glow that grows from the earth | Ubtans and clay masks made in Pakistan from whole natural ingredients. | Shop NutraGlow → `/collections/nutraglow` | slide-1-nutraglow.jpg |
| 2 | NutraHealth · from Rs 349 | Superfoods for every day | Organic turmeric, ginger, beetroot, moringa and herbal tea. | Shop NutraHealth → `/collections/nutrahealth` | slide-2-nutrahealth.jpg |
| 3 | Combos · save up to 33% | Five favourites, one box | 5 Shades of Glow and 5 Roots of Wellness, Rs 1,999 each with free delivery. | Shop combos → `/collections/combos` | slide-3-combos.jpg |

### Benefit pills (overlap the hero bottom by 42px)
5 pills in a row (2 cols < 1100px). Each: bg `--ns-green-50`, 1.5px `--ns-green-100` border, radius 100px, padding `10px 28px 10px 10px`, gap 14px. Left: 55px **filled** icon (green circle, white glyph) from `/public/icons/`. Right: label 17px, colour `--ns-green`. Labels: **Vegan · Cruelty free · Natural ingredients · Non GMO · Organic**.

### Product card
White, 1.5px `--ns-line`, radius 30px, overflow hidden, column flex.
1. Image: square, white bg, `object-fit: cover`, hover scale 1.04 (0.5s). Optional badge top-left (pill, green bg, white 12.5px: "Bestseller", "New", "Save 20%").
2. Meta (padding `18px 20px 20px`, gap 8px): category label (14px/600, green) → title (20px/900, links to PDP) → sub-line (13.5px muted) → **"Helps with:"** (14px, 65% ink) + tags (pill, `--ns-green-50` bg, green text, 12.5px) → row: price (18px/600, compare-at struck) and a 44px green round **bag button** (adds 1 to cart and opens the drawer).
3. Hover: shadow above.

### Category tabs / chips
Pills, 44px tall, 1.5px `--ns-green-100` border, white bg. Active: green bg, white text.

### Footer (same on every page, including checkout)
bg `--ns-green`, white text. 4 columns (2 on tablet, 1 on phone): **Brand** (logo-light 170px + "Organic skincare and superfoods, made in Pakistan.") · **Shop** (NutraGlow, NutraHealth, Combos, Shop all) · **Help** (Contact us, Shipping policy, Returns and refunds, Privacy policy, Terms of service) · **Talk to us** (copy + white pill button with green text "Chat on WhatsApp"). Bottom row: 1.5px `rgba(255,255,255,.25)` divider, "© {year} NutraStation. All rights reserved." and pills "Cash on Delivery", "Cards · coming soon" (60% opacity) with 1.5px `rgba(255,255,255,.45)` outline. Links 15px, 88% opacity, hover 100% + underline.

### WhatsApp floating button
58px circle `#25D366`, white WhatsApp glyph, fixed bottom-right 22px, shadow, links to `https://wa.me/${NEXT_PUBLIC_WHATSAPP_NUMBER}`. Hidden on `/checkout`.

### Cart drawer (right sheet, 440px, full width on phone)
Radius `24px 0 0 24px`. Header "Your cart (n)" + close. **Free-delivery bar**: `--ns-green-50` panel, text "You are Rs X away from free delivery" / "You have unlocked free delivery", 6px progress bar (track `#DAF0E5`, fill green). **Buy-4-get-1 nudge**: "Add N more items and the lowest-priced one is free." / "Your free item is applied." Line items: 84px thumb, title, variant · unit price, qty stepper, Remove, line total. Upsell row "Pairs well with" (1 product, outlined "Add" pill). Footer: Subtotal, discount row (green) if any, **Total**, note "Delivery calculated at checkout. Cash on Delivery available.", primary "Check out · Rs X", link "Order on WhatsApp instead" (prefilled message with cart lines).

---

## 5. Pages

### 5.1 Home (`/`) — section order
1. Announcement bar
2. Header
3. **Hero slider** (full-bleed)
4. **Benefit pills** (overlapping)
5. **Shop our organic products**: title + intro "Face masks for clear, glowing skin and superfoods for everyday wellness." + tabs **All · NutraGlow · NutraHealth** (add NutraCare when it has products) → 4-col grid (8 products) → ghost button "View all products".
6. **Two ranges, one philosophy**: 3 collection tiles (NutraGlow "5 face masks · from Rs 299", NutraHealth "Powders, capsules, tea · from Rs 349", Combos "2 gift boxes · save up to 33%"). Tile = outlined 30px card, image, white label panel (outlined) bottom with title 24px/900 + sub + round arrow.
7. **Loved across Pakistan** (bg `#FBFBFB`, ink text): left title + "From Karachi to Peshawar, real routines with real ingredients."; right: "5.0" (44px/900) + gold stars + "Turmeric Powder, 6 reviews". 3 white outlined review cards (gold stars, quote 18px/900, name · product). Pull from `reviews` table; only show approved reviews. **Do not fabricate reviews in production.**
8. **Combos that save**: 2 combo cards (image left white, right panel `--ns-green-50` with "Save 20%/33%" badge, title, contents, price + struck compare-at, "Add to cart").
9. **Real routines, real glow** (UGC reels, bg `--ns-green-50`): horizontal snap rail of 9:16 cards (radius 30px, outlined), product chip top-left, play button centre, caption + handle bottom. Click opens a modal player with "Add to cart" mini product row. Videos come from `ugc_reels` table (Supabase Storage). Intro: "Tag @nutrastation on Instagram or TikTok to be featured." Arrows as §4.
10. **Why NutraStation**: centred title + intro, 4 outlined white blocks (number in outlined circle, title 20px/900, body 15px): 100% natural · Small batches · Vegan and cruelty free · Pay on delivery (copy in §8).
11. **Shop by concern**: 4-col outlined pill chips linking to `/collections/all?concern=…`: Tan removal, Oily skin, Acne-prone, Dull skin, Immunity, Digestion, Energy, Golden milk.
12. **Newsletter**: outlined `--ns-green-50` panel, "Sign up for up to 20% off" + "New launches, skincare routines and members-only offers. No spam." + email input (pill) + Subscribe. Store in `subscribers` table.
13. Footer, WhatsApp FAB.

*(No blog / journal section.)*

### 5.2 Collection (`/collections/[slug]`)
Breadcrumb → outlined `--ns-green-50` banner (title, description, two white outlined pills "Buy 4, get 1 free", "Cash on Delivery") → toolbar: category tabs **All · NutraGlow · NutraHealth · NutraCare · Combos**, product count, Sort select (Featured, Price low→high, Price high→low, Newest) → product grid → empty state "No products match this filter." For **NutraCare** with zero products show: "NutraCare is coming soon." + newsletter mini form. Filters and sort are URL search params (shareable).

Collection descriptions:
- **All**: "Every NutraStation blend, from face masks to superfood powders."
- **NutraGlow**: "Natural face masks and ubtans for clear, glowing skin. Mix with rose water, milk or yogurt."
- **NutraHealth**: "Organic powders, capsules and teas for everyday wellness."
- **NutraCare**: `[PLACEHOLDER — owner will add]`
- **Combos**: "Gift boxes of five at one price, with free delivery."

### 5.3 Product page (`/products/[slug]`)
Two columns (1.1fr / 1fr, stack < 1000px). **Gallery**: square main image (white, outlined, radius 30px, label pill top-left e.g. "100% Multani Mitti"), 4 thumbnails below (outlined, active = green border). **Info (sticky top 24px)**: category label · title · short description (18px) · price (26px/700) + "Pay on delivery" · **variant pills** (e.g. "50 g · Rs 299", "100 g · Rs 499"; active green border) · concern tags · qty stepper + ghost "Add to cart · Rs X" · primary "Buy now, pay on delivery" (adds and goes to checkout) · outlined offer box (Buy 4 get 1 free / Free delivery over Rs 1,999 · 2–5 working days / COD confirmed on WhatsApp) · 4 trust ticks (All natural, Non GMO, Vegan, Cruelty free) · accordions: Benefits, How to use, Ingredients, Shipping and returns. Below: Reviews band (show count or "No reviews yet" + "Write a review") and **Complete the ritual** (4 related products, same category).

Add JSON-LD `Product` schema with `offers.priceCurrency = "PKR"`.

### 5.4 Checkout (`/checkout`) — Shopify-style
Minimal header (logo left, cart icon right). Two columns: **left form** (max 580px, right-aligned) and **right summary** (bg `--ns-green-50`, left border, sticky). < 900px: summary collapses behind a "Show order summary ▾ Rs X" toggle at the top.

Left, in order:
1. **Express checkout**: full-width `#25D366` button "Order on WhatsApp" → OR divider.
2. **Contact**: Mobile number (required, PK format, `03xx xxxxxxx` or `+92 3xx…`), Email (optional).
3. **Delivery**: Country (Pakistan, fixed) · First name* · Last name · Address* · Apartment, area, landmark · City* (select: Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Hyderabad, Other) · Postal code (optional). Floating-label inputs, 54px, radius 12px, 1.5px border, focus ring green.
4. **Shipping method**: one option, "Standard delivery · 2 to 5 working days", `Free` or `Rs 250` (green outline, selected).
5. **Payment**: "All transactions are secure." Radio group, **Cash on Delivery (COD)** selected and highlighted with an info panel "Pay in cash when your order arrives. We confirm every order on WhatsApp before dispatch." Then disabled rows with a grey "Coming soon" pill: Debit or credit card · JazzCash / Easypaisa · Bank transfer.
6. Primary button "Complete order · Rs X" (58px) + note "You will pay Rs X in cash on delivery." + policy links.

Right: line items (66px thumb with qty bubble), Discount code field + Apply (validate against `discount_codes` table), Subtotal, Buy-4-get-1 discount, Shipping, nudge "Add Rs X more for free delivery", **Total** (PKR label + 24px/600).

On submit: `POST /api/orders` → server recalculates all prices from DB (never trust client prices) → inserts order + items → returns `orderNumber` (format `NS1001`, sequential) → redirect to `/checkout/thank-you/NS1001` → clear cart.

### 5.5 Thank you (`/checkout/thank-you/[orderNumber]`)
Green outlined check circle, "Order #NS1001", "Thank you, {firstName}!", "Your order is confirmed. We will message you on WhatsApp to confirm before dispatch." Outlined box: Payment (Cash on Delivery), Pay on delivery (total), Deliver to, Estimated delivery (2 to 5 working days). Buttons: "Continue shopping", ghost "Chat on WhatsApp" (prefilled with order number).

### 5.6 About, Contact, Policies
Simple pages using the same container, headings and outlined panels. Contact: WhatsApp, email `[PLACEHOLDER]`, hours "10 am to 8 pm, Mon to Sat" `[PLACEHOLDER]`.

---

## 6. Business logic (`lib/pricing.ts` — write unit tests)

```ts
export const FREE_DELIVERY_THRESHOLD = 1999; // PKR, compared against total AFTER discounts
export const STANDARD_SHIPPING = 250;        // PKR [PLACEHOLDER: confirm with owner]

// Buy 4, get 1 free: applies to single products only (not combos).
// Expand cart lines into unit prices, sort ascending, every 5th unit group makes the cheapest free:
// free = floor(units / 5); discount = sum of the `free` cheapest unit prices.
```

- `subtotal = Σ unitPrice × qty`
- `discount = buy4get1(singleUnits) + discountCode`
- `afterDiscount = subtotal − discount`
- `shipping = afterDiscount ≥ 1999 || cartEmpty ? 0 : 250`
- `total = afterDiscount + shipping`
- Format with `new Intl.NumberFormat('en-PK').format(n)` → `Rs 1,999`.

Tests must cover: 4 items (no free), 5 items (cheapest free), 10 items (2 free), mixed combos (combos excluded), threshold exactly 1999, discount pushing total below threshold.

---

## 7. Data model (Supabase, `supabase/migrations/0001_init.sql`)

```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,           -- nutraglow | nutrahealth | nutracare | combos
  name text not null,                  -- NutraGlow | NutraHealth | NutraCare | Combos
  description text,
  sort_order int default 0,
  is_active boolean default true
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_id uuid references categories(id),
  subtitle text,                       -- "Ubtan scrub and face mask, 50 g"
  description text,
  benefits text[] default '{}',
  how_to_use text,
  ingredients text,
  concerns text[] default '{}',        -- tan, oily, acne, dull, immunity, digestion, energy, golden-milk
  helps_with text[] default '{}',      -- shown as tags on cards
  badge text,                          -- Bestseller | New | Save 20%
  image_url text,
  gallery text[] default '{}',
  is_combo boolean default false,
  combo_items text[] default '{}',     -- product slugs
  is_active boolean default true,
  featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  label text not null,                 -- "50 g"
  price int not null,                  -- PKR, integer
  compare_at_price int,
  sku text,
  stock int default 0,
  sort_order int default 0
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,   -- NS1001 (use a sequence)
  status text not null default 'pending', -- pending | confirmed | dispatched | delivered | cancelled | returned
  payment_method text not null default 'cod',
  phone text not null, email text,
  first_name text not null, last_name text,
  address text not null, address2 text, city text not null, postal_code text,
  subtotal int not null, discount int not null default 0, shipping int not null, total int not null,
  discount_code text,
  notes text,
  created_at timestamptz default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  variant_id uuid references product_variants(id),
  name text not null, variant_label text, unit_price int not null, qty int not null
);

create table reviews (id uuid primary key default gen_random_uuid(), product_id uuid references products(id),
  name text, city text, rating int check (rating between 1 and 5), body text, approved boolean default false, created_at timestamptz default now());
create table hero_slides (id uuid primary key default gen_random_uuid(), eyebrow text, title text, subtitle text,
  cta_label text, cta_href text, image_url text, sort_order int default 0, is_active boolean default true);
create table ugc_reels (id uuid primary key default gen_random_uuid(), caption text, handle text, video_url text,
  poster_url text, product_id uuid references products(id), sort_order int default 0, is_active boolean default true);
create table subscribers (id uuid primary key default gen_random_uuid(), email text unique not null, created_at timestamptz default now());
create table discount_codes (code text primary key, type text check (type in ('percent','fixed')), value int, is_active boolean default true, expires_at timestamptz);
```

**RLS**
- Public `select` on `categories`, `products`, `product_variants`, `hero_slides`, `ugc_reels` where `is_active`, and `reviews` where `approved`.
- Public `insert` only on `subscribers` and `reviews` (approved defaults false).
- `orders` / `order_items`: **no public access**. Insert only via `/api/orders` using the service role key on the server.
- Admin access: Supabase Auth email login; allow all only if `auth.email()` is in `ADMIN_EMAILS` (check in middleware + server actions).

**Storage**: bucket `products` (public read), bucket `reels` (public read). Admin uploads go here.

---

## 8. Seed data (`supabase/seed.sql`) — real catalogue from nutrastation.co

### Categories
| sort | slug | name |
|---|---|---|
| 1 | nutraglow | NutraGlow |
| 2 | nutrahealth | NutraHealth |
| 3 | nutracare | NutraCare *(no products yet; owner adds later)* |
| 4 | combos | Combos |

### Products
| slug | Name | Category | Subtitle | Variants (price PKR) | Helps with | Badge | Image |
|---|---|---|---|---|---|---|---|
| dust-glow | Dust Glow (Ubtan) | nutraglow | Ubtan scrub and face mask, 50 g | 50 g · 499 | Bridal glow, Exfoliates | Bestseller | products/dust.jpg |
| earth-glow | Earth Glow (Multani Mitti) | nutraglow | Fuller's earth face mask | 50 g · 299; 100 g · 499 `[confirm mapping]` | Oily skin, Pores | — | products/earth.jpg |
| beet-glow | Beet Glow | nutraglow | Scrub and face mask, 50 g | 50 g · 499 | Even tone | — | products/beet.jpg |
| citrus-glow | Citrus Glow | nutraglow | Scrub and face mask, 50 g | 50 g · 499 | Deep cleanse | — | products/citrus.jpg |
| golden-glow | Golden Glow | nutraglow | Haldi scrub and face mask, 50 g | 50 g · 499 | Acne, Brightening | — | products/golden.jpg |
| turmeric-powder | Turmeric Powder | nutrahealth | Organic haldi | 50 g · 349; 100 g · 499 `[confirm mapping]` | Immunity | Bestseller | products/turmeric.jpg |
| ginger-powder | Ginger Powder | nutrahealth | Organic, 30 g | 30 g · 499 | Digestion | — | products/ginger.jpg |
| beetroot-powder | Beetroot Powder | nutrahealth | Organic, 100 g | 100 g · 799 | Stamina | — | products/beetroot.jpg |
| moringa-capsules | Moringa Powder Capsules | nutrahealth | 50 capsules | 50 caps · 699 | Energy, Immunity | — | products/moringa.jpg |
| herbal-bliss-tea | Herbal Bliss Tea | nutrahealth | Organic herbal blend, 50 g | 50 g · 699 | Digestion, Calm | New | products/tea.jpg |
| 5-shades-of-glow | 5 Shades of Glow | combos | All 5 NutraGlow masks, gift box | Box · 1999 (compare 2499) | Gift box | Save 20% | products/5-shades-of-glow.jpg |
| 5-roots-of-wellness | 5 Roots of Wellness | combos | 5 NutraHealth essentials, gift box | Box · 1999 (compare 2999) | Gift box | Save 33% | products/5-roots-of-wellness.jpg |

Combo contents: **5 Shades of Glow** = dust-glow, earth-glow, beet-glow, citrus-glow, golden-glow. **5 Roots of Wellness** = turmeric-powder, ginger-powder, beetroot-powder, moringa-capsules, herbal-bliss-tea.

### Known product copy (from nutrastation.co)
**Earth Glow** — "100% natural Fuller's earth face mask powder." Benefits: strong oil absorption for a matte finish; deeply cleanses pores and reduces blackheads; cooling and soothing when mixed with floral waters; helpful as a spot treatment for oily zones. How to use: mix 1–2 tsp with rose water into a thick paste, apply to face or oily areas, let it partly dry, rinse; weekly or as needed; for sensitive skin rinse before fully dry. Ingredients: 100% Multani Mitti (Fuller's earth).

**Dust Glow (Ubtan)** — premium natural herbal face mask inspired by traditional ubtan rituals. Benefits: cleanses pores without overdrying; absorbs excess oil and dust; gentle natural exfoliation; restores a balanced glow. How to use: mix 1–2 tsp with rose water, milk or yogurt, apply to a cleansed face 10–15 min, rinse with lukewarm water, 1–2× per week. Ingredients: chickpea flour (besan), sandalwood, turmeric, orange peel, rose petal, multani mitti.

**Turmeric Powder** — 100% natural, finely ground, for cooking and daily wellness; no artificial colours, preservatives or additives. Use ¼–½ tsp daily in food or warm milk. Ingredients: 100% organic turmeric. Caution: consult a physician if pregnant, breastfeeding or on blood thinners. Reviews: 6 × 5★.

All other products: `[PLACEHOLDER — copy to be pulled from nutrastation.co product pages by the owner]`. Do not invent health claims.

### "Why NutraStation" copy
1. **100% natural** — Whole herbs, roots and clays. No added colour, fragrance or fillers.
2. **Small batches** — Sun-dried, stone-ground and packed fresh in Pakistan.
3. **Vegan and cruelty free** — Plant-based, never tested on animals, non GMO.
4. **Pay on delivery** — Cash on Delivery nationwide, with WhatsApp support every day.

---

## 9. Admin (shadcn dashboard at `/admin`)

Use the shadcn `dashboard-01` block layout (sidebar + header), same Figtree font, primary colour `--ns-green`.

- **Overview**: cards (orders today, pending COD to confirm, revenue this month PKR), recent orders table.
- **Products**: data table (image, name, category, price range, active, featured) with search + category filter. Create/edit form: all product fields, variants editor (add/remove rows), image upload to Supabase Storage (drag & drop, preview, reorder gallery), concerns/helps-with as tag inputs, combo items multi-select (only when `is_combo`).
- **Categories**: list, create/edit (name, slug, description, sort, active). NutraCare must be manageable here.
- **Orders**: table (order #, date, customer, phone, city, total, status badge) with status filter. Detail page: customer + address, items, totals, status select (pending → confirmed → dispatched → delivered / cancelled / returned), notes, and a **"Confirm on WhatsApp"** button that opens `wa.me/<customer phone>` with a prefilled confirmation message.
- Optional: Hero slides, Reels, Reviews (approve), Discount codes.

---

## 10. Accessibility, SEO, performance

- Real `<button>`, `<a>`, `<label>` everywhere; visible focus ring `2px solid --ns-green` offset 2px.
- Text contrast ≥ 4.5:1; never rely on colour alone.
- `next/image` for every image (white bg, `sizes` set, `priority` only for slide 1).
- Metadata per page (title, description, OG image). `sitemap.ts`, `robots.ts`. Product + Organization JSON-LD.
- Lighthouse targets on mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- Respect `prefers-reduced-motion` (no autoplay, no hover zoom).

---

## 11. Copy rules

- Sentence case everywhere, no ALL CAPS (including the announcement bar).
- Prices: `Rs 1,999`. Ranges: `From Rs 299`.
- Use "NutraGlow", "NutraHealth", "NutraCare", "Combos" exactly (one word, capital G/H/C).
- No emojis in the UI.
- Never show fake reviews, fake stock counters or fake countdowns.

---

## 12. Git and deployment

1. `git init`, create GitHub repo `nutrastation-storefront` (private), default branch `main`.
2. Conventional commits: `feat:`, `fix:`, `chore:`, `style:`, `test:`.
3. Work in feature branches per build phase (§13) and open a PR into `main` for each; merge after it builds.
4. Add `.env.local` to `.gitignore`; commit `.env.example` with empty keys.
5. Connect the repo to Vercel; add env vars in Vercel; preview deploy on every PR, production on `main`.
6. Supabase: create project, run `supabase/migrations/0001_init.sql` then `seed.sql`; upload `/public/products/*.jpg` to the `products` bucket and update `image_url` values.
7. CI (GitHub Actions): `pnpm install && pnpm lint && pnpm typecheck && pnpm test && pnpm build` on PRs.

---

## 13. Build plan for the agent (do in order, verify each before moving on)

1. **Scaffold**: Next.js 15 + TS + Tailwind v4 + shadcn init + Figtree + design tokens (§3). Commit.
2. **Static shell**: AnnouncementBar, Header (+ mobile nav), Footer, WhatsApp FAB, layout routes. Verify at 390px, 768px, 1440px.
3. **Supabase**: schema, RLS, seed, typed client (`supabase gen types`). Data fetching helpers.
4. **Home**: HeroSlider, BenefitPills, product tabs grid, collection tiles, reviews, combos, reels rail + modal, why blocks, concern chips, newsletter.
5. **Collection page** with tabs, sort, concern filter, NutraCare empty state.
6. **Product page** with variants, qty, gallery, accordions, related, JSON-LD.
7. **Cart**: zustand store, drawer, pricing lib + unit tests.
8. **Checkout** + `/api/orders` (server price recalculation, order number sequence) + thank-you page.
9. **Admin**: auth guard, products CRUD with image upload, categories CRUD, orders list/detail with status + WhatsApp confirm.
10. **Polish**: a11y pass, metadata/SEO, Lighthouse, reduced motion, 404 page.
11. **Deploy**: GitHub → Vercel, env vars, smoke test the full flow (browse → add 5 items → see free item → checkout COD → order appears in admin).

### Acceptance checklist
- [ ] Colours, radii (30px cards, pill buttons) and 1.5px outlines match §3 on every page.
- [ ] All product images are on white; the site is white + green only.
- [ ] Hero is full-bleed, green radial gradient, 3 slides, chevron arrows, dots, autoplay with pause.
- [ ] Benefit pills use the 5 provided filled icons and overlap the hero.
- [ ] Footer is dark green and identical on every page including checkout.
- [ ] Header nav: Shop all · NutraGlow · NutraHealth · NutraCare · Combos · About · Contact.
- [ ] Buy-4-get-1 and free delivery ≥ Rs 1,999 work in drawer, checkout and on the server.
- [ ] COD is the only selectable payment; others show "Coming soon".
- [ ] Orders are created server-side and visible in `/admin/orders`.
- [ ] Admin can add NutraCare products without code changes.
- [ ] Works and looks right at 390px wide.

---

*Prototype reference: NutraStation Storefront design canvas (Home, Collection, Product, Cart drawer, Checkout). Assets: `nutrastation-assets.zip` (products on white, hero slides, logos, benefit icons).*
