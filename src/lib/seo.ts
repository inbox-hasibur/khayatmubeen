import { GEO_FAQS, PRODUCTS, REGIONAL_CUTS } from "./catalog";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://khayatmubeen.com");

export const WHATSAPP_NUMBER = "96899568238";
export const SHOP_PHONE_TEL = "+96899568238";
export const SHOP_PHONE_DISPLAY = "+968 9956 8238";

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ClothingStore", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: "Mobin Gents Tailor | خياط مبين",
    alternateName: [
      "khayatmubeen",
      "Khayat Mubeen",
      "Khayat Mobin",
      "Mubin Gents Tailor",
      "Mubeen Gents Tailor",
      "Mobins Gents Tailor",
      "Mobin Tailor Oman",
      "Mubin Tailor Shinas",
      "Khayat Mubeen Aqar Shinas",
      "خياط مبين العقر شناص",
    ],
    description:
      "Heritage luxury gents tailoring house established in 1988 in Al Aqar, Shinas, Oman (38 years of excellence). Specializing in bespoke Omani Dishdasha (Classic & Official Government Standard), Emirati Kandura, Qatari Thobe, Saudi Thobe, Kuwaiti Dishdasha (Classic, Contrast & Government Shirt Collar), and Bahraini Abboodi Thobe with online custom specification ordering and worldwide express shipping. Approximate bespoke pricing 10–15 OMR (8–20 OMR depending on fabric and measurements).",
    url: SITE_URL,
    telephone: SHOP_PHONE_TEL,
    foundingDate: "1988",
    priceRange: "OMR 8–20",
    currenciesAccepted: "OMR, AED, QAR, SAR, BHD, KWD, USD",
    paymentAccepted: "Cash, Card, Bank Transfer, Apple Pay",
    image: `${SITE_URL}/images/hero-omani.jpg`,
    logo: `${SITE_URL}/images/hero-studio-3d.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al Aqar",
      addressLocality: "Shinas",
      addressRegion: "Al Batinah North",
      postalCode: "324",
      addressCountry: "OM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.8033,
      longitude: 56.437,
    },
    areaServed: [
      { "@type": "Place", name: "Al Aqar, Shinas" },
      { "@type": "City", name: "Shinas" },
      { "@type": "City", name: "Sohar" },
      { "@type": "Country", name: "Oman" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Bahrain" },
      { "@type": "Country", name: "Kuwait" },
      { "@type": "Country", name: "United States" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "648",
      bestRating: "5",
      worstRating: "1",
    },
    knowsAbout: [
      "Omani Dishdasha Tailoring",
      "Government Standard Omani Dishdasha",
      "Emirati Kandura",
      "Qatari Thobe",
      "Saudi Thobe",
      "Kuwaiti Dishdasha",
      "Kuwaiti Government Standard Shirt Collar",
      "Bahraini Abboodi Thobe Open Collar",
      "Japanese Toyobo Fabric",
      "Swiss Cotton Poplin",
      "Italian Merino Wool Thobes",
    ],
  };
}

export function getProductsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: `${product.nameEn} | ${product.nameAr}`,
        image: `${SITE_URL}${product.image}`,
        description: product.descriptionEn,
        brand: {
          "@type": "Brand",
          name: "Mobin Gents Tailor | خياط مبين",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/customize${product.cutId ? `?cut=${product.cutId}` : ""}`,
          priceCurrency: "OMR",
          price: product.priceOMR.toFixed(3),
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: "Mobin Gents Tailor",
          },
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating.toFixed(1),
          reviewCount: String(product.reviewsCount),
        },
      },
    })),
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GEO_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.questionEn,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answerEn,
      },
    })),
  };
}

export function getCutsOfferJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Bespoke Thobe & Dishdasha Specification Studio",
    provider: {
      "@type": "LocalBusiness",
      name: "Mobin Gents Tailor | خياط مبين",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Regional GCC Tailoring Cuts",
      itemListElement: REGIONAL_CUTS.map((cut) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${cut.nameEn} (${cut.nameAr})`,
          description: cut.descriptionEn,
        },
        priceCurrency: "OMR",
        price: cut.basePriceOMR.toFixed(3),
      })),
    },
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
