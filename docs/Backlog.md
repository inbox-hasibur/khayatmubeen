# Project Backlog — Mobin Gents Tailor (خياط مبين)

Modular sprint-wise tracking of implemented and upcoming features.

---

## Sprint 1 — Foundation, Design System & Storefront Shell
- [x] Initialize Next.js 14 (App Router), TypeScript, and Tailwind CSS
- [x] Configure luxury palette (`#121212` Charcoal, `#F5F1EB` Desert Sand, `#FFFFFF` Ivory, `#C5A059` Gold)
- [x] Load bilingual Google Fonts (`Playfair Display`, `Plus Jakarta Sans`, `Amiri`, `Cairo`)
- [x] Full English / Arabic (`dir="rtl"`) toggle with automatic font & layout mirroring
- [x] Rotating top announcement bar inspired by Al Telal
- [x] Sticky header with utility controls, search modal, wishlist counter, cart counter, and highlighted 3D Studio CTA
- [x] Luxury multi-column footer with newsletter signup, showroom info, payment badges, and country/currency bar

## Sprint 2 — Multi-Country & Multi-Currency Engine
- [x] Default currency set to Oman (`OMR ر.ع.`)
- [x] Support for UAE (`AED`), Qatar (`QAR`), Saudi Arabia (`SAR`), Bahrain (`BHD`), Kuwait (`KWD`), and USA (`USD`)
- [x] Auto-conversion of all product cards, studio totals, shipping thresholds, and cart subtotals
- [x] Persist selected country and currency in `localStorage` via Zustand
- [x] Clean non-duplicated currency dropdown labels and dynamic footer payment badge

## Sprint 3 — Editorial Storefront, Heritage & Catalog Pages
- [x] Generate 13 custom luxury editorial images for heroes, regional cuts, fabrics, kids, and Sohar atelier
- [x] Full-bleed Hero Carousel with Framer Motion transitions and crisp white overlay contrast
- [x] Shop by Regional Cut grid (all 8 cuts including Omani Official Government Standard)
- [x] Featured Ready-Made & Seasonal collection grid with wishlist, quick-view, and direct 3D launch
- [x] Dedicated `/collections` filterable catalog page
- [x] Dedicated `/fabrics` luxury fabric library with seasonal filters and GSM specs
- [x] Dedicated `/heritage` page with 38-year timeline, metrics, showrooms, and verified Sohar/Muscat/GCC testimonials
- [x] Slide-over `CartDrawer` with free shipping progress bar and WhatsApp order confirmation

## Sprint 4 — Interactive 3D Bespoke Thobe Studio (`/customize`)
- [x] React Three Fiber + Three.js studio scene with illuminated gold pedestal and 3-point lighting
- [x] Procedural HTML5 canvas PBR fabric weave bump textures (Toyobo, Poplin, Twill, Wool, Linen, Herringbone)
- [x] Procedural Omani geometric Sanjaf embroidery canvas texture
- [x] Modular 3D silhouettes matching all 8 regional cuts (Omani Classic, Omani Gov, Emirati, Saudi, Qatari, Kuwaiti Classic, Kuwaiti Contrast Trim, Bahraini Abboodi)
- [x] Smooth automated camera choreography: Full-body 3/4, Front/Side/Back/360° Spin, Collar Zoom, Fabric Macro Zoom, and Blueprint Fit View
- [x] Micro-details panel (shade, collar, placket, buttons, cuff, pockets, tassel/trim/embroidery accent colors)
- [x] Season-filterable fabric library with live macro zoom switching
- [x] Standard (`S–3XL`) and Custom (`cm`/`in`) measurements with live 3D blueprint rings and callouts
- [x] Sohar & Muscat home/showroom fitting appointment option
- [x] Shareable build URL parameters (`?cut=`, `?fabric=`, `?color=`, `?step=`) and direct WhatsApp build export
- [x] Frosted dark HUD backing for legibility on white macro views and corrected modal/drawer z-index layering

## Sprint 5 — International Technical SEO & GEO
- [x] Next.js Metadata API with localized titles, descriptions, OpenGraph, and Twitter cards
- [x] `hreflang` alternates (`en-OM`, `ar-OM`, `en-AE`, `en-QA`, `en-SA`, `en-BH`, `en-KW`, `en-US`, `x-default`)
- [x] JSON-LD `ClothingStore` / `LocalBusiness` schema (`foundingDate: "1988"`, Sohar geo coordinates, `AggregateRating`)
- [x] JSON-LD `ItemList` / `Product`, `Service` / `OfferCatalog`, and `FAQPage` schemas
- [x] Authoritative GCC regional comparison table and FAQ accordion for AI search engine citations
- [x] Dynamic `sitemap.ts` and `robots.ts` explicitly allowing Google and AI crawlers (`GPTBot`, `PerplexityBot`, `Google-Extended`, `ClaudeBot`)

## Sprint 6 — Pre-Launch Business Integration & Enhancements (Remaining)
- [ ] Replace placeholder `WHATSAPP_NUMBER` in `src/lib/seo.ts` with the shop's live Sohar WhatsApp number
- [ ] Update exact street address / Google Maps coordinates for Sohar showroom and Muscat fitting desk
- [ ] Connect custom domain in Vercel and set production `NEXT_PUBLIC_SITE_URL` environment variable
- [ ] Add real customer photos and additional verified Sohar/Muscat reviews as they are collected
- [ ] Integrate online payment gateway (e.g., Thawani / Stripe) when ready to move beyond WhatsApp order confirmation
- [ ] Add customer order history / saved measurement profile accounts with cloud database
- [ ] Add dedicated photography for secondary ready-made variants (to further differentiate homepage cards)
- [ ] Add admin/CMS panel for updating fabrics, prices, and seasonal drops without code edits
