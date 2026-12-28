import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Types of Thobes Explained: Moroccan vs Saudi vs Emirati vs Omani",
  description:
    "Compare Moroccan (Gandoura, Kaftan, Djellaba), Saudi, Emirati Kandura, Omani Dishdasha, Qatari, Kuwaiti, and Bahraini Abboodi thobes — neckline, key details, best occasions, sizing, and FAQs.",
  keywords: [
    "Types of Thobes",
    "Moroccan vs Saudi vs Emirati vs Omani thobe",
    "Omani Dishdasha vs Emirati Kandura",
    "Qatari thobe vs Saudi thobe",
    "Kuwaiti shirt collar dishdasha",
    "Bahraini Abboodi thobe",
    "Thobe vs Jubba",
    "Mobin Gents Tailor",
    "خياط مبين",
  ],
  alternates: {
    canonical: `${SITE_URL}/blog/types-of-thobes-explained`,
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/blog/types-of-thobes-explained`,
    title: "Types of Thobes Explained: Moroccan vs Saudi vs Emirati vs Omani",
    description:
      "Quick comparison table and master-tailor guide explaining Moroccan, Saudi, Emirati, Omani, Qatari, Kuwaiti, and Bahraini thobes.",
    images: [{ url: "/images/hero-gcc.jpg", width: 1408, height: 768 }],
  },
};

export default function TypesOfThobesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Types of Thobes Explained: Moroccan vs Saudi vs Emirati vs Omani",
    description:
      "Comprehensive comparison of Moroccan, Saudi, Emirati, Omani, Qatari, Kuwaiti, and Bahraini Abboodi thobes with neckline details, best occasions, and sizing FAQs.",
    image: `${SITE_URL}/images/hero-gcc.jpg`,
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    author: {
      "@type": "Organization",
      name: "Mobin Gents Tailor | خياط مبين",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Mobin Gents Tailor | خياط مبين",
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {children}
    </>
  );
}
