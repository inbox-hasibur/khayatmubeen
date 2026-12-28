# About Mobin Gents Tailor (خياط مبين)

## Main Concept
**Mobin Gents Tailor (خياط مبين)** is a heritage gents tailoring house established in **1988** in **Sohar, Al Batinah North, Oman**, with **38 years** of continuous tailoring mastery serving generations across Sohar, Muscat, and the GCC.

This platform transforms a beloved local family business into an international luxury e-commerce brand and **interactive 3D bespoke tailoring studio**, visually benchmarked against leading Gulf menswear houses like Al Telal while elevating the experience with modern WebGL customization.

---

## The Problem
- **Local-only visibility:** Despite 38 years of strong word-of-mouth reputation and thousands of satisfied clients in Sohar, international and Muscat/GCC customers had no digital storefront to discover or order from the brand.
- **Subtle regional & official dress-code variations:** Gulf thobes and dishdashas differ in fine details—collar height, V-notch openings, double vertical snaps, chest strap tabs, piping contrast, button styles, embroidery width, and Furakha/Tarboosh tassel placement. Standard e-commerce product photos cannot convey these subtle tolerances clearly.
- **Fabric inspection barrier:** Ordering bespoke garments online is difficult when customers cannot inspect weave texture, sheen, drape, or GSM weight before purchasing.
- **Multi-currency & bilingual friction:** Expanding from Oman to the wider GCC and USA requires seamless English/Arabic (`RTL`) support and automatic price conversion across regional currencies.
- **Search & AI discovery gap:** Without structured entity data and authoritative regional comparisons, traditional tailors miss top rankings in both Google Search and AI search engines (ChatGPT, Perplexity, Google AI Overviews).

---

## The Solution
- **Luxury Bilingual Storefront (EN / AR RTL):** Editorial storefront inspired by Al Telal with instant English/Arabic language switching, automatic font swaps, and full RTL mirroring.
- **Interactive 3D Bespoke Thobe Studio (`/customize`):** A game-like, PC-builder-style 3D configurator allowing customers to:
  1. Choose among **8 regional & official cuts** (Omani Classic, Omani Government Standard, Emirati Kandura, Saudi Royal Thobe, Qatari Executive Thobe, Kuwaiti Classic, Kuwaiti Contrast Trim, and Bahraini Abboodi).
  2. Dolly-zoom onto the **collar, placket, buttons, snaps, and tassels** to verify micro-details.
  3. **Macro-zoom** directly onto procedural PBR fabric weaves (Japanese Toyobo, Swiss Cotton Poplin, Italian Merino Wool, Batinah Linen, British Herringbone, Zenith Twill).
  4. Enter standard sizes (`S–3XL`) or custom measurements (`cm`/`in`) with a live **3D blueprint overlay** and Sohar/Muscat home fitting requests.
  5. Share builds via URL or confirm orders directly via **WhatsApp**.
- **Multi-Country & Multi-Currency Engine:** Defaults to **Oman (`OMR`)** with live conversion across **UAE (`AED`)**, **Qatar (`QAR`)**, **Saudi Arabia (`SAR`)**, **Bahrain (`BHD`)**, **Kuwait (`KWD`)**, and **United States (`USD`)**, persisted in `localStorage`.
- **International Technical SEO & GEO:** Rich JSON-LD schemas (`ClothingStore`, `LocalBusiness`, `Product`, `Service`, `FAQPage`), `hreflang` alternates, dynamic metadata, `sitemap.xml`, and AI-friendly `robots.txt`.
- **Zero-Cost Vercel Hosting:** Fully static/SSR-ready Next.js architecture designed for free Vercel deployment with instant custom domain attachment later.

---

