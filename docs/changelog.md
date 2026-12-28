# Changelog

All notable changes to **Mobin Gents Tailor (خياط مبين)** are documented in this file.

## [1.5.1] - 2026-12-28
### Added
- Generated **11 pixel-aligned, identical-human, identical-pose real studio photographs** in `public/images/studio/` (`omani-classic`, `omani-gov`, `emirati`, `saudi`, `qatari`, `kuwaiti-classic`, `kuwaiti-gov`, `kuwaiti-contrast`, `bahraini-abboodi` V-gap, `bahraini-abboodi-box` Sharp Box, and `bahraini-abboodi-emirati` mix-and-match combo).
- Created **`SameModelPhotoPreview`** (`src/components/customize/SameModelPhotoPreview.tsx`) with smooth `Full` / `Collar Zoom` (`scale-[2.25]` focused on collar & buttons), fullscreen zoom viewer, and live tailor measurement callouts (`Height`, `Kadh`, `Gola`, `Hata`, `Chest`, `Maja`, `Cuff`, `Hem`) overlaid beside the real human photo.
- Upgraded **4 macro fabric swatch photos** (`fabric-zenith-twill.jpg`, `fabric-batinah-linen.jpg`, `fabric-swiss-poplin.jpg`, `fabric-uk-herringbone.jpg`) with freshly generated ultra-sharp studio macro photography.

### Fixed
- Eliminated ugly solid bright white borders on `/customize` dock buttons caused by invalid Tailwind v3 opacity classes (`border-white/12`, `bg-gold/18`, `bg-charcoal/88` falling back to `currentColor`), replacing them with soft translucent `border-white/10`, `bg-white/[0.04]`, and `border-gold/60 bg-gold/15` styling.

### Removed
- Deleted SVG cartoon figure (`src/components/customize/ThobeFigurePreview.tsx`).

## [1.5.0] - 2026-12-28
### Added
- Created **`ThobeFigurePreview`** (`src/components/customize/ThobeFigurePreview.tsx`): consistent **same-person, same-pose interactive bespoke preview** so the human model and position never change when switching cuts — only the collar, gap, buttons, chest/placket, cuffs, pockets, lower drape, weave texture, and fabric/accent colors change live.
- Added **`cutRules.ts`** (`src/components/customize/cutRules.ts`) encoding the **locked name-defining signature** of all 9 cuts from the marked reference photos, plus independent mix-and-match chest/placket & hand/cuff options.
- Added **live tailor measurement callout lines beside the human figure** (`Height`, `Shoulder/Kadh`, `Neck/Gola`, `Sleeve/Hata`, `Chest`, `Waist/Maja`, `Cuff`, `Hem`).
- Added **close-shot macro fabric swatch photos side-by-side with color swatches** inside the `Fabric` tab and active preview badge (tap to zoom fullscreen).

### Changed
- Combined **`Cut` and `Details` into one unified `Design` tab** (3-tab studio: `Design`, `Fabric`, `Fit`) showing the fixed identity at the top and mix-and-match customizations below (e.g., keeping Bahraini Abboodi V-cut while pairing an Emirati chest tarboosh).
- Changed default `sizeMode` in `useStore.ts` from `standard` (`S/M/L`) to **`custom`** tailor measurements with `in ↔ cm` auto-conversion.
- Updated WhatsApp export & cart summary tags to include fixed cut identity, chest/cuff mix-and-match specs, and all 8 custom tailor measurements.

## [1.4.4] - 2026-12-28
### Added
- Added Google Search Console HTML verification file (`public/google69d2da68964784c9.html`) served at `/google69d2da68964784c9.html` for `https://khayatmubeen.vercel.app/`.

## [1.4.3] - 2026-12-28
### Added
- Added 6 macro fabric swatch sample images (`public/images/fabric-*.jpg`) wired to `FABRICS` (`sampleImage`) in `src/lib/catalog.ts` and displayed on `/fabrics` with click-to-zoom fullscreen preview via `ImageViewerModal`.
- Created bilingual **Blog / Tailoring Journal** at `/blog` and full SEO/GEO pillar article `/blog/types-of-thobes-explained` comparing Moroccan, Saudi, Emirati, Omani, Qatari, Kuwaiti (Gov), and Bahraini Abboodi thobes with a Quick Comparison table, style breakdowns, "Which thobe should I choose?" guide, FAQs, and `Article` JSON-LD.
- Linked `/blog` in `SiteHeader`, `SiteFooter`, and `src/app/sitemap.ts`.

