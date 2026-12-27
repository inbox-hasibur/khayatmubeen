"use client";

import Link from "next/link";
import { MapPin, Clock, Star, Award, Box } from "lucide-react";
import { useStore } from "@/store/useStore";
import { HERITAGE_MILESTONES, TESTIMONIALS } from "@/lib/catalog";

export default function HeritagePage() {
  const lang = useStore((s) => s.lang);

  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory">
        <img
          src="/images/sohar-atelier.jpg"
          alt="Sohar Atelier Craftsmanship"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            {lang === "ar" ? "١٩٨٨ — ٢٠٢٦ • صحار، سلطنة عُمان" : "1988 — 2026 • SOHAR, OMAN"}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium md:text-6xl">
            {lang === "ar"
              ? "٣٨ عاماً من إتقان الخياطة العُمانية"
              : "38 Years of Bespoke Tailoring Mastery"}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-sand/85 sm:text-base">
            {lang === "ar"
              ? "من متجر عائلي أصيل في قلب صحار إلى علامة خليجية ودولية تجمع بين أصالة اليد وخبرة الأجيال وتقنيات العرض ثلاثي الأبعاد."
              : "What began as a trusted family tailoring atelier in Sohar has dressed generations of Omani gentlemen—expanding today from Al Batinah and Muscat across the entire GCC and worldwide."}
          </p>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-sand-dark bg-sand py-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-4 text-center md:grid-cols-4 md:px-8">
          {[
            { num: "38+", labelEn: "Years Established (1988)", labelAr: "عاماً من التميز" },
            { num: "50K+", labelEn: "Garments Hand-Finished", labelAr: "قطعة مفصلة بإتقان" },
            { num: "4.9★", labelEn: "Verified Client Rating", labelAr: "تقييم العملاء الموثق" },
            { num: "7", labelEn: "GCC & Global Currencies", labelAr: "دول وعملات مدعومة" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="font-display text-4xl font-semibold text-gold-dark">{stat.num}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                {lang === "ar" ? stat.labelAr : stat.labelEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:px-8 md:py-24">
        <div className="space-y-10 border-s-2 border-gold/50 ps-8">
          {HERITAGE_MILESTONES.map((m) => (
            <div key={m.year} className="relative">
              <span className="absolute -start-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold" />
              <p className="font-display text-2xl font-semibold text-gold-dark">{m.year}</p>
              <h2 className="mt-1 font-display text-xl font-medium text-charcoal">
                {lang === "ar" ? m.titleAr : m.titleEn}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {lang === "ar" ? m.descriptionAr : m.descriptionEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Showrooms & Testimonials */}
      <section id="showrooms" className="sand-surface py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <div className="mb-14 grid gap-6 md:grid-cols-2">
            <div className="border border-sand-dark bg-ivory p-8">
              <Award className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-3 font-display text-2xl font-medium text-charcoal">
                {lang === "ar" ? "الفرع الرئيسي — صحار" : "Flagship Atelier — Sohar"}
              </h3>
              <p className="mt-3 flex items-start gap-2 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                <span>Central Souq District, Al Batinah North, Sohar, Oman</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <Clock className="h-4 w-4 shrink-0 text-gold-dark" />
                <span>Sat–Thu 9:00 AM–10:00 PM • Fri 4:00 PM–10:00 PM</span>
              </p>
            </div>

            <div className="border border-sand-dark bg-charcoal p-8 text-ivory">
              <Box className="h-6 w-6 text-gold" />
              <h3 className="mt-3 font-display text-2xl font-medium">
                {lang === "ar"
                  ? "خدمة مسقط والشحن الدولي"
                  : "Muscat Fitting & Global Dispatch"}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/80">
                {lang === "ar"
                  ? "نوفر خدمة أخذ المقاسات المنزلية في صحار ومسقط، بالإضافة إلى الشحن السريع إلى الإمارات وقطر والسعودية والبحرين والكويت والولايات المتحدة."
                  : "Private home fitting appointments available across Sohar and Muscat. Worldwide DHL Express delivery to UAE, Qatar, Saudi Arabia, Bahrain, Kuwait, UK, and USA."}
              </p>
              <Link
                href="/customize?step=4"
                className="btn-luxury mt-5 inline-flex items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
              >
                {lang === "ar" ? "احجز موعد قياس" : "Book Fitting in Studio"}
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((r) => (
              <div key={r.id} className="border border-sand-dark bg-ivory p-6">
                <div className="mb-3 flex gap-0.5 text-gold">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold" />
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-ink">
                  &ldquo;{lang === "ar" ? r.quoteAr : r.quoteEn}&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-charcoal">
                  {lang === "ar" ? r.nameAr : r.nameEn}
                </p>
                <p className="text-[11px] text-muted">
                  {lang === "ar" ? r.locationAr : r.locationEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
