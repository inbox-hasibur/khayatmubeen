"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Box } from "lucide-react";
import { useStore } from "@/store/useStore";
import { UI_TEXT } from "@/lib/i18n";

export default function HeroCarousel() {
  const lang = useStore((s) => s.lang);
  const [index, setIndex] = useState(0);
  const slides = UI_TEXT.hero;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const active = slides[index];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className="relative h-[78vh] min-h-[540px] max-h-[840px] w-full overflow-hidden bg-obsidian">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0.2, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={active.image}
            alt={active.title[lang]}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent rtl:bg-gradient-to-l" />
        </motion.div>
      </AnimatePresence>

      {/* Editorial Overlay Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-4 pb-16 text-ivory md:justify-center md:px-8 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl text-ivory"
          >
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-light">
              {active.eyebrow[lang]}
            </p>
            <h1 className="font-display text-4xl font-medium leading-[1.12] text-ivory sm:text-5xl lg:text-6xl">
              {active.title[lang]}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sand/90 sm:text-base">
              {active.subtitle[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={active.hrefPrimary}
                className="btn-luxury inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:bg-gold-light"
              >
                <Box className="h-4 w-4" />
                <span>{active.ctaPrimary[lang]}</span>
              </Link>
              <Link
                href={active.hrefSecondary}
                className="inline-flex items-center gap-2 border border-ivory/60 bg-black/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition hover:border-gold hover:bg-black/40"
              >
                <span>{active.ctaSecondary[lang]}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls & Slide Dots */}
      <div className="absolute bottom-6 end-4 z-20 flex items-center gap-3 md:end-8">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-gold" : "w-2 bg-ivory/45 hover:bg-ivory/75"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Previous slide"
          onClick={prev}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/35 bg-black/30 text-ivory backdrop-blur-sm transition hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={next}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/35 bg-black/30 text-ivory backdrop-blur-sm transition hover:border-gold hover:text-gold"
        >
          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </section>
  );
}
