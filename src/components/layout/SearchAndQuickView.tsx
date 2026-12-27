"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X, Star, Box, ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";
import { PRODUCTS, REGIONAL_CUTS, FABRICS } from "@/lib/catalog";
import { formatExactPrice } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";

export default function SearchAndQuickView() {
  const {
    lang,
    countryCode,
    searchOpen,
    setSearchOpen,
    quickViewProductId,
    setQuickViewProductId,
    addToCart,
  } = useStore();

  const [query, setQuery] = useState("");
  const [selectedSize, setSelectedSize] = useState("58");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.nameEn.toLowerCase().includes(q) ||
        p.nameAr.includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        (p.cutId && p.cutId.toLowerCase().includes(q))
    );
  }, [query]);

  const matchingFabrics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return FABRICS.filter(
      (f) =>
        f.nameEn.toLowerCase().includes(q) ||
        f.nameAr.includes(q) ||
        f.originKey.toLowerCase().includes(q)
    );
  }, [query]);

  const activeProduct = PRODUCTS.find((p) => p.id === quickViewProductId);

  return (
    <>
      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-20 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-ivory shadow-2xl">
            <div className="flex items-center border-b border-sand-dark px-5 py-4">
              <Search className="me-3 h-5 w-5 text-gold-dark" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={UI_TEXT.nav.searchPlaceholder[lang]}
                className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close Search"
                onClick={() => setSearchOpen(false)}
                className="text-muted hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5">
              {/* Quick regional chips */}
              <div className="mb-5 flex flex-wrap gap-2">
                {REGIONAL_CUTS.slice(0, 6).map((cut) => (
                  <Link
                    key={cut.id}
                    href={`/customize?cut=${cut.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full border border-sand-dark bg-sand/50 px-3 py-1 text-[11px] font-medium text-charcoal transition hover:border-gold hover:bg-gold/15"
                  >
                    {lang === "ar" ? cut.shortNameAr : cut.shortNameEn}
                  </Link>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuickViewProductId(p.id);
                    }}
                    className="flex items-center gap-3 rounded-lg border border-sand p-2.5 text-start transition hover:border-gold"
                  >
                    <img
                      src={p.image}
                      alt={p.nameEn}
                      className="h-16 w-14 rounded object-cover"
                    />
                    <div>
                      <p className="text-xs font-semibold text-charcoal">
                        {lang === "ar" ? p.nameAr : p.nameEn}
                      </p>
                      <p className="mt-1 text-xs font-medium tabular-nums text-gold-dark">
                        {formatExactPrice(p.priceOMR, countryCode, lang)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {matchingFabrics.length > 0 && (
                <div className="mt-5 border-t border-sand pt-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {UI_TEXT.nav.fabrics[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchingFabrics.map((f) => (
                      <Link
                        key={f.id}
                        href={`/customize?fabric=${f.id}&step=3`}
                        onClick={() => setSearchOpen(false)}
                        className="rounded-lg border border-gold/40 bg-sand/60 px-3 py-2 text-xs font-medium text-charcoal hover:bg-gold/20"
                      >
                        {lang === "ar" ? f.nameAr : f.nameEn} ({f.gsm} GSM)
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Quick View Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="relative grid w-full max-w-3xl overflow-hidden rounded-xl bg-ivory shadow-2xl md:grid-cols-2">
            <button
              type="button"
              aria-label="Close Quick View"
              onClick={() => setQuickViewProductId(null)}
              className="absolute end-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow hover:text-gold"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[3/4] bg-sand md:aspect-auto">
              <img
                src={activeProduct.image}
                alt={activeProduct.nameEn}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs text-gold-dark">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                <span className="font-semibold">{activeProduct.rating.toFixed(1)}</span>
                <span className="text-muted">
                  ({activeProduct.reviewsCount}{" "}
                  {lang === "ar" ? "تقييم" : "reviews"})
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                {lang === "ar" ? activeProduct.nameAr : activeProduct.nameEn}
              </h3>

              <p className="mt-2 text-lg font-semibold tabular-nums text-gold-dark">
                {formatExactPrice(activeProduct.priceOMR, countryCode, lang)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {lang === "ar" ? activeProduct.descriptionAr : activeProduct.descriptionEn}
              </p>

              {/* Size Picker */}
              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                  {lang === "ar" ? "اختر المقاس" : "Select Size"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-[46px] rounded border px-3 py-1.5 text-xs font-medium transition ${
                        selectedSize === sz
                          ? "border-charcoal bg-charcoal text-gold"
                          : "border-sand-dark text-charcoal hover:border-gold"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto space-y-2.5 pt-8">
                <button
                  type="button"
                  onClick={() => {
                    addToCart({
                      id: `${activeProduct.id}-${selectedSize}`,
                      type: "ready-made",
                      nameEn: activeProduct.nameEn,
                      nameAr: activeProduct.nameAr,
                      image: activeProduct.image,
                      unitPriceOMR: activeProduct.priceOMR,
                      quantity: 1,
                      sizeLabel: selectedSize,
                      colorHex: activeProduct.colorHex,
                    });
                    setQuickViewProductId(null);
                  }}
                  className="btn-luxury flex w-full items-center justify-center gap-2 bg-charcoal py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-obsidian"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{lang === "ar" ? "أضف إلى الحقيبة" : "Add to Bag"}</span>
                </button>

                {activeProduct.cutId && (
                  <Link
                    href={`/customize?cut=${activeProduct.cutId}${
                      activeProduct.fabricId ? `&fabric=${activeProduct.fabricId}` : ""
                    }`}
                    onClick={() => setQuickViewProductId(null)}
                    className="flex w-full items-center justify-center gap-2 border border-gold bg-sand/50 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:bg-gold hover:text-charcoal"
                  >
                    <Box className="h-4 w-4" />
                    <span>
                      {lang === "ar"
                        ? "خصّص هذه القصة ثلاثياً 3D"
                        : "Customize This Cut in 3D"}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
