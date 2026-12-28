# About Mobin Gents Tailor (خياط مبين)

## Main Concept
**Mobin Gents Tailor (خياط مبين)** is a heritage gents tailoring house established in **1988** in **Aqar, Shinas, Al Batinah North, Oman**, with **38 years** of continuous tailoring mastery serving generations across Shinas, Al Batinah North, and the GCC.

This platform transforms a beloved local family business into an international luxury e-commerce brand and **compact online bespoke tailoring specification studio**, visually benchmarked against leading Gulf menswear houses like Al Telal.

---

## The Problem
- **Local-only visibility:** Despite 38 years of strong word-of-mouth reputation and thousands of satisfied clients in Aqar, Shinas, international and GCC customers had no digital storefront to discover or order from the brand.
- **Subtle regional & official dress-code variations:** Gulf thobes and dishdashas differ in fine details—collar height, Abboodi V-notch vs. sharp box openings, Kuwaiti government shirt collars, `0/1/2` collar buttons, piping contrast, embroidery width, and Furakha/Tarboosh tassel placement. Standard e-commerce product photos alone cannot capture exact tailoring tolerances cleanly.
- **Structured specification barrier:** Ordering bespoke garments online requires clear, unambiguous documentation of fabric origin/GSM, primary and accent colors, micro-details, and 8-point measurements in `in` or `cm` for master tailors.
- **Multi-currency & bilingual friction:** Expanding from Oman to the wider GCC and USA requires seamless English/Arabic (`RTL`) support and automatic price conversion across regional currencies.
- **Search & AI discovery gap:** Without structured entity data and authoritative regional comparisons, traditional tailors miss top rankings in both Google Search and AI search engines (ChatGPT, Perplexity, Google AI Overviews).

---

## The Solution
- **Luxury Bilingual Storefront (EN / AR RTL):** Editorial storefront inspired by Al Telal with instant English/Arabic language switching, automatic font swaps, and full RTL mirroring.
- **Compact Bespoke Spec Studio (`/customize`):** A fixed, zero-scroll (`h-[100dvh]`) studio combining **11 pixel-aligned, identical-human real studio photos (`SameModelPhotoPreview`)** with 3 clean tabs (**`Design`**, **`Fabric`**, **`Fit`**):
  1. **`Design` (Cut Identity + Details Combined):** Choose among **9 regional & official cuts** with a **Locked Identity card** protecting the name-defining feature (e.g., Abboodi open `V-Shape`/`Sharp Box` collar gap, Saudi `2` vertical collar buttons, Kuwaiti Gov folded shirt collar, Kuwaiti Classic/Contrast `1` button, Qatari stiff folded collar + pointed placket, Emirati collarless + long Tarboosh, Omani collarless + Sanjaf + side Furakha). Below the locked collar, customers **mix & match** chest/placket (e.g., Abboodi V-cut + Emirati chest tarboosh — complete with a matching combo photo!), hand/cuff, pocket, lower drape, button material, and accent color.
  2. **`Fabric`:** Displays **close-shot macro fabric swatch photos (`public/images/fabric-*.jpg`) side-by-side with color swatches** so customers can judge weave texture and shade visually before ordering.
  3. **`Fit`:** Defaults strictly to **custom 8-point tailor measurements** (`Height / Length`, `Shoulder / Kadh`, `Neck / Gola`, `Sleeve / Hata`, `Chest`, `Waist / Maja`, `Cuff`, `Hem / Bottom`) in `in ↔ cm`, rendered as **live callout lines directly beside the real standing model** (no `S/M/L` sizing default).
  4. **Customized Specs Panel & Export:** Desktop panel lists every locked and customized detail live; share builds via URL, add to cart, or export full specs + measurements via **WhatsApp** or **Call (`+968 9956 8238`)**.
- **3-Role Account & Order Portal:** Local browser-persisted portal for **Customer** (signup + Google mock, editable profile, 24h direct order edit, post-stitching update requests), **Tailor** (Admin approval gate, status updates, approve/reject requests), and **Admin** (login-only, `+ / -` financial ledger, tailor approvals, all orders).
- **Multi-Country & Multi-Currency Engine:** Defaults to **Oman (`OMR`)** with live conversion across **UAE (`AED`)**, **Qatar (`QAR`)**, **Saudi Arabia (`SAR`)**, **Bahrain (`BHD`)**, **Kuwait (`KWD`)**, and **United States (`USD`)**, persisted in `localStorage`.
- **International Technical SEO & GEO:** Rich JSON-LD schemas (`ClothingStore`, `LocalBusiness`, `Product`, `Service`, `FAQPage`), `hreflang` alternates, dynamic metadata, `sitemap.xml`, and AI-friendly `robots.txt`.
- **Zero-Cost Vercel Hosting:** Fully static/SSR-ready Next.js architecture designed for free Vercel deployment with instant custom domain attachment later.

