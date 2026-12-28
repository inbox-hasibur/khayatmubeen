"use client";

import Link from "next/link";
import { useRef } from "react";
import { Heart, Eye, Star, Box, ArrowRight, ZoomIn } from "lucide-react";
import { useStore } from "@/store/useStore";
import { PRODUCTS, ProductItem } from "@/lib/catalog";
import { formatExactPrice } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";

export function ProductCard({ product }: { product: ProductItem }) {
  const {
    lang,
    countryCode,
    wishlist,
    toggleWishlist,
    setQuickViewProductId,
    openImageViewer,
  } = useStore();
  const isWished = wishlist.includes(product.id);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heldRef = useRef(false);

  const startHold = () => {
    heldRef.current = false;
    timerRef.current = setTimeout(() => {
      heldRef.current = true;
      openImageViewer(
        product.image,
        lang === "ar" ? product.nameAr : product.nameEn
      );
    }, 420);
  };

  const cancelHold = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <article className="group flex flex-col">
      <div
        className="relative aspect-[3/4] select-none overflow-hidden bg-sand"
        onTouchStart={startHold}
        onTouchEnd={cancelHold}
        onTouchMove={cancelHold}
        onMouseDown={startHold}
        onMouseUp={cancelHold}
        onMouseLeave={cancelHold}
        onContextMenu={(e) => {
          e.preventDefault();
          openImageViewer(
            product.image,
            lang === "ar" ? product.nameAr : product.nameEn
          );
        }}
      >
        <img
          src={product.image}
          alt={lang === "ar" ? product.nameAr : product.nameEn}
          onClick={() => {
            if (!heldRef.current) setQuickViewProductId(product.id);
          }}
          className="h-full w-full cursor-pointer object-cover object-top transition duration-700 group-hover:scale-105"
        />

        {product.badgeEn && (
          <span className="pointer-events-none absolute start-3 top-3 bg-charcoal/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
            {lang === "ar" ? product.badgeAr : product.badgeEn}
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute end-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            aria-label="Toggle wishlist"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition ${
              isWished
                ? "bg-gold text-charcoal"
                : "bg-ivory/90 text-charcoal hover:bg-gold hover:text-charcoal"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isWished ? "fill-charcoal" : ""}`} />
          </button>
          <button
            type="button"
            aria-label="Zoom fullscreen"
            onClick={(e) => {
              e.stopPropagation();
              openImageViewer(
                product.image,
                lang === "ar" ? product.nameAr : product.nameEn
              );
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-charcoal hover:text-gold"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Quick view"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProductId(product.id);
            }}
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-charcoal hover:text-gold sm:flex"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom slide-up bar */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full gap-1.5 bg-charcoal/90 p-2 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            className="flex-1 bg-ivory py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal transition hover:bg-sand"
          >
            {lang === "ar" ? "عرض سريع" : "Select Options"}
          </button>
          {product.cutId && (
            <Link
              href={`/customize?cut=${product.cutId}${
                product.fabricId ? `&fabric=${product.fabricId}` : ""
              }`}
              className="inline-flex items-center justify-center bg-gold px-3 text-charcoal transition hover:bg-gold-light"
              title={lang === "ar" ? "تخصيص القصة والمقاس" : "Customize specs"}
            >
              <Box className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-gold text-gold" />
            <strong className="font-medium text-charcoal">
              {product.rating.toFixed(1)}
            </strong>
            <span>({product.reviewsCount})</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full border border-black/15"
              style={{ backgroundColor: product.colorHex }}
            />
            {lang === "ar" ? product.colorNameAr : product.colorNameEn}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-base font-medium leading-snug text-charcoal sm:text-lg">
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            className="text-start transition hover:text-gold-dark"
          >
            {lang === "ar" ? product.nameAr : product.nameEn}
          </button>
        </h3>

        <div className="mt-1.5 flex items-center gap-2 text-sm">
          <span className="font-semibold tabular-nums text-charcoal">
            {formatExactPrice(product.priceOMR, countryCode, lang)}
          </span>
          {product.compareAtOMR && (
            <span className="text-xs tabular-nums text-muted line-through">
              {formatExactPrice(product.compareAtOMR, countryCode, lang)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProducts() {
  const lang = useStore((s) => s.lang);
  const featuredIds = [
    "prod-omani-royal-white",
    "prod-omani-olive-gold",
    "prod-emirati-peacock",
    "prod-emirati-charcoal",
    "prod-saudi-navy",
    "prod-saudi-sage-gold",
    "prod-qatari-espresso",
    "prod-qatari-royal-blue",
    "prod-kuwaiti-emerald",
    "prod-kuwaiti-gov-striped",
    "prod-bahraini-maroon-box",
    "prod-bahraini-navy-v",
  ];
  const featuredList = featuredIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is ProductItem => Boolean(p));

  return (
    <section className="sand-surface py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              {lang === "ar"
                ? "اضغط مطولاً على أي صورة للتكبير الكامل"
                : "PRESS & HOLD ANY IMAGE TO ZOOM FULLSCREEN"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-charcoal md:text-4xl">
              {UI_TEXT.sections.bestSellingTitle[lang]}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {lang === "ar"
                ? "متوسط الأسعار ١٠–١٥ ر.ع. (يختلف حسب القماش والمقاس)."
                : "Average 10–15 OMR — varies slightly by fabric & measurements."}
            </p>
          </div>

          <Link
            href="/collections"
            className="editorial-link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:text-gold-dark"
          >
            <span>
              {lang === "ar"
                ? `عرض جميع التصاميم (${PRODUCTS.length})`
                : `View All ${PRODUCTS.length} Designs`}
            </span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {featuredList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
