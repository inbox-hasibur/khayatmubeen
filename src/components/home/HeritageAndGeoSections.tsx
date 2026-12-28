"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Box,
  ArrowRight,
  Star,
  Globe,
  Award,
  Scissors,
  MessageCircle,
  ChevronDown,
  ZoomIn,
  Ruler,
  Layers,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  GCC_COMPARISON_ROWS,
  GEO_FAQS,
  HERITAGE_MILESTONES,
  TESTIMONIALS,
} from "@/lib/catalog";
import { UI_TEXT } from "@/lib/i18n";

export default function HeritageAndGeoSections() {
  const lang = useStore((s) => s.lang);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Bespoke Thobe Spec Studio Showcase Banner */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
          <div className="relative z-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              {UI_TEXT.sections.studioBannerEyebrow[lang]}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ivory sm:text-4xl lg:text-5xl">
              {UI_TEXT.sections.studioBannerTitle[lang]}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-sand/80 sm:text-base">
              {UI_TEXT.sections.studioBannerCopy[lang]}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Layers,
                  labelEn: "9 Regional Cuts & Gov Spec",
                  labelAr: "٩ قصات ومعايير رسمية",
                },
                {
                  icon: ZoomIn,
                  labelEn: "Fabric Mill & Shade Specs",
                  labelAr: "تفاصيل القماش واللون",
                },
                {
                  icon: Ruler,
                  labelEn: "8-Point Measurements (in/cm)",
                  labelAr: "٨ مقاسات دقيقة (إنش/سم)",
                },
              ].map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 border border-white/10 bg-white/5 p-3.5"
                >
                  <feat.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-xs font-medium leading-snug text-sand">
                    {lang === "ar" ? feat.labelAr : feat.labelEn}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/customize"
                className="btn-luxury inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:bg-gold-light"
              >
                <Box className="h-4 w-4" />
                <span>
                  {lang === "ar" ? "افتح استوديو التفصيل الآن" : "Open Bespoke Studio"}
                </span>
              </Link>
              <Link
                href="/fabrics"
                className="inline-flex items-center gap-2 border border-white/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:border-gold hover:text-gold"
              >
                <span>{lang === "ar" ? "مكتبة الأقمشة" : "Explore Fabrics"}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden border border-gold/25 bg-obsidian shadow-2xl">
            <img
              src="/images/hero-studio-3d.jpg"
              alt="Mobin Bespoke Thobe Specification Studio Preview"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute bottom-4 start-4 rounded border border-gold/40 bg-charcoal/85 px-3.5 py-2 text-[11px] font-medium tracking-wider text-gold backdrop-blur-sm">
              {lang === "ar"
                ? "تفاصيل القماش • درجات الألوان • مقاسات دقيقة"
                : "FABRIC & COLOR SPECS • CUT RULES • EXACT MEASUREMENTS"}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Infinite Luxury Marquee Strip */}
      <div className="overflow-hidden border-y border-sand-dark bg-sand py-4">
        <div
          className={`flex w-max items-center gap-12 whitespace-nowrap font-display text-lg tracking-wide text-charcoal/80 ${
            lang === "ar" ? "animate-marquee-rtl" : "animate-marquee-slow"
          }`}
        >
          {[
            "38 Years of Mastery in Aqar, Shinas",
            "Japanese Toyobo Royal Cotton",
            "Swiss Poplin 120/2",
            "Italian Merino Winter Wool",
            "Official Government Standard Dishdasha",
            "Worldwide DHL Express",
            "38 Years of Mastery in Aqar, Shinas",
            "Japanese Toyobo Royal Cotton",
            "Swiss Poplin 120/2",
            "Italian Merino Winter Wool",
          ].map((text, i) => (
            <span key={i} className="inline-flex items-center gap-6">
              <span>{text}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Fabrics & Kids Editorial Split */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 md:grid-cols-2 md:px-8">
          <Link
            href="/fabrics"
            className="group relative overflow-hidden bg-charcoal"
          >
            <img
              src="/images/fabrics-macro.jpg"
              alt="Japanese Toyobo, Swiss Cotton, Italian Wool & Linen Fabrics"
              className="aspect-[16/10] w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                {lang === "ar" ? "أرقى المصانع العالمية" : "JAPAN • SWITZERLAND • ITALY • OMAN"}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium sm:text-3xl">
                {UI_TEXT.nav.fabrics[lang]}
              </h3>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                {lang === "ar" ? "استعرض الأقمشة" : "Browse Fabrics"}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </span>
            </div>
          </Link>

          <Link
            href="/collections?category=kids"
            className="group relative overflow-hidden bg-sand"
          >
            <img
              src="/images/kids-dishdasha.jpg"
              alt="Traditional Kids Omani and Bahraini Dishdasha"
              className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                {lang === "ar" ? "أناقة الجيل الجديد" : "HERITAGE FOR THE NEXT GENERATION"}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium sm:text-3xl">
                {lang === "ar" ? "مجموعة دشداشة الأطفال" : "Kids Dishdasha Collection"}
              </h3>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                {lang === "ar" ? "تسوق للأطفال" : "Shop Kids"}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Our 38-Year Legacy & Heritage Storytelling */}
      <section className="sand-surface py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative overflow-hidden shadow-xl">
              <img
                src="/images/sohar-atelier.jpg"
                alt="Master tailor hand-stitching Omani Dishdasha in Aqar Shinas atelier"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute bottom-5 start-5 bg-charcoal/95 px-6 py-4 text-ivory backdrop-blur-sm">
                <p className="font-display text-4xl font-semibold text-gold">38+</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-sand/85">
                  {lang === "ar" ? "عاماً في العقر، شناص منذ ١٩٨٨" : "Years in Aqar, Shinas Since 1988"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                {UI_TEXT.sections.heritageEyebrow[lang]}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-charcoal md:text-4xl">
                {UI_TEXT.sections.heritageTitle[lang]}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {lang === "ar"
                  ? "بدأت رحلة خياط مبين في العقر، شناص عام ١٩٨٨. على مدى ٣٨ عاماً تشرفنا بخدمة آلاف العائلات والمسؤولين في شناص وشمال الباطنة ودول الخليج. نجمع اليوم بين إرث الخياطة اليدوية واستوديو المواصفات الإلكتروني للأقمشة والألوان والمقاسات لنصل إلى عملائنا في كل مكان."
                  : "Founded as a family tailoring house in Aqar, Shinas in 1988, Mobin Gents Tailor (خياط مبين) has dressed countless generations—from daily Omani Dishdashas and ministry protocol attire to royal wedding garments. Today, we unite 38 years of hand-stitched mastery in Aqar, Shinas with structured online bespoke ordering to serve Oman, the entire GCC, and the world."}
              </p>

              <div className="mt-8 space-y-5 border-s-2 border-gold/50 ps-5">
                {HERITAGE_MILESTONES.map((m) => (
                  <div key={m.year}>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-lg font-semibold text-gold-dark">
                        {m.year}
                      </span>
                      <h3 className="text-sm font-semibold text-charcoal">
                        {lang === "ar" ? m.titleAr : m.titleEn}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {lang === "ar" ? m.descriptionAr : m.descriptionEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Verified Local & GCC Customer Testimonials */}
          <div className="mt-20">
            <div className="mb-10 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                {lang === "ar" ? "تقييمات عملائنا" : "VERIFIED REVIEWS • 4.9 / 5.0"}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-charcoal md:text-3xl">
                {UI_TEXT.sections.reviewsTitle[lang]}
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {TESTIMONIALS.map((rev) => (
                <blockquote
                  key={rev.id}
                  className="flex flex-col border border-sand-dark bg-ivory p-6 shadow-sm"
                >
                  <div className="mb-3 flex items-center gap-0.5 text-gold">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-gold" />
                    ))}
                  </div>
                  <p className="flex-1 text-xs leading-relaxed text-ink">
                    &ldquo;{lang === "ar" ? rev.quoteAr : rev.quoteEn}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-sand pt-4">
                    <p className="text-sm font-semibold text-charcoal">
                      {lang === "ar" ? rev.nameAr : rev.nameEn}
                    </p>
                    <p className="text-[11px] text-muted">
                      {lang === "ar" ? rev.locationAr : rev.locationEn} •{" "}
                      <span className="text-gold-dark">{rev.yearsCustomer}</span>
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Semantic GEO Comparison Table & FAQ (Optimizes Google & AI Overviews) */}
      <section id="faq" className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <div className="mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              {lang === "ar" ? "المرجع الرسمي" : "TAILORING REFERENCE GUIDE"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-charcoal md:text-4xl">
              {UI_TEXT.sections.compareTitle[lang]}
            </h2>
          </div>

          <div className="overflow-x-auto border border-sand-dark">
            <table className="w-full min-w-[700px] border-collapse text-start text-xs">
              <thead>
                <tr className="bg-charcoal text-gold">
                  <th className="p-4 text-start font-semibold uppercase tracking-wider">
                    {lang === "ar" ? "الطراز" : "Regional Cut"}
                  </th>
                  <th className="p-4 text-start font-semibold uppercase tracking-wider">
                    {lang === "ar" ? "الياقة" : "Collar"}
                  </th>
                  <th className="p-4 text-start font-semibold uppercase tracking-wider">
                    {lang === "ar" ? "الصدر والمرد" : "Placket & Yoke"}
                  </th>
                  <th className="p-4 text-start font-semibold uppercase tracking-wider">
                    {lang === "ar" ? "الفراخة / الطربوش" : "Tassel"}
                  </th>
                  <th className="p-4 text-start font-semibold uppercase tracking-wider">
                    {lang === "ar" ? "الأكمام والأساور" : "Cuff Finish"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-dark">
                {GCC_COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-ivory" : "bg-sand/40"}
                  >
                    <td className="p-4 font-semibold text-charcoal">
                      {lang === "ar" ? row.styleAr : row.styleEn}
                    </td>
                    <td className="p-4 text-ink">
                      {lang === "ar" ? row.collarAr : row.collarEn}
                    </td>
                    <td className="p-4 text-ink">
                      {lang === "ar" ? row.placketAr : row.placketEn}
                    </td>
                    <td className="p-4 text-ink">
                      {lang === "ar" ? row.tasselAr : row.tasselEn}
                    </td>
                    <td className="p-4 text-ink">
                      {lang === "ar" ? row.cuffAr : row.cuffEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FAQ Accordion */}
          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                {lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-charcoal md:text-3xl">
                {UI_TEXT.sections.faqTitle[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {lang === "ar"
                  ? "كل ما تحتاج معرفته عن التفصيل العُماني والخليجي والشحن الدولي."
                  : "Authoritative answers about Omani government-standard Dishdashas, Gulf tailoring differences, fabrics, and international shipping."}
              </p>
            </div>

            <div className="divide-y divide-sand-dark border-y border-sand-dark lg:col-span-2">
              {GEO_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-start font-medium text-charcoal transition hover:text-gold-dark"
                    >
                      <span className="text-sm sm:text-base">
                        {lang === "ar" ? faq.questionAr : faq.questionEn}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gold-dark transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-muted">
                        {lang === "ar" ? faq.answerAr : faq.answerEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Trust Pillars Strip */}
      <section className="border-t border-sand-dark bg-sand py-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
          {[Globe, Award, Scissors, MessageCircle].map((Icon, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory text-gold-dark">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-charcoal">
                  {UI_TEXT.trust[i].title[lang]}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {UI_TEXT.trust[i].desc[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