---

## Tech Stack
- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS 3 + Custom Design Tokens (`#121212` Charcoal, `#F5F1EB` Desert Sand, `#FFFFFF` Ivory, `#C5A059` Omani Gold)
- **Typography:** `Playfair Display` + `Plus Jakarta Sans` (English), `Amiri` + `Cairo` (Arabic RTL)
- **Animations & Icons:** Framer Motion, Lucide React
- **State Management:** Zustand (persisted to `localStorage`)
- **Deferred 3D Assets:** Real-time procedural Three.js viewer (`src/components/3d/`) was intentionally removed in `v1.4.0` in favor of authentic photography + structured textual specs. Photorealistic studio `.glb` / CLO3D garment scans remain an optional future enhancement.
- **Deployment:** Vercel (free Hobby tier, zero-config custom domain swap)

---

## Architecture Overview

```text
khayatmubeen/
├── docs/
│   ├── about-project.md        # Brand concept, problem, solution, stack & architecture
│   ├── Backlog.md              # Sprint-wise feature tracker
│   └── changelog.md            # Release and change history
├── public/
│   └── images/                 # Editorial campaign, regional cut, fabric, heritage & 21 thobe photos
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Fonts, SEO metadata, hreflang, JSON-LD, persistent shell
│   │   ├── globals.css         # Luxury design system tokens, RTL rules, marquee animations
│   │   ├── page.tsx            # Homepage storefront + Product/Offer schemas
│   │   ├── customize/page.tsx  # Fixed zero-scroll Bespoke Spec Studio (photo + textual fabric/color/measurements)
│   │   ├── collections/page.tsx# Filterable GCC Dishdasha & Thobe catalog (21 designs)
│   │   ├── fabrics/page.tsx    # Luxury fabric library with zoomable macro swatch sample photos
│   │   ├── blog/               # Tailoring guides index + Types of Thobes Explained pillar article
│   │   ├── heritage/page.tsx   # 38-year Aqar, Shinas legacy, metrics, flagship & reviews
│   │   ├── login/page.tsx      # 3-role auth (Customer/Google, Tailor pending approval, Admin login-only)
│   │   ├── dashboard/page.tsx  # Customer portal: profile, orders, 24h edit & update requests
│   │   ├── tailor/page.tsx     # Tailor portal: status progression & update request approve/reject
│   │   ├── admin/page.tsx      # Admin portal: +/- financial ledger, tailor approvals & orders
│   │   ├── sitemap.ts          # Dynamic XML sitemap
│   │   └── robots.ts           # Search engine & AI crawler rules (GEO)
│   ├── components/
│   │   ├── customize/          # SameModelPhotoPreview (11 aligned real model photos + callouts), cutRules.ts (locked identity rules)
│   │   ├── home/               # HeroCarousel, RegionalStyleGrid, FeaturedProducts (12 curated), Heritage/GEO
│   │   └── layout/             # SiteHeader, BottomNav, SiteFooter, CartDrawer, SearchAndQuickView, ImageViewerModal, LanguageSync
│   ├── lib/
│   │   ├── catalog.ts          # 9 regional cuts, 21 distinct Al Telal-inspired thobes, fabrics (8–20 OMR)
│   │   ├── countries.ts        # 7-country currency engine & formatting helpers
│   │   ├── i18n.ts             # Bilingual EN/AR copy dictionary
│   │   └── seo.ts              # JSON-LD schemas, Vercel URL auto-detection, live Sohar phone (+968 9956 8238) & WhatsApp
│   └── store/
│       ├── useStore.ts         # Persistent storefront & customizer store (with cm/in converter)
│       └── usePortalStore.ts   # Persistent 3-role auth, orders, update requests & admin ledger store
├── AGENTS.md                   # Automated workflow, QA & git conventions for agents
├── .env.example                # NEXT_PUBLIC_SITE_URL template for Vercel/custom domain
└── next.config.mjs             # Unoptimized images config
```

### Data Flow
1. **Global Preferences:** `useStore` persists `lang`, `countryCode`, `cart`, and `wishlist` in `localStorage`. `LanguageSync` keeps `<html lang dir>` synchronized.
2. **Dynamic Pricing:** Every price is stored in base `OMR` inside `src/lib/catalog.ts` and converted dynamically on render through `src/lib/countries.ts`.
3. **Bespoke Spec Studio Sync:** URL query parameters (`?cut=`, `?fabric=`, `?color=`, `?step=`) hydrate the configurator on load for deep links and shareable builds, displaying a live textual Specification Sheet (fabric, colors, tailoring rules, and 8-point measurements) beside the zoomable cut reference photo.
4. **Checkout Handoff:** Both the studio and `CartDrawer` compile full textual specs, fabric/color choices, measurements, and converted prices into a pre-filled WhatsApp confirmation link for instant master-tailor verification.
