"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { ZoomIn, ArrowRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { FABRICS } from "@/lib/catalog";
import { formatExactPrice } from "@/lib/countries";

export default function FabricsPage() {
  const { lang, countryCode, openImageViewer } = useStore();
  const [season, setSeason] = useState<"all" | "summer" | "winter" | "all-season">("all");

  const list = useMemo(() => {
    if (season === "all") return FABRICS;
    return FABRICS.filter((f) => f.season === season);
  }, [season]);

  return (
    <div className="bg-ivory pb-20 lg:pb-0">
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
              ? "مجموعة منتقاة بعناية من تويوبو الياباني، البوبلين السويسري، الصوف الإيطالي، والكتان الصيفي المسامي لطقس الخليج. اضغط على أي صورة عينة لتكبير النسيج."
              : "Curated directly from Osaka, St. Gallen, Biella, and Huddersfield. Tap any sample image to zoom into the weave texture, or select a shade to open it inside our Bespoke Spec Studio."}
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
              className="group flex flex-col overflow-hidden border border-sand-dark bg-sand/30 transition hover:border-gold"
            >
              {/* Macro Sample Image (tap to zoom fullscreen) */}
              <button
                type="button"
                onClick={() =>
                  openImageViewer(
                    fab.sampleImage,
                    `${lang === "ar" ? fab.nameAr : fab.nameEn} • ${fab.gsm} GSM`
                  )
                }
                className="relative block aspect-[4/3] w-full overflow-hidden bg-charcoal text-start"
                aria-label={`Zoom ${fab.nameEn} fabric sample`}
              >
                <img
                  src={fab.sampleImage}
                  alt={`${fab.nameEn} macro fabric weave sample`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute start-3 top-3 rounded bg-charcoal/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
                  {fab.originKey} • {fab.gsm} GSM
                </span>
                {fab.badgeEn && (
                  <span className="absolute end-3 top-3 rounded bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal">
                    {lang === "ar" ? fab.badgeAr : fab.badgeEn}
                  </span>
                )}
                <span className="absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full bg-charcoal/85 px-2.5 py-1 text-[10px] font-semibold text-ivory backdrop-blur-sm">
                  <ZoomIn className="h-3 w-3 text-gold" />
                  <span>{lang === "ar" ? "تكبير العينة" : "Zoom Sample"}</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    {fab.season} • {fab.weave}
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-gold-dark">
                    +{formatExactPrice(fab.priceDeltaOMR, countryCode, lang)}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-medium text-charcoal">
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
                  <span>
                    {lang === "ar" ? "استخدم في التفصيل المخصص" : "Select in Bespoke Studio"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
