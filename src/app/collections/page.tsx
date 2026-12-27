"use client";

import React, { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/store/useStore";
import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/home/FeaturedProducts";

function CollectionsInner() {
  const searchParams = useSearchParams();
  const lang = useStore((s) => s.lang);
  const initialCat = searchParams.get("category") ?? "all";
  const [category, setCategory] = useState(initialCat);

  useEffect(() => {
    setCategory(searchParams.get("category") ?? "all");
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (category === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const tabs = [
    { id: "all", en: "All Collections", ar: "جميع المجموعات" },
    { id: "dishdasha", en: "Dishdasha | Thobe", ar: "الدشداشة | الثوب" },
    { id: "ready-to-wear", en: "Ready-to-Wear", ar: "جاهز للارتداء" },
    { id: "traditional", en: "Traditional Cuts", ar: "الأزياء التراثية" },
    { id: "kids", en: "Kids Edition", ar: "الأطفال" },
  ];

  return (
    <section className="sand-surface min-h-[75vh] py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            {lang === "ar" ? "تشكيلة خياط مبين" : "MOBIN COLLECTIONS"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-charcoal md:text-5xl">
            {lang === "ar" ? "الدشاديش والثياب الخليجية" : "GCC Dishdasha & Thobe Archive"}
          </h1>
        </div>

        <div className="mb-10 flex flex-wrap gap-2 border-b border-sand-dark pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                category === tab.id
                  ? "bg-charcoal text-gold"
                  : "border border-sand-dark bg-ivory text-charcoal hover:border-gold"
              }`}
            >
              {lang === "ar" ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading collections…</div>}>
      <CollectionsInner />
    </Suspense>
  );
}
