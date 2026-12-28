# Changelog

All notable changes to **Mobin Gents Tailor (خياط مبين)** are documented in this file.

## [1.1.0] - 2026-12-28
### Added
- Created `docs/about-project.md` covering brand concept, problem, solution, tech stack, and architecture.
- Created `docs/Backlog.md` with sprint-wise tracking of implemented and remaining features.
- Created `docs/changelog.md` to track ongoing project evolution.
- Added root `AGENTS.md` defining automated documentation sync and GitHub commit/push rules.

## [1.0.0] - 2026-12-27
### Added
- Complete Next.js 14 bilingual (English & Arabic RTL) storefront modeled after Al Telal Gents Fashion.
- 13 custom editorial images for hero banners, 8 GCC regional cuts, fabric macro, kids Dishdashas, and Sohar atelier heritage.
- Multi-country and multi-currency engine defaulting to Oman (`OMR`) with `AED`, `QAR`, `SAR`, `BHD`, `KWD`, and `USD` conversion persisted in `localStorage`.
- Interactive 3D Bespoke Thobe Studio (`/customize`) built with React Three Fiber, Three.js, and procedural PBR fabric/embroidery textures supporting all 8 regional cuts, collar dolly zoom, fabric macro zoom, and live blueprint measurement overlays.
- Storefront pages: `/`, `/collections`, `/fabrics`, `/heritage`, and `/customize`.
- Slide-over Cart Drawer with free shipping progress bar and pre-filled WhatsApp order confirmation.
- International technical SEO and GEO setup: localized metadata, `hreflang`, JSON-LD (`LocalBusiness`, `Product`, `Service`, `FAQPage`), `sitemap.ts`, and AI-crawler-friendly `robots.ts`.

### Fixed
- Raised Cart Drawer, Search Modal, and Quick View z-index above 3D `<Html>` measurement callouts.
- Added dark frosted glass backing behind the 3D studio HUD for crisp readability during white fabric macro zoom.
- Tucked 3D sleeve shoulder geometry inward and aligned cuff ring accents.
- Removed duplicate currency code labels in header and footer selectors and made the footer currency payment badge dynamic.
- Ensured hero carousel text stays crisp ivory during slide transitions.
