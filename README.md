# NutraStation Storefront

> Pakistani organic skincare & superfood brand built with Next.js 15, TypeScript, Tailwind CSS, and Cash on Delivery checkout.

## Overview

- **Framework**: Next.js 15 (App Router, Server Components)
- **Styling**: Tailwind CSS with custom design tokens (`--ns-green`, `--ns-radius-card: 30px`, Figtree font)
- **Cart & State**: Zustand with local storage persistence (`ns-cart`)
- **Validation**: Zod + React Hook Form (Pakistan mobile number formatting)
- **Pricing Engine**: Automated Buy 4 Get 1 Free, Free nationwide delivery ≥ Rs 1,999, standard shipping Rs 250
- **Database**: Supabase PostgreSQL schema with RLS (`supabase/migrations/0001_init.sql` & `supabase/seed.sql`) + fallback seed data
- **Admin**: Dashboard at `/admin` for tracking orders, WhatsApp verification, product management, and categories

## Key Features

- **Storefront**:
  - Full-bleed hero carousel with green radial gradient, swipe support, and auto-play
  - Benefit pills overlapping hero with custom SVG icons (Vegan, Cruelty free, Natural ingredients, Non GMO, Organic)
  - Interactive product category tabs (NutraGlow, NutraHealth, Combos)
  - Shop by concern chips (Tan removal, Oily skin, Acne, Dullness, Immunity, etc.)
  - Real routines UGC reels rail with popup modal player and 1-click cart add
  - Responsive Cart Drawer with free delivery progress bar and buy-4-get-1 nudge
  - Shopify-style 2-column Cash on Delivery Checkout with sequential order numbers (`NS1001`)
  - Express WhatsApp ordering
- **Admin**:
  - Store overview: daily COD orders, pending verifications, gross volume
  - 1-click WhatsApp order confirmation link prefilled with address and order items
  - Product catalogue management with support for adding new NutraCare products

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_WHATSAPP_NUMBER=923000000000
NEXT_PUBLIC_SITE_URL=https://nutrastation.co
ADMIN_EMAILS=owner@example.com
```

## Running Locally

```bash
# Install dependencies
npm install

# Run pricing unit tests
npm test

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Building for Production

```bash
npm run build
npm start
```
