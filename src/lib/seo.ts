import { GEO_FAQS, PRODUCTS, REGIONAL_CUTS } from "./catalog";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://khayatmubeen.com";

export const WHATSAPP_NUMBER = "96891234567"; // Placeholder ready for owner's live Sohar WhatsApp number

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ClothingStore", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: "Mobin Gents Tailor | خياط مبين",
    alternateName: [
      "Khayat Mobin",
      "خياط مبين صحار",
      "Mobin Tailor Oman",
      "Mobins Gents Tailor",
    ],
    description:
      "Heritage luxury gents tailoring house established in 1988 in Sohar, Oman (38 years of excellence). Specializing in bespoke Omani Dishdasha (Classic & Official Government Standard), Emirati Kandura, Qatari Thobe, Saudi Thobe, Kuwaiti Dishdasha, and Bahraini Abboodi Thobe with interactive 3D customization and worldwide express shipping.",
    url: SITE_URL,
    foundingDate: "1988",
    priceRange: "$$",
    currenciesAccepted: "OMR, AED, QAR, SAR, BHD, KWD, USD",
    paymentAccepted: "Cash, Card, Bank Transfer, Apple Pay",
    image: `${SITE_URL}/images/hero-omani.jpg`,
    logo: `${SITE_URL}/images/hero-studio-3d.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al Batinah Highway, Central Souq District",
      addressLocality: "Sohar",
      addressRegion: "Al Batinah North",
      postalCode: "311",
      addressCountry: "OM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.3461,
      longitude: 56.7075,
    },
    areaServed: [
      { "@type": "City", name: "Sohar" },
      { "@type": "City", name: "Muscat" },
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
      "Bahraini Abboodi Thobe",
      "Japanese Toyobo Fabric",
      "Swiss Cotton Poplin",
      "Italian Merino Wool Thobes",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday"],
        opens: "16:00",
        closes: "22:00",
      },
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
    name: "Bespoke 3D Thobe & Dishdasha Tailoring Studio",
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
