"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function BlogIndexPage() {
  const lang = useStore((s) => s.lang);

  return (
    <div className="bg-ivory pb-20 lg:pb-0">
      <section className="relative overflow-hidden bg-charcoal py-20 text-ivory">
        <img
          src="/images/hero-gcc.jpg"
          alt="GCC & Arab Thobe Style Guide"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            {lang === "ar" ? "مجلة خياط مبين" : "THE MOBIN JOURNAL"}
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium md:text-5xl">
            {lang === "ar" ? "دليل الثياب والخياطة الخليجية" : "Tailoring Guides & Style Journal"}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand/85">
            {lang === "ar"
              ? "مقالات تعليمية ومقارنات دقيقة بين قصات الثياب المغربية والسعودية والإماراتية والعُمانية والقطرية والكويتية والبحرينية."
              : "Authoritative comparisons, fabric guides, and 38 years of master-tailor knowledge from Aqar, Shinas, Oman."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <article className="group grid overflow-hidden border border-sand-dark bg-sand/30 transition hover:border-gold md:grid-cols-2">
          <Link
            href="/blog/types-of-thobes-explained"
            className="relative block aspect-[16/10] overflow-hidden bg-charcoal md:aspect-auto"
          >
            <img
              src="/images/hero-gcc.jpg"
              alt="Types of Thobes Explained: Moroccan vs Saudi vs Emirati vs Omani"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute start-4 top-4 rounded bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal">
              {lang === "ar" ? "الدليل الشامل" : "Pillar Guide"}
            </span>
          </Link>

          <div className="flex flex-col justify-center p-7 md:p-10">
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                <span>{lang === "ar" ? "٢٨ ديسمبر ٢٠٢٦" : "December 28, 2026"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold-dark" />
                <span>{lang === "ar" ? "٥ دقائق قراءة" : "5 min read"}</span>
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-medium leading-snug text-charcoal md:text-3xl">
              <Link
                href="/blog/types-of-thobes-explained"
                className="transition hover:text-gold-dark"
              >
                {lang === "ar"
                  ? "أنواع الثياب موضّحة: المغربي مقابل السعودي مقابل الإماراتي مقابل العُماني والقطري"
                  : "Types of Thobes Explained: Moroccan vs Saudi vs Emirati vs Omani"}
              </Link>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {lang === "ar"
                ? "مقارنة سريعة وواضحة تشمل الياقة والتفاصيل الأساسية والمناسبات المثالية لكل تصميم — بالإضافة إلى القطري والكويتي والبحريني عبودي."
                : "A clear, master-tailor comparison covering neckline, collar shape, tassel placement, key details, and best occasions across Moroccan, Saudi, Emirati, Omani, Qatari, Kuwaiti, and Bahraini Abboodi styles."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/blog/types-of-thobes-explained"
                className="btn-luxury inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:bg-obsidian"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? "اقرأ المقال الكامل" : "Read Full Guide"}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
