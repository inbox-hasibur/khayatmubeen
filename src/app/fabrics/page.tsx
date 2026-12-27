"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { ZoomIn, ArrowRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { FABRICS } from "@/lib/catalog";
import { formatExactPrice } from "@/lib/countries";

export default function FabricsPage() {
  const { lang, countryCode } = useStore();
  const [season, setSeason] = useState<"all" | "summer" | "winter" | "all-season">("all");

  const list = useMemo(() => {
    if (season === "all") return FABRICS;
    return FABRICS.filter((f) => f.season === season);
  }, [season]);

  return (
    <div className="bg-ivory">
      {/* Dark Macro Hero */}
      <section className="relative overflow-hidden bg-charcoal py-20 text-ivory">
        <img
          src="/images/fabrics-macro.jpg"
          alt="Luxury suiting fabrics"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            {lang === "ar" ? "أرقى المصانع العالمية" : "JAPAN • SWITZERLAND • ITALY • OMAN • UK"}
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium md:text-5xl">
            {lang === "ar" ? "مكتبة الأقمشة الفاخرة" : "The Luxury Fabric Library"}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand/85">
            {lang === "ar"
              ? "مجموعة منتقاة بعناية من تويوبو الياباني، البوبلين السويسري، الصوف الإيطالي، والكتان الصيفي المسامي لطقس الخليج."
              : "Curated directly from Osaka, St. Gallen, Biella, and Huddersfield. Preview every weave texture and GSM weight live inside our 3D Macro Studio."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="mb-10 flex flex-wrap gap-2">
          {(["all", "summer", "winter", "all-season"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSeason(s)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                season === s
                  ? "bg-charcoal text-gold"
                  : "border border-sand-dark bg-sand/50 text-charcoal hover:border-gold"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((fab) => (
            <article
              key={fab.id}
              className="flex flex-col border border-sand-dark bg-sand/30 p-6 transition hover:border-gold"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded bg-charcoal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {fab.originKey} • {fab.gsm} GSM
                </span>
                <span className="text-xs font-semibold tabular-nums text-gold-dark">
                  +{formatExactPrice(fab.priceDeltaOMR, countryCode, lang)}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-medium text-charcoal">
                {lang === "ar" ? fab.nameAr : fab.nameEn}
              </h2>
              <p className="mt-1 text-xs text-muted">
                {lang === "ar" ? fab.compositionAr : fab.compositionEn}
              </p>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-ink">
                {lang === "ar" ? fab.descriptionAr : fab.descriptionEn}
              </p>

              <div className="mt-5 flex items-center gap-2">
                {fab.swatches.map((sw) => (
                  <Link
                    key={sw.hex}
                    href={`/customize?fabric=${fab.id}&color=${encodeURIComponent(sw.hex)}&step=3`}
                    title={lang === "ar" ? sw.nameAr : sw.nameEn}
                    className="h-7 w-7 rounded-full border border-black/20 transition hover:scale-110 hover:border-gold"
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>

              <Link
                href={`/customize?fabric=${fab.id}&step=3`}
                className="btn-luxury mt-6 inline-flex items-center justify-center gap-2 bg-charcoal py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:bg-obsidian"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                <span>
                  {lang === "ar" ? "معاينة ماكرو ثلاثية الأبعاد" : "Inspect in 3D Macro Zoom"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
