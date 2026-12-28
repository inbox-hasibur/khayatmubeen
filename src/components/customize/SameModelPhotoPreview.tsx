"use client";

import React from "react";
import { CustomBuildConfig } from "@/store/useStore";
import { RegionalCutId } from "@/lib/catalog";
import { Lang } from "@/lib/i18n";

interface SameModelPhotoPreviewProps {
  config: CustomBuildConfig;
  lang: Lang;
  zoomed: boolean;
  showMeasurements: boolean;
  onOpenZoom: (src: string, alt: string) => void;
}

const STUDIO_PHOTOS: Record<RegionalCutId, string> = {
  "omani-classic": "/images/studio/omani-classic.jpg",
  "omani-gov": "/images/studio/omani-gov.jpg",
  emirati: "/images/studio/emirati.jpg",
  saudi: "/images/studio/saudi.jpg",
  qatari: "/images/studio/qatari.jpg",
  "kuwaiti-classic": "/images/studio/kuwaiti-classic.jpg",
  "kuwaiti-gov": "/images/studio/kuwaiti-gov.jpg",
  "kuwaiti-contrast": "/images/studio/kuwaiti-contrast.jpg",
  "bahraini-abboodi": "/images/studio/bahraini-abboodi.jpg",
};

export function getStudioPhoto(config: CustomBuildConfig): string {
  if (config.cutId === "bahraini-abboodi") {
    if (config.placketStyle === "emirati-minimal") {
      return "/images/studio/bahraini-abboodi-emirati.jpg";
    }
    if (config.collarGapShape === "sharp-box") {
      return "/images/studio/bahraini-abboodi-box.jpg";
    }
    return "/images/studio/bahraini-abboodi.jpg";
  }
  return STUDIO_PHOTOS[config.cutId] || "/images/studio/omani-classic.jpg";
}

export default function SameModelPhotoPreview({
  config,
  lang,
  zoomed,
  showMeasurements,
  onOpenZoom,
}: SameModelPhotoPreviewProps) {
  const src = getStudioPhoto(config);
  const m = config.measurements;
  const u = config.unit;

  const isComboPhoto =
    config.cutId === "bahraini-abboodi" && config.placketStyle === "emirati-minimal";

  const label = (en: string, local: string, ar: string) =>
    lang === "ar" ? ar : local ? `${en} (${local})` : en;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFEDE8]">
      {/* Exact Same-Model, Same-Pose Photograph Stage */}
      <button
        type="button"
        onClick={() => onOpenZoom(src, `Mobin Gents Tailor — ${config.cutId}`)}
        className="relative h-full w-full cursor-zoom-in overflow-hidden"
        aria-label="Open fullscreen zoom view"
      >
        <img
          key={src}
          src={src}
          alt={`Same-pose bespoke ${config.cutId} preview`}
          className={`mx-auto h-full w-full object-contain object-center transition-transform duration-500 ease-out ${
            zoomed ? "origin-[50%_22%] scale-[2.25]" : "scale-100"
          }`}
        />
      </button>

      {/* Subtle notice when a custom chest/cuff mix differs from base photo */}
      {isComboPhoto && (
        <span className="pointer-events-none absolute start-2.5 bottom-14 z-20 rounded-full bg-charcoal/80 px-2.5 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm sm:bottom-16">
          {lang === "ar" ? "دمج عبودي + طربوش إماراتي" : "Abboodi V-Gap + Emirati Tarboosh"}
        </span>
      )}

      {/* Live Tailor Measurement Callout Lines Overlay beside the REAL Human */}
      {showMeasurements && !zoomed && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative h-full aspect-[3/4] max-w-full">
            <svg
              viewBox="0 0 300 400"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <g stroke="#B8903D" strokeWidth="1" strokeDasharray="3 2.5" opacity="0.9">
                {/* Neck / Gola */}
                <line x1="166" y1="84" x2="225" y2="66" />
                {/* Shoulder / Kadh */}
                <line x1="108" y1="96" x2="225" y2="96" />
                {/* Chest */}
                <line x1="72" y1="138" x2="195" y2="138" />
                {/* Waist / Maja */}
                <line x1="72" y1="188" x2="195" y2="188" />
                {/* Sleeve / Hata vertical */}
                <line x1="216" y1="102" x2="216" y2="214" />
                <line x1="212" y1="102" x2="220" y2="102" strokeDasharray="none" />
                <line x1="212" y1="214" x2="220" y2="214" strokeDasharray="none" />
                <line x1="216" y1="158" x2="228" y2="158" />
                {/* Cuff */}
                <line x1="205" y1="215" x2="228" y2="232" />
                {/* Height / Length vertical */}
                <line x1="82" y1="92" x2="82" y2="352" />
                <line x1="77" y1="92" x2="87" y2="92" strokeDasharray="none" />
                <line x1="77" y1="352" x2="87" y2="352" strokeDasharray="none" />
                {/* Hem / Bottom */}
                <line x1="72" y1="348" x2="198" y2="348" />
              </g>
            </svg>

            {/* Left Side Tailor Badges */}
            {[
              { top: "31%", title: label("Chest", "", "الصدر"), val: `${m.chest} ${u}` },
              { top: "43.5%", title: label("Waist", "Maja", "الخصر"), val: `${m.waist} ${u}` },
              { top: "61%", title: label("Height", "", "الطول"), val: `${m.length} ${u}` },
              { top: "82.5%", title: label("Hem", "", "الأسفل"), val: `${m.bottomWidth} ${u}` },
            ].map((item) => (
              <div
                key={item.title}
                style={{ top: item.top }}
                className="absolute start-1 rounded-md bg-charcoal/90 px-1.5 py-1 text-center shadow-md ring-1 ring-gold/40 backdrop-blur-sm sm:start-2 sm:px-2"
              >
                <p className="text-[7px] font-medium leading-none text-gold/90 sm:text-[8px]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[9px] font-bold leading-none tabular-nums text-white sm:text-[10px]">
                  {item.val}
                </p>
              </div>
            ))}

            {/* Right Side Tailor Badges */}
            {[
              { top: "13%", title: label("Neck", "Gola", "الرقبة"), val: `${m.neck} ${u}` },
              { top: "22%", title: label("Shoulder", "Kadh", "الكتف"), val: `${m.shoulder} ${u}` },
              { top: "36.5%", title: label("Sleeve", "Hata", "الكم"), val: `${m.sleeve} ${u}` },
              { top: "54.5%", title: label("Cuff", "", "المعصم"), val: `${m.cuff} ${u}` },
            ].map((item) => (
              <div
                key={item.title}
                style={{ top: item.top }}
                className="absolute end-1 rounded-md bg-charcoal/90 px-1.5 py-1 text-center shadow-md ring-1 ring-gold/40 backdrop-blur-sm sm:end-2 sm:px-2"
              >
                <p className="text-[7px] font-medium leading-none text-gold/90 sm:text-[8px]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[9px] font-bold leading-none tabular-nums text-white sm:text-[10px]">
                  {item.val}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
