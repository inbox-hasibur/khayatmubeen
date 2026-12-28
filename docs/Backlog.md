# Project Backlog — Mobin Gents Tailor (خياط مبين)

Modular sprint-wise tracking of implemented and upcoming features.

---

## Sprint 1 — Foundation, Design System & Storefront Shell
- [x] Initialize Next.js 14 (App Router), TypeScript, and Tailwind CSS
- [x] Configure luxury palette (`#121212` Charcoal, `#F5F1EB` Desert Sand, `#FFFFFF` Ivory, `#C5A059` Gold)
- [x] Load bilingual Google Fonts (`Playfair Display`, `Plus Jakarta Sans`, `Amiri`, `Cairo`)
- [x] Full English / Arabic (`dir="rtl"`) toggle with automatic font & layout mirroring
- [x] Prominent bilingual header logo displaying both `خياط مبين` and `MOBIN`
- [x] Mobile bottom navigation bar with center elevated **Scissors + Ruler** Customize icon
- [x] Luxury multi-column footer with newsletter signup, Sohar flagship info (no opening hours, no Muscat branch), always-visible call/WhatsApp links, payment badges, and country/currency bar

## Sprint 2 — Multi-Country, Currency & Realistic Pricing
- [x] Default currency set to Oman (`OMR ر.ع.`)
- [x] Support for UAE (`AED`), Qatar (`QAR`), Saudi Arabia (`SAR`), Bahrain (`BHD`), Kuwait (`KWD`), and USA (`USD`)
- [x] Realistic pricing calibrated to average **10–15 OMR** (budget ~8–9 OMR, luxury wool ~18–20 OMR, varies by fabric & measurements)
- [x] Persist selected country and currency in `localStorage` via Zustand

## Sprint 3 — Editorial Storefront, Image Viewer & Catalog Pages
- [x] Generate 25+ custom luxury editorial images for heroes, regional cuts, fabrics, kids, Sohar atelier, and multi-color thobe variants inspired by Al Telal
- [x] Full-bleed Hero Carousel with Framer Motion transitions
- [x] Press-and-hold (long-press) full-screen zoomable Image Viewer popup (`ImageViewerModal`) with top-left Back button, zoom +/-, double-tap & wheel zoom
- [x] Mobile-responsive Quick View preview modal with persistent top-left Back button
- [x] Expand catalog to **21 distinct designs & colors** across `Omani` (4), `Emirati` (3), `Saudi` (3), `Qatari` (3), `Kuwaiti` (4), `Bahraini / Abboodi` (3), and `Kids`
- [x] Curated balanced 12-item multi-color homepage showcase with link to all 21 designs
- [x] Dedicated `/fabrics` page with zoomable macro fabric sample photos for all 6 curated mills (`public/images/fabric-*.jpg`)
- [x] Dedicated `/heritage` (Aqar, Shinas flagship only) page
- [x] Bilingual SEO/GEO **Blog** (`/blog` & `/blog/types-of-thobes-explained`) with Quick Comparison table, FAQs, and `Article` JSON-LD schema

## Sprint 4 — Unified Same-Pose Bespoke Studio (`/customize`)
- [x] **Zero-scroll fixed full-viewport layout** (`h-[100dvh] overflow-hidden`) with **3 combined tabs**: `Design`, `Fabric`, `Fit`
- [x] **Combined `Design` tab** merging Cut Identity & Details — shows **Locked Name-Defining Feature** (`Lock` badge) at top (based on all 7 marked customer photos) and **Mix & Match** secondary options below (e.g., Abboodi V-Cut + Emirati Tarboosh chest + buttoned/open cuffs)
- [x] **11 pixel-aligned, identical-human real studio photos (`SameModelPhotoPreview`)** in `public/images/studio/` — same face, pose, arms, shoes & `#F4F2EE` background across all 9 cuts, **Abboodi V-Shape vs Sharp Box**, and **Abboodi V-Gap + Emirati Tarboosh** combo (removed SVG cartoon figure)
- [x] Fixed invalid Tailwind v3 border opacity classes (`border-white/12`, `bg-gold/18`) so dark-panel buttons use refined translucent off-white/gold hairlines instead of solid white outlines
- [x] **4 fresh studio macro fabric swatch photos** (Zenith Twill, Batinah Linen, Swiss Poplin, British Herringbone) beside color swatches in the `Fabric` tab
- [x] **Custom Tailor Measurements as default** (removed `S/M/L` default) with bilingual tailor labels (`Height`, `Kadh`, `Gola`, `Hata`, `Chest`, `Maja`, `Cuff`, `Hem`) displayed as **live callout lines directly beside the person**
- [x] Live Customized Specs summary panel, shareable URLs, full WhatsApp export, and one-tap Call (`+968 9956 8238`)
- [x] Updated all storefront, SEO, and heritage copy to accurately reflect the Bespoke Studio (removed procedural 3D / Muscat references)

## Sprint 5 — 3-Role Auth, Orders & Dashboards
- [x] Unified `/login` portal supporting **Customer** (instant signup + Google Auth), **Tailor** (registration pending Admin approval), and **Admin** (login-only, no public registration)
- [x] Admin & Tailor login links placed inside mobile slider drawer and footer
- [x] Customer Dashboard (`/dashboard`): editable profile, order tracking, **24-hour direct edit window**, and post-stitching **Update Request** submission
- [x] Tailor Dashboard (`/tailor`): approval gate screen, status progression, customer update request **Approve / Reject**, and one-tap Call/WhatsApp
- [x] Admin Dashboard (`/admin`): live **Financial Ledger (`+ / -` Revenue, Expenses, Net Profit)**, tailor account approvals, and all-orders control

## Sprint 6 — International SEO & GEO
- [x] Next.js Metadata API, `hreflang` alternates, OpenGraph cards
- [x] JSON-LD `ClothingStore`/`LocalBusiness` (Sohar only, `+968 9956 8238`, no opening hours, `foundingDate: "1988"`, `priceRange: "OMR 8–20"`), `Product`, `Service`, and `FAQPage`
- [x] Auto-detect live Vercel URL via `VERCEL_PROJECT_PRODUCTION_URL` for `canonical`, `sitemap.xml`, and `robots.txt`
- [x] Added `khayatmubeen`, `Khayat Mubeen`, `Mubin Gents Tailor`, and `Mubeen Gents Tailor` spelling variants to metadata keywords and JSON-LD `alternateName`
- [x] Dynamic `sitemap.ts` and AI-crawler-friendly `robots.ts`

## Sprint 7 — Production Backend & Pre-Launch Polish
- [x] Replace placeholder `WHATSAPP_NUMBER` / `SHOP_PHONE_TEL` in `src/lib/seo.ts` with live Sohar number (`+968 9956 8238`)
- [ ] Verify live site in **Google Search Console** (`public/google69d2da68964784c9.html` added — click **Verify**), submit `sitemap.xml`, and request homepage indexing
- [ ] Create/claim **Google Business Profile** in Aqar, Shinas, Oman linking phone `+968 9956 8238` and website URL
- [ ] Connect real cloud database + real Auth (e.g., Supabase / Firebase) to replace local browser persistence for live multi-device Customer/Tailor/Admin syncing
- [ ] Add real payment gateway integration (e.g., Thawani / Stripe)
- [ ] Add real custom domain in Vercel and update `NEXT_PUBLIC_SITE_URL`
- [ ] Replace seeded real-looking placeholder customer/tailor phone numbers with live staff contacts if needed
- [ ] Add optional real studio GLB/CLO3D garment scan assets if even higher Marvelous Designer photorealism is desired in the future