## [1.4.2] - 2026-12-28
### Changed
- Corrected flagship shop location across all UI copy, metadata, JSON-LD schema (`postalCode: "324"`, `24.8033, 56.4370`), catalog, portal seed data, and documentation from Sohar to **Aqar, Shinas, Al Batinah North, Oman (العقر، شناص، عُمان)**.

## [1.4.1] - 2026-12-28
### Fixed
- Updated `SITE_URL` in `src/lib/seo.ts` to auto-detect `VERCEL_PROJECT_PRODUCTION_URL` when `NEXT_PUBLIC_SITE_URL` is unset, preventing `canonical`, `sitemap.xml`, and `robots.txt` from pointing to an unpurchased domain.
- Added `khayatmubeen`, `Khayat Mubeen`, `Mubin Gents Tailor`, and `Mubeen Gents Tailor` spelling variants to JSON-LD `alternateName` and `layout.tsx` metadata keywords.

## [1.4.0] - 2026-12-28
### Changed
- Rebuilt `/customize` as a **zero-WebGL, fixed, zero-scroll Bespoke Spec Studio** pairing zoomable authentic cut reference photography with a clean **Textual Specification Sheet** (`Fabric & Colors`, `Tailoring Details`, and 8-point `Measurements Summary` with `in ↔ cm` conversion).
- Updated WhatsApp order export in `/customize` to include the complete structured textual specification and measurements summary.
- Updated storefront, quick view, cart, heritage, fabrics, metadata, and JSON-LD schema copy to remove procedural `3D` / `macro zoom` / remaining `Muscat` references so all copy is honest and Sohar-anchored.
- Added user preference rule in `AGENTS.md`: skip automated browser QA tests and background dev servers on large tasks so the user can test directly.

### Removed
- Removed `src/components/3d/` (`StudioScene.tsx`, `ThobeModel.tsx`, `fabricTextures.ts`) after procedural Three.js clothing did not meet photorealism expectations; real CLO3D / Marvelous Designer `.glb` scans remain unchecked in Sprint 7.

## [1.3.0] - 2026-12-28
### Added
- Generated 12 new distinct Al Telal-inspired editorial thobe photos and expanded `PRODUCTS` catalog to **21 unique designs** across Omani, Emirati, Saudi, Qatari, Kuwaiti, Bahraini/Abboodi, and Kids categories (Aqua Peacock Emirati, Royal Blue Qatari, Espresso Taupe Qatari, Forest Emerald Kuwaiti, Platinum Pinstriped Kuwaiti Gov Shirt Collar, Maroon Sharp-Box Abboodi, Midnight Navy V-Notch Abboodi, Olive & Slate-Blue Omani, Navy & Sage-Gold Saudi).
- Procedural HDR Studio Softbox IBL (`<Environment>` + `<Lightformer>`) inside `StudioScene.tsx` with zero external CDN dependencies and seamless photography cyclorama floor.
- Sobel tangent-space **Normal Maps, Roughness Maps & Color Micro-Variation** in `fabricTextures.ts`, plus raised Sanjaf embroidery normal map.
- Couture 3D upgrades in `ThobeModel.tsx`: baked vertex Ambient Occlusion in gravity drape pleats & sleeves, raglan-seated shoulder curves, curved wraparound folded shirt collar ribbon (Qatari & Kuwaiti Gov), curved chest plackets, beveled couture buttons, woven gold collar tag, double-stitched hem welt, and gentle pendulum tassel sway.

