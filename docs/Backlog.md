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
- [x] Generate 13 custom luxury editorial images for heroes, regional cuts, fabrics, kids, and Sohar atelier
- [x] Full-bleed Hero Carousel with Framer Motion transitions
- [x] Press-and-hold (long-press) full-screen zoomable Image Viewer popup (`ImageViewerModal`) with top-left Back button, zoom +/-, double-tap & wheel zoom
- [x] Mobile-responsive Quick View preview modal with persistent top-left Back button
- [x] Explicit regional categories on `/collections` (`Omani`, `Emirati`, `Saudi`, `Qatari`, `Kuwaiti`, `Bahraini / Abboodi`, `Kids`)
- [x] Dedicated `/fabrics` and `/heritage` (Sohar flagship only) pages

## Sprint 4 — Realistic 3D Bespoke Thobe Studio (`/customize`)
- [x] Mobile-responsive 3D Studio viewport with persistent **top-left Back button**
- [x] Procedural HTML5 canvas PBR fabric weave bump textures & Omani Sanjaf embroidery
- [x] All **9 sensitive regional cuts** including **Kuwaiti Government Standard (Shirt Collar)** and **Abboodi / Bahraini**
- [x] Sensitive collar gap selector (**V-Shape Notch** vs **Sharp Box Square Gap** for Abboodi/Bahraini)
- [x] Sensitive **1-button vs 2-button** collar closure identifier & optional **Emirati-style flowing lower drape**
- [x] Live auto-converting `cm` ↔ `in` measurements including **Cuff / Wrist** and **Bottom Flare** on the 3D blueprint overlay
- [x] Shareable build URL parameters, WhatsApp direct export, and one-tap Call button

## Sprint 5 — 3-Role Auth, Orders & Dashboards
- [x] Unified `/login` portal supporting **Customer** (instant signup + Google Auth), **Tailor** (registration pending Admin approval), and **Admin** (login-only, no public registration)
- [x] Admin & Tailor login links placed inside mobile slider drawer and footer
- [x] Customer Dashboard (`/dashboard`): editable profile, order tracking, **24-hour direct edit window**, and post-stitching **Update Request** submission
- [x] Tailor Dashboard (`/tailor`): approval gate screen, status progression, customer update request **Approve / Reject**, and one-tap Call/WhatsApp
- [x] Admin Dashboard (`/admin`): live **Financial Ledger (`+ / -` Revenue, Expenses, Net Profit)**, tailor account approvals, and all-orders control

## Sprint 6 — International SEO & GEO
- [x] Next.js Metadata API, `hreflang` alternates, OpenGraph cards
- [x] JSON-LD `ClothingStore`/`LocalBusiness` (Sohar only, no opening hours, `foundingDate: "1988"`, `priceRange: "OMR 8–20"`), `Product`, `Service`, and `FAQPage`
- [x] Dynamic `sitemap.ts` and AI-crawler-friendly `robots.ts`

## Sprint 7 — Production Backend & Pre-Launch Polish (Remaining)
- [ ] Replace placeholder `WHATSAPP_NUMBER` / `SHOP_PHONE_TEL` in `src/lib/seo.ts` with real live Sohar phone number
- [ ] Connect real cloud database + real Auth (e.g., Supabase / Firebase) to replace local browser persistence for live multi-device Customer/Tailor/Admin syncing
- [ ] Add real payment gateway integration (e.g., Thawani / Stripe)
- [ ] Add real custom domain in Vercel and update `NEXT_PUBLIC_SITE_URL`
- [ ] Add additional real photography from Al Telal-style shoots for even more product card variety
