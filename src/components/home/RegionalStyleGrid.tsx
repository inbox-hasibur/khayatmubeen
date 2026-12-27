"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useStore } from "@/store/useStore";
import { REGIONAL_CUTS } from "@/lib/catalog";
import { formatPrice } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";

export default function RegionalStyleGrid() {
  const { lang, countryCode } = useStore();

  return (
    <section className="bg-ivory py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              {lang === "ar" ? "دقة التفصيل الخليجي" : "GCC TAILORING STANDARDS"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-charcoal md:text-4xl">
              {UI_TEXT.sections.regionalTitle[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {UI_TEXT.sections.regionalSubtitle[lang]}
            </p>
          </div>
          <Link
            href="/customize"
            className="editorial-link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:text-gold-dark"
          >
            <span>
              {lang === "ar" ? "افتح الاستوديو ثلاثي الأبعاد" : "Open 3D Bespoke Studio"}
            </span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>

        {/* 4-column desktop responsive showcase of all 8 regional cuts */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {REGIONAL_CUTS.map((cut) => (
            <Link
              key={cut.id}
              href={`/customize?cut=${cut.id}`}
              className="group relative flex flex-col overflow-hidden bg-sand"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src={cut.image}
                  alt={lang === "ar" ? cut.nameAr : cut.nameEn}
                  className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-85 transition group-hover:opacity-95" />

                {cut.isGovStandard && (
                  <div className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-charcoal/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
                    <ShieldCheck className="h-3 w-3" />
                    <span>{lang === "ar" ? "رسمي معتمد" : "Gov Standard"}</span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light">
                    {lang === "ar" ? cut.originAr : cut.originEn}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-medium leading-snug sm:text-xl">
                    {lang === "ar" ? cut.shortNameAr : cut.shortNameEn}
                  </h3>
                  <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-2 text-[11px]">
                    <span className="tabular-nums text-sand/90">
                      {lang === "ar" ? "يبدأ من " : "From "}
                      {formatPrice(cut.basePriceOMR, countryCode, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-gold-light transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                      {lang === "ar" ? "خصّص 3D" : "Build 3D"}
                      <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
