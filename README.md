# Mobin Gents Tailor | خياط مبين

Luxury bilingual (English & Arabic RTL) e-commerce storefront and interactive **3D Bespoke Thobe Studio** for **Mobin Gents Tailor (خياط مبين)** — established 1988 in Sohar, Oman (38 years of tailoring mastery).

## Features

- **Al Telal-Inspired Editorial Storefront (`/`)** — Deep Royal Charcoal (`#121212`), Warm Desert Sand (`#F5F1EB`), Crisp Ivory (`#FFFFFF`), and Brushed Omani Gold (`#C5A059`).
- **Interactive 3D Bespoke Thobe Studio (`/customize`)** — Built with React Three Fiber, Three.js, and procedural HTML5 canvas PBR fabric textures:
  - **All 7+ GCC Regional Silhouettes:** Omani Classic, Omani Government Standard, Emirati Kandura, Saudi Royal Thobe, Qatari Executive Thobe, Kuwaiti Classic, Kuwaiti Contrast Trim, and Abboodi / Bahraini Heritage Thobe.
  - **Automated Camera Choreography:** 3/4 establishing view, collar & neckline dolly zoom, real-time fabric weave macro zoom, and straight-on blueprint measurement overlay mode.
  - **Shareable Builds & WhatsApp Direct Order:** Encodes customization into shareable URL parameters and generates pre-formatted WhatsApp order summaries.
- **Full Bilingual RTL Support (`EN / العربية`)** — Switches fonts dynamically (`Playfair Display` + `Plus Jakarta Sans` for EN; `Amiri` + `Cairo` for AR).
- **Multi-Country & Multi-Currency Engine** — Default **Oman (`OMR ر.ع.`)**, plus **UAE (`AED`), Qatar (`QAR`), Saudi Arabia (`SAR`), Bahrain (`BHD`), Kuwait (`KWD`), and USA (`USD`)**, persisted in `localStorage`.
- **International Technical SEO & GEO** — Dynamic Next.js Metadata API, `hreflang` tags, `sitemap.xml`, `robots.txt` welcoming Google & AI search crawlers (`GPTBot`, `PerplexityBot`, `Google-Extended`), and JSON-LD `ClothingStore`/`LocalBusiness` (`foundingDate: 1988`), `Product`, `Service`, and `FAQPage` schemas.

## Free Vercel Deployment & Custom Domain Swap

1. Push this repository to GitHub (`inbox-hasibur/khayatmubeen`).
2. Import it into [Vercel](https://vercel.com) (Hobby free plan — zero extra config needed).
3. Initially set `NEXT_PUBLIC_SITE_URL` to your free `https://your-project.vercel.app` URL.
4. Once you purchase your domain (e.g., `khayatmubeen.com`), add it under **Vercel → Settings → Domains**, update `NEXT_PUBLIC_SITE_URL=https://khayatmubeen.com`, and redeploy.

## Updating Business Contact Info

- Update your live Sohar WhatsApp number in [`src/lib/seo.ts`](src/lib/seo.ts) (`WHATSAPP_NUMBER`).
- Update street address or showroom hours in [`src/lib/seo.ts`](src/lib/seo.ts) and [`src/components/layout/SiteFooter.tsx`](src/components/layout/SiteFooter.tsx).