### Changed
- Replaced placeholder shop phone/WhatsApp with the live Sohar shop number **`+968 9956 8238`** across `src/lib/seo.ts`, UI call buttons, WhatsApp links, and seeded Admin profile.
- Rebuilt `/customize` as a **fixed, zero-scroll, ultra-compact full-viewport studio (`h-[100dvh] overflow-hidden`)** with image-free pill controls, mobile sub-tabs, and pinned `Approx. Total` / `Add to Bag` / `WhatsApp` / `Call` bar.
- Curated a balanced 12-item multi-color selection on the homepage with a `View All 21 Designs` link to `/collections`.

### Fixed
- Eliminated glossy plastic reflection / moiré banding on 3D cotton & wool by correcting `roughnessMap` multiplication and tuning diffused neutral HDR softbox lighting (`environmentIntensity: 0.42`, `metalness: 0`, `roughness: 0.88–0.96`).
- Sculpted broad tailored horizontal shoulders with rounded shoulder cap spheres blending seamlessly into sleeves, tucked the inner neck cavity strictly inside the collar ring, removed floating shoulder seam boxes, and synced the curved placket profile exactly to the chest slope.
- Defaulted `/customize` to open directly facing the front embroidery/collar view (`autoSpin: false`) and pulled the `Fit` camera slightly back so blueprint callouts never clip.
- Shortened `Omani Official` / `Kuwaiti Official` mobile pill labels to `Omani Gov` / `Kuwaiti Gov` to prevent truncation on 390px viewports, and polished FAQ copy wording.

## [1.2.0] - 2026-12-28
### Added
- Prominent bilingual header logo displaying both Arabic (`خياط مبين`) and English (`MOBIN`).
- Mobile bottom navigation bar (`BottomNav`) featuring a central elevated **Scissors + Ruler** Customize Thobe button.
- Full-screen press-and-hold / long-press zoomable Image Viewer modal (`ImageViewerModal`) with top-left Back button, wheel/button/double-tap zoom, and pan.
- **3-Role Account & Order Portal** powered by `usePortalStore`:
  - `/login` — Customer instant signup + simulated Google Sign-In, Tailor registration (pending Admin approval), and Admin login-only access (linked in mobile slider drawer & footer).
  - `/dashboard` — Customer editable profile, order tracking, 24-hour direct edit window before stitching, and post-stitching Update Requests.
  - `/tailor` — Approval gate, production status workflow, customer update request Approve/Reject, and direct Call/WhatsApp.
  - `/admin` — Financial Ledger (`+` Revenue, `-` Expenses, Net Profit), Tailor approval queue, and full order management.
- Added **Kuwaiti Government Standard (Shirt Collar)** as a dedicated regional cut.
- Added sensitive 3D collar controls: **Abboodi / Bahraini Center Collar Gap** (`V-Shape Notch` vs `Sharp Box`), **Collar Button Count** (`0`, `1`, `2`), and **Lower Drape Cut** (`Classic` vs `Emirati Flow`).
- Added live `cm` ↔ `in` unit conversion plus `Cuff / Wrist` and `Bottom Flare` blueprint measurements.
- Added clickable direct phone call (`tel:`) buttons across header, footer, quick view, studio, and dashboards.

### Changed
- Re-calibrated all tailoring and fabric prices to realistic Sohar levels: average **10–15 OMR** (budget ~8–9 OMR, luxury wool ~18–20 OMR).
- Updated all location copy and JSON-LD schema to reflect **Sohar flagship only** (removed Muscat branch claims).
- Removed fixed shop opening hours across UI and SEO schema so irregular late hours are never inaccurate.
- Made `/customize` studio and Quick View modal fully mobile-responsive with persistent top-left Back buttons.
- Expanded `/collections` tabs to explicit regional styles (`Omani`, `Emirati`, `Saudi`, `Qatari`, `Kuwaiti`, `Bahraini / Abboodi`, `Kids`).

## [1.1.0] - 2026-12-28
### Added
- Created `docs/about-project.md`, `docs/Backlog.md`, `docs/changelog.md`, and root `AGENTS.md`.

## [1.0.0] - 2026-12-27
### Added
- Initial Next.js 14 bilingual (EN / AR RTL) storefront, 13 generated editorial visuals, 7-country currency engine, interactive 3D Bespoke Thobe Studio, Cart Drawer with WhatsApp checkout, and International SEO/GEO setup.
