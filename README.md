# [BRAND_NAME] — Professional Salon & Beauty Supplies Storefront + Admin Panel

A frontend-only, production-grade Next.js (App Router) e-commerce storefront and 17-module Admin Console built with TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons, and Recharts.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the storefront and `http://localhost:3000/admin` for the Admin Panel.

## Demo Admin Login

- **URL:** `/admin`
- **Email:** `admin@brand-placeholder.in`
- **Password:** `Admin@2026`
- **Role Preview:** Switch between `Owner`, `Operations`, `Catalog Editor`, and `Support` either on the login screen or from the top bar.

## Demo Coupon Codes

- `SALON10` — 10% off orders above ₹1,500
- `BRIDAL300` — Flat ₹300 off orders above ₹2,500
- `PRO15` — 15% off orders above ₹5,000

## Brand Customization

Edit `/lib/brand.ts` to update `BRAND_NAME`, tagline, phone, email, address, WhatsApp number, and shipping defaults in a single place. You can also edit live store settings inside `/admin/settings`.

## Folder Map

- `/app` — App Router storefront pages (`/shop`, `/categories/[slug]`, `/product/[slug]`, `/cart`, `/checkout`, `/order-success`, `/track-order`, `/wholesale`, `/blog`, `/account`, `/login`, `/wishlist`, `/about`, `/contact`, `/faq`, policies) + `/admin` (all 17 admin modules + printable invoice & packing slip)
- `/components` — Modular UI (`ui`, `layout`, `home`, `shop`, `product`, `store`, `admin`)
- `/lib/data` — Serial product manifest (`products.ts`, 01–32), categories, and seeded demo records
- `/lib/api` — Backend-swappable service layer (`storeApi.ts`, `adminApi.ts`, `storage.ts`)
- `/lib/hooks` — Custom Framer Motion hooks (`useScrollReveal`, `useCounter`, `useParallax`, `useReducedMotionSafe`)
- `/lib/store` — React Context providers (`StoreProvider`, `AdminProvider`)
- `/public/products` — All 32 product images copied verbatim in serial order

## Swapping Mock Data for a Real Backend

All storefront reads/writes go through `/lib/api/storeApi.ts`, and all admin mutations go through `/lib/api/adminApi.ts`. To connect Shopify Storefront API, Supabase, or a custom Node/Postgres REST API:

1. Replace the `readStorage` / `writeStorage` calls inside `storeApi.ts` and `adminApi.ts` with `fetch` or SDK queries.
2. Keep the TypeScript interfaces in `/lib/types.ts` unchanged so UI components require zero rewrites.
3. Replace simulated checkout in `/app/checkout/page.tsx` with your live payment gateway webhook/session redirect.
