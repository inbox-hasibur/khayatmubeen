import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Amiri, Cairo } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import CartDrawer from "@/components/layout/CartDrawer";
import SearchAndQuickView from "@/components/layout/SearchAndQuickView";
import LanguageSync from "@/components/layout/LanguageSync";
import { SITE_URL, getLocalBusinessJsonLd, getFaqJsonLd } from "@/lib/seo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  weight: ["400", "700"],
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Mobin Gents Tailor | خياط مبين — Bespoke Omani Dishdasha, Qatari & Saudi Thobe | Sohar, Oman",
    template: "%s | Mobin Gents Tailor — خياط مبين",
  },
  description:
    "Established in 1988 in Sohar, Oman (38 years of excellence). Mobin Gents Tailor (خياط مبين) crafts bespoke Omani Dishdasha (Classic & Official Government Standard), Emirati Kandura, Qatari Thobe, Saudi Thobe, Kuwaiti & Bahraini Abboodi Thobes. Interactive 3D Bespoke Studio with Japanese Toyobo, Swiss Cotton & Italian Wool. Worldwide express shipping.",
  keywords: [
    "Mobin Gents Tailor",
    "خياط مبين",
    "Khayat Mobin Sohar",
    "Omani Dishdasha",
    "دشداشة عمانية",
    "Government Standard Omani Dishdasha",
    "Best Tailor in Sohar",
    "Best Tailor in Muscat",
    "Qatari Thobe",
    "Saudi Thobe",
    "Emirati Kandura",
    "Kuwaiti Dishdasha",
    "Bahraini Abboodi Thobe",
    "Japanese Toyobo Dishdasha",
    "3D Custom Thobe Builder",
  ],
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-OM": `${SITE_URL}/?lang=en&country=OM`,
      "ar-OM": `${SITE_URL}/?lang=ar&country=OM`,
      "en-AE": `${SITE_URL}/?lang=en&country=AE`,
      "en-QA": `${SITE_URL}/?lang=en&country=QA`,
      "en-SA": `${SITE_URL}/?lang=en&country=SA`,
      "en-BH": `${SITE_URL}/?lang=en&country=BH`,
      "en-KW": `${SITE_URL}/?lang=en&country=KW`,
      "en-US": `${SITE_URL}/?lang=en&country=US`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_OM",
    alternateLocale: ["ar_OM", "en_AE", "en_QA", "en_SA"],
    url: SITE_URL,
    siteName: "Mobin Gents Tailor | خياط مبين",
    title: "Mobin Gents Tailor (خياط مبين) — 38 Years of Omani Tailoring Mastery",
    description:
      "Bespoke Omani Dishdasha, Emirati Kandura, Qatari, Saudi, Kuwaiti & Bahraini Abboodi Thobes crafted in Sohar, Oman since 1988. Customize in 3D & ship worldwide.",
    images: [
      {
        url: "/images/hero-omani.jpg",
        width: 1408,
        height: 768,
        alt: "Mobin Gents Tailor Sohar Oman — Heritage Omani Dishdasha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobin Gents Tailor | خياط مبين — Bespoke 3D Thobe Studio",
    description:
      "38 Years of Heritage Tailoring in Sohar, Oman. Customize Omani, Emirati, Qatari, Saudi & Kuwaiti cuts in 3D.",
    images: ["/images/hero-omani.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = getLocalBusinessJsonLd();
  const faqSchema = getFaqJsonLd();

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${playfair.variable} ${jakarta.variable} ${amiri.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-screen bg-sand text-charcoal antialiased">
        <LanguageSync />
        <SiteHeader />
        <main className="min-h-[70vh]">{children}</main>
        <SiteFooter />
        <CartDrawer />
        <SearchAndQuickView />
      </body>
    </html>
  );
}