## Tech Stack
- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS 3 + Custom Design Tokens (`#121212` Charcoal, `#F5F1EB` Desert Sand, `#FFFFFF` Ivory, `#C5A059` Omani Gold)
- **Typography:** `Playfair Display` + `Plus Jakarta Sans` (English), `Amiri` + `Cairo` (Arabic RTL)
- **3D WebGL Engine:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), procedural HTML5 Canvas PBR bump & embroidery textures
- **Animations & Icons:** Framer Motion, Lucide React
- **State Management:** Zustand (persisted to `localStorage`)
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
│   └── images/                 # Editorial campaign, regional cut, fabric & heritage visuals
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Fonts, SEO metadata, hreflang, JSON-LD, persistent shell
│   │   ├── globals.css         # Luxury design system tokens, RTL rules, marquee animations
│   │   ├── page.tsx            # Homepage storefront + Product/Offer schemas
│   │   ├── customize/page.tsx  # Interactive 3D Bespoke Thobe Studio
│   │   ├── collections/page.tsx# Filterable GCC Dishdasha & Thobe catalog
│   │   ├── fabrics/page.tsx    # Luxury fabric library with 3D macro links
│   │   ├── heritage/page.tsx   # 38-year Sohar legacy, metrics, Sohar flagship & reviews
│   │   ├── login/page.tsx      # 3-role auth (Customer/Google, Tailor pending approval, Admin login-only)
│   │   ├── dashboard/page.tsx  # Customer portal: profile, orders, 24h edit & update requests
│   │   ├── tailor/page.tsx     # Tailor portal: status progression & update request approve/reject
│   │   ├── admin/page.tsx      # Admin portal: +/- financial ledger, tailor approvals & orders
│   │   ├── sitemap.ts          # Dynamic XML sitemap
│   │   └── robots.ts           # Search engine & AI crawler rules (GEO)
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── StudioScene.tsx     # R3F canvas, procedural HDR Lightformer IBL softboxes, damped camera
│   │   │   ├── ThobeModel.tsx      # Couture 3D garment (AO pleats, curved collar, raglan sleeves, tassel sway)
│   │   │   └── fabricTextures.ts   # Sobel normal, roughness & color PBR weave + raised embroidery maps
│   │   ├── home/               # HeroCarousel, RegionalStyleGrid, FeaturedProducts (12 curated), Heritage/GEO
│   │   └── layout/             # SiteHeader, BottomNav, SiteFooter, CartDrawer, SearchAndQuickView, ImageViewerModal, LanguageSync
│   ├── lib/
│   │   ├── catalog.ts          # 9 regional cuts, 21 distinct Al Telal-inspired thobes, fabrics (8–20 OMR)
│   │   ├── countries.ts        # 7-country currency engine & formatting helpers
│   │   ├── i18n.ts             # Bilingual EN/AR copy dictionary
│   │   └── seo.ts              # JSON-LD structured data builders, live Sohar phone (+968 9956 8238) & WhatsApp
│   └── store/
│       ├── useStore.ts         # Persistent storefront & 3D customizer store (with cm/in converter)
│       └── usePortalStore.ts   # Persistent 3-role auth, orders, update requests & admin ledger store
├── AGENTS.md                   # Automated workflow & git conventions for agents
├── .env.example                # NEXT_PUBLIC_SITE_URL template for Vercel/custom domain
└── next.config.mjs             # Unoptimized images & Three.js transpile config
```

### Data Flow
1. **Global Preferences:** `useStore` persists `lang`, `countryCode`, `cart`, and `wishlist` in `localStorage`. `LanguageSync` keeps `<html lang dir>` synchronized.
2. **Dynamic Pricing:** Every price is stored in base `OMR` inside `src/lib/catalog.ts` and converted dynamically on render through `src/lib/countries.ts`.
3. **3D Studio Sync:** URL query parameters (`?cut=`, `?fabric=`, `?color=`, `?step=`) hydrate the configurator on load for deep links and shareable builds, while React Three Fiber animates camera presets smoothly on step changes.
4. **Checkout Handoff:** Both the studio and `CartDrawer` compile selected specs, measurements, and converted prices into a pre-filled WhatsApp confirmation link for instant master-tailor verification.
