# Changelog

All notable changes to **Mobin Gents Tailor (خياط مبين)** are documented in this file.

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
