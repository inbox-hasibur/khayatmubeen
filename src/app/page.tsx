import HeroCarousel from "@/components/home/HeroCarousel";
import RegionalStyleGrid from "@/components/home/RegionalStyleGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeritageAndGeoSections from "@/components/home/HeritageAndGeoSections";
import { getCutsOfferJsonLd, getProductsJsonLd } from "@/lib/seo";

export default function HomePage() {
  const productsSchema = getProductsJsonLd();
  const cutsSchema = getCutsOfferJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cutsSchema) }}
      />
      <HeroCarousel />
      <RegionalStyleGrid />
      <FeaturedProducts />
      <HeritageAndGeoSections />
    </>
  );
}
