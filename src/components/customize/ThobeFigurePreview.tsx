"use client";

import React from "react";
import { CustomBuildConfig } from "@/store/useStore";
import { FabricWeave } from "@/lib/catalog";
import { Lang } from "@/lib/i18n";

interface ThobeFigurePreviewProps {
  config: CustomBuildConfig;
  weave: FabricWeave;
  lang: Lang;
  zoomed: boolean;
  showMeasurements: boolean;
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luma < 125;
}

function buttonColorHex(material: CustomBuildConfig["buttonMaterial"], fallbackDark: boolean): {
  fill: string;
  stroke: string;
} {
  switch (material) {
    case "pearl":
      return { fill: "#F6F3EB", stroke: "#B5AA92" };
    case "matte-black":
      return { fill: "#1C1C1C", stroke: "#404040" };
    case "gold-rimmed":
      return { fill: "#F9F6EE", stroke: "#C5A059" };
    case "brushed-silver":
      return { fill: "#C9CFD6", stroke: "#6E7782" };
    case "hidden-snap":
      return { fill: "transparent", stroke: fallbackDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.16)" };
  }
}

export default function ThobeFigurePreview({
  config,
  weave,
  lang,
  zoomed,
  showMeasurements,
}: ThobeFigurePreviewProps) {
  const dark = isDarkHex(config.colorHex);
  const seamColor = dark ? "rgba(255,255,255,0.2)" : "rgba(35,30,24,0.18)";
  const deepFold = dark ? "rgba(0,0,0,0.34)" : "rgba(102,90,72,0.13)";
  const lightFold = dark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.48)";
  const accent = config.tasselColor || "#6B1D2A";
  const btn = buttonColorHex(config.buttonMaterial, dark);
  const emiratiFlare = config.lowerDrapeStyle === "emirati-flow" ? 10 : 0;

  const isCollarless =
    config.collarStyle === "omani-round-embroidered" ||
    config.collarStyle === "emirati-collarless";
  const isOmaniCollar = config.collarStyle === "omani-round-embroidered";
  const isFoldedShirtCollar =
    config.collarStyle === "qatari-folded-shirt" ||
    config.collarStyle === "kuwaiti-shirt-collar";
  const isContrastCollar = config.collarStyle === "kuwaiti-contrast-piped";
  const isAbboodiCollar = config.collarStyle === "bahraini-notched";

  const viewBox = zoomed ? "118 68 184 218" : "0 0 420 560";
  const m = config.measurements;
  const u = config.unit;

  const labelText = (en: string, local: string, ar: string) =>
    lang === "ar" ? ar : local && local !== en ? `${en} (${local})` : en;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5F2EC] via-[#ECE7DC] to-[#E2DBC9]">
      {/* Subtle studio vertical vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.6)_0%,rgba(205,194,173,0.28)_100%)]" />

      <svg
        viewBox={viewBox}
        className="relative z-10 h-full w-full select-none transition-all duration-500 ease-out"
        role="img"
        aria-label="Consistent same-pose bespoke thobe preview"
      >
        <defs>
          {/* Dynamic soft lighting drape gradient */}
          <linearGradient id="fabricShade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0,0,0,0.14)" />
            <stop offset="24%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.16)" />
            <stop offset="76%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.16)" />
          </linearGradient>

          <linearGradient id="verticalDepth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="65%" stopColor="rgba(0,0,0,0.02)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.14)" />
          </linearGradient>

          <linearGradient id="skinTone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#BD8F6B" />
            <stop offset="48%" stopColor="#D6A984" />
            <stop offset="100%" stopColor="#B88863" />
          </linearGradient>

          <linearGradient id="neckShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(45,25,12,0.34)" />
            <stop offset="100%" stopColor="rgba(45,25,12,0)" />
          </linearGradient>

          {/* Subtle weave texture pattern synced to selected fabric */}
          <pattern
            id="weavePattern"
            width={weave === "linen" ? 8 : weave === "herringbone" ? 10 : 6}
            height={weave === "linen" ? 8 : weave === "herringbone" ? 10 : 6}
            patternUnits="userSpaceOnUse"
          >
            {weave === "herringbone" ? (
              <path
                d="M0 5 L5 0 L10 5 M0 10 L5 5 L10 10"
                fill="none"
                stroke={dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.045)"}
                strokeWidth="0.7"
              />
            ) : weave === "linen" ? (
              <>
                <line x1="0" y1="3" x2="8" y2="3" stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.055)"} strokeWidth="0.7" />
                <line x1="4" y1="0" x2="4" y2="8" stroke={dark ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.04)"} strokeWidth="0.6" />
              </>
            ) : weave === "twill" || weave === "wool" ? (
              <path
                d="M-2 6 L6 -2 M0 10 L10 0"
                stroke={dark ? "rgba(255,255,255,0.055)" : "rgba(0,0,0,0.045)"}
                strokeWidth="0.7"
              />
            ) : (
              <rect
                width="3"
                height="3"
                fill={dark ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.02)"}
              />
            )}
          </pattern>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {/* Soft Studio Ground Shadow */}
        <ellipse cx="210" cy="516" rx="78" ry="11" fill="rgba(60,50,36,0.22)" filter="url(#softShadow)" />

        {/* Dress Shoes (Same Position Every Time) */}
        <g opacity="0.92">
          <path d="M174 503 C172 511, 166 516, 174 519 C185 521, 195 517, 196 508 L195 501 Z" fill="#1F1C1A" />
          <path d="M246 503 C248 511, 254 516, 246 519 C235 521, 225 517, 224 508 L225 501 Z" fill="#1F1C1A" />
          <path d="M175 513 Q184 515 194 512" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" />
          <path d="M245 513 Q236 515 226 512" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" />
        </g>

        {/* ============================================================
            SAME EXACT PERSON & POSE (HEAD, BEARD, NECK, HANDS)
            ============================================================ */}
        <g id="same-person-base">
          {/* Neck */}
          <path
            d="M192 88 L228 88 L230 118 Q210 129 190 118 Z"
            fill="url(#skinTone)"
          />
          <path
            d="M192 88 L228 88 L229 102 Q210 110 191 102 Z"
            fill="url(#neckShadow)"
          />

          {/* Ears */}
          <ellipse cx="182" cy="64" rx="4.2" ry="7.8" fill="#C49672" />
          <ellipse cx="238" cy="64" rx="4.2" ry="7.8" fill="#C49672" />

          {/* Head */}
          <path
            d="M184 56 C184 31, 236 31, 236 56 L234 74 C232 90, 221 97, 210 97 C199 97, 188 90, 186 74 Z"
            fill="url(#skinTone)"
          />

          {/* Groomed Gulf Hair */}
          <path
            d="M182 55 C180 35, 194 23, 210 23 C226 23, 240 35, 238 55 C235 45, 229 41, 223 41 C215 41, 213 38, 210 38 C207 38, 205 41, 197 41 C191 41, 185 45, 182 55 Z"
            fill="#1E1A18"
          />

          {/* Neatly Trimmed Beard */}
          <path
            d="M186 68 C186 84, 195 96, 210 96 C225 96, 234 84, 234 68 L231 69 C230 78, 223 84, 210 84 C197 84, 190 78, 189 69 Z"
            fill="#221D1A"
          />
          {/* Mustache & subtle lip */}
          <path d="M198 76 Q205 73 210 76 Q215 73 222 76 Q215 78 210 77 Q205 78 198 76 Z" fill="#1E1916" />
          <path d="M203 80 Q210 82 217 80" stroke="#9F6F55" strokeWidth="1.3" fill="none" strokeLinecap="round" />

          {/* Calm Minimal Facial Features */}
          <path d="M193 56 Q199 53 205 55.5" stroke="#1E1916" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M215 55.5 Q221 53 227 56" stroke="#1E1916" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <ellipse cx="199" cy="60.5" rx="2.5" ry="1.6" fill="#211C19" />
          <ellipse cx="221" cy="60.5" rx="2.5" ry="1.6" fill="#211C19" />
          <path d="M210 59 L208.5 69.5 Q210 71 212 69.5" stroke="rgba(120,78,52,0.55)" strokeWidth="1.1" fill="none" strokeLinecap="round" />

          {/* Relaxed Hands */}
          <path
            d="M119 314 C116 322, 114 334, 117 341 C120 347, 128 345, 132 337 L135 314 Z"
            fill="url(#skinTone)"
          />
          <path
            d="M301 314 C304 322, 306 334, 303 341 C300 347, 292 345, 288 337 L285 314 Z"
            fill="url(#skinTone)"
          />
        </g>

        {/* ============================================================
            GARMENT BODY (SAME POSE, LIVE FABRIC COLOR + WEAVE + DRAPE)
            ============================================================ */}
        <g id="thobe-garment">
          {/* Left Sleeve */}
          <path
            d="M148 119 C137 122, 131 133, 126 156 L112 311 Q126 317 140 312 L152 192 Z"
            fill={config.colorHex}
            stroke={seamColor}
            strokeWidth="1"
          />
          {/* Right Sleeve */}
          <path
            d="M272 119 C283 122, 289 133, 294 156 L308 311 Q294 317 280 312 L268 192 Z"
            fill={config.colorHex}
            stroke={seamColor}
            strokeWidth="1"
          />

          {/* Main Torso & Skirt */}
          <path
            d={`M148 119 L186 105 Q210 116 234 105 L272 119 C271 178, ${272 + emiratiFlare * 0.25} 280, ${282 + emiratiFlare} 504 Q210 ${512 + emiratiFlare * 0.2} ${138 - emiratiFlare} 504 C${148 - emiratiFlare * 0.25} 280, 149 178, 148 119 Z`}
            fill={config.colorHex}
            stroke={seamColor}
            strokeWidth="1"
          />

          {/* Texture Pattern Overlay */}
          <path
            d={`M148 119 L186 105 Q210 116 234 105 L272 119 C271 178, ${272 + emiratiFlare * 0.25} 280, ${282 + emiratiFlare} 504 Q210 ${512 + emiratiFlare * 0.2} ${138 - emiratiFlare} 504 C${148 - emiratiFlare * 0.25} 280, 149 178, 148 119 Z`}
            fill="url(#weavePattern)"
          />
          <path
            d="M148 119 C137 122, 131 133, 126 156 L112 311 Q126 317 140 312 L152 192 Z"
            fill="url(#weavePattern)"
          />
          <path
            d="M272 119 C283 122, 289 133, 294 156 L308 311 Q294 317 280 312 L268 192 Z"
            fill="url(#weavePattern)"
          />

          {/* Cylindrical Softbox Drape Shading */}
          <path
            d={`M148 119 L186 105 Q210 116 234 105 L272 119 C271 178, ${272 + emiratiFlare * 0.25} 280, ${282 + emiratiFlare} 504 Q210 ${512 + emiratiFlare * 0.2} ${138 - emiratiFlare} 504 C${148 - emiratiFlare * 0.25} 280, 149 178, 148 119 Z`}
            fill="url(#fabricShade)"
          />
          <path
            d={`M148 119 L186 105 Q210 116 234 105 L272 119 C271 178, ${272 + emiratiFlare * 0.25} 280, ${282 + emiratiFlare} 504 Q210 ${512 + emiratiFlare * 0.2} ${138 - emiratiFlare} 504 C${148 - emiratiFlare * 0.25} 280, 149 178, 148 119 Z`}
            fill="url(#verticalDepth)"
          />
          <path
            d="M148 119 C137 122, 131 133, 126 156 L112 311 Q126 317 140 312 L152 192 Z"
            fill="url(#fabricShade)"
          />
          <path
            d="M272 119 C283 122, 289 133, 294 156 L308 311 Q294 317 280 312 L268 192 Z"
            fill="url(#fabricShade)"
          />

          {/* Natural Tailored Vertical Cloth Pleats */}
          <path d="M174 218 Q169 355 162 503" stroke={deepFold} strokeWidth="3.5" fill="none" opacity="0.55" />
          <path d="M177 220 Q172 355 166 503" stroke={lightFold} strokeWidth="1.8" fill="none" opacity="0.7" />
          <path d="M246 218 Q251 355 258 503" stroke={deepFold} strokeWidth="3.5" fill="none" opacity="0.55" />
          <path d="M243 220 Q248 355 254 503" stroke={lightFold} strokeWidth="1.8" fill="none" opacity="0.7" />
          <path d="M210 262 L210 503" stroke={deepFold} strokeWidth="1.6" fill="none" opacity="0.35" />

          {/* Bottom Hem Double-Stitch */}
          <path
            d={`M${139 - emiratiFlare} 494 Q210 ${502 + emiratiFlare * 0.2} ${281 + emiratiFlare} 494`}
            stroke={seamColor}
            strokeWidth="0.9"
            strokeDasharray="2 2"
            fill="none"
          />

          {/* Side Hidden Pockets Seam Indicator */}
          <line x1="150" y1="262" x2="152" y2="306" stroke={seamColor} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="270" y1="262" x2="268" y2="306" stroke={seamColor} strokeWidth="1.2" strokeLinecap="round" />

          {/* Left Chest Pocket (when enabled) */}
          {(config.pocketStyle === "left-chest" || config.pocketStyle === "chest-plus-phone") && (
            <g>
              <path
                d="M229 175 L258 175 L258 206 Q243.5 213 229 206 Z"
                fill="rgba(0,0,0,0.03)"
                stroke={seamColor}
                strokeWidth="1"
              />
              <line x1="229" y1="181" x2="258" y2="181" stroke={seamColor} strokeWidth="0.7" />
              {config.pocketStyle === "chest-plus-phone" && (
                <line x1="248" y1="181" x2="248" y2="208" stroke={seamColor} strokeWidth="0.7" strokeDasharray="2 2" />
              )}
            </g>
          )}

          {/* Optional Subtle Chevron Yoke on Bahraini Abboodi */}
          {config.cutId === "bahraini-abboodi" && (
            <path
              d="M150 132 L210 176 L270 132"
              fill="none"
              stroke={seamColor}
              strokeWidth="0.9"
              opacity="0.7"
            />
          )}

          {/* ============================================================
              MIX & MATCH HAND / SLEEVE CUFF DESIGN
              ============================================================ */}
          {config.cuffStyle === "saudi-barrel" || config.cuffStyle === "qatari-tailored" ? (
            <g>
              <path d="M114 292 Q127 296 141 293 L140 312 Q126 317 112 311 Z" fill={config.colorHex} stroke={seamColor} strokeWidth="1.1" />
              <path d="M306 292 Q293 296 279 293 L280 312 Q294 317 308 311 Z" fill={config.colorHex} stroke={seamColor} strokeWidth="1.1" />
              <circle cx="122" cy="303" r="2.2" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.9" />
              <circle cx="298" cy="303" r="2.2" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.9" />
            </g>
          ) : config.cuffStyle === "omani-embroidered" ? (
            <g>
              <path d="M113 306 Q126 311 140 307" stroke={accent} strokeWidth="4.2" fill="none" />
              <path d="M113 306 Q126 311 140 307" stroke={dark ? "#FFF" : "#F5F1EB"} strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.8" />
              <path d="M307 306 Q294 311 280 307" stroke={accent} strokeWidth="4.2" fill="none" />
              <path d="M307 306 Q294 311 280 307" stroke={dark ? "#FFF" : "#F5F1EB"} strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.8" />
            </g>
          ) : config.cuffStyle === "contrast-piped" ? (
            <g>
              <path d="M114 294 Q127 298 141 295 L140 312 Q126 317 112 311 Z" fill={config.colorHex} stroke={seamColor} strokeWidth="1" />
              <path d="M306 294 Q293 298 279 295 L280 312 Q294 317 308 311 Z" fill={config.colorHex} stroke={seamColor} strokeWidth="1" />
              <path d="M112 311 Q126 317 140 312" stroke={accent} strokeWidth="3.2" fill="none" />
              <path d="M308 311 Q294 317 280 312" stroke={accent} strokeWidth="3.2" fill="none" />
            </g>
          ) : null}

          {/* ============================================================
              MIX & MATCH CHEST / PLACKET DESIGN (INDEPENDENT OF COLLAR!)
              ============================================================ */}
          {config.placketStyle === "omani-embroidered" && (
            <g>
              <rect x="204.5" y="114" width="11" height="106" fill={accent} rx="1" />
              <rect x="206.8" y="114" width="6.4" height="103" fill={config.colorHex} />
              <line x1="210" y1="115" x2="210" y2="218" stroke={accent} strokeWidth="1.2" strokeDasharray="2 2.5" />
              {/* Right-Side Omani Furakha Tassel */}
              <path d="M201 116 L195 144" stroke={accent} strokeWidth="1.7" fill="none" />
              <path d="M195 142 L191 155 L199 155 Z" fill={accent} />
            </g>
          )}

          {config.placketStyle === "emirati-minimal" && (
            <g>
              <line x1="210" y1="115" x2="210" y2="212" stroke={seamColor} strokeWidth="1" />
              {/* Subtle tonal mini buttons */}
              <circle cx="210" cy="142" r="1.4" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.6" />
              <circle cx="210" cy="164" r="1.4" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.6" />
              {/* Iconic Long Braided Center Tarboosh */}
              <line x1="208" y1="116" x2="208" y2="226" stroke={accent} strokeWidth="3" strokeLinecap="round" />
              <line x1="208" y1="116" x2="208" y2="226" stroke={dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.22)"} strokeWidth="1" strokeDasharray="3 3" />
              <path d="M208 225 L203 244 L213 244 Z" fill={accent} />
            </g>
          )}

          {config.placketStyle === "saudi-strapped" && (
            <g>
              <rect x="202.5" y="115" width="15" height="104" fill={config.colorHex} stroke={seamColor} strokeWidth="1" />
              {/* Dual Horizontal Chest Strap Tabs */}
              <rect x="191" y="147" width="26" height="6.2" rx="1.2" fill={config.colorHex} stroke={seamColor} strokeWidth="1" />
              <rect x="191" y="159" width="26" height="6.2" rx="1.2" fill={config.colorHex} stroke={seamColor} strokeWidth="1" />
              <rect x="193" y="148.5" width="3.2" height="3.2" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.7" />
              <rect x="193" y="160.5" width="3.2" height="3.2" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.7" />
            </g>
          )}

          {config.placketStyle === "qatari-pointed" && (
            <g>
              <path
                d="M203 115 L217 115 L217 208 L210 219 L203 208 Z"
                fill={config.colorHex}
                stroke={seamColor}
                strokeWidth="1"
              />
            </g>
          )}

          {config.placketStyle === "kuwaiti-concealed" && (
            <g>
              <rect x="202" y="115" width="16" height="103" fill={config.colorHex} stroke={seamColor} strokeWidth="1" />
            </g>
          )}

          {config.placketStyle === "kuwaiti-exposed-buttons" && (
            <g>
              <rect x="203" y="115" width="14" height="101" fill={config.colorHex} stroke={seamColor} strokeWidth="0.9" />
              <circle cx="210" cy="142" r="2.6" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
              <circle cx="210" cy="164" r="2.6" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
              <circle cx="210" cy="186" r="2.6" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
              {/* Signature horizontal contrast bar-tack */}
              <rect x="202.5" y="213" width="15" height="3.2" rx="1" fill={accent} />
            </g>
          )}

          {config.placketStyle === "bahraini-slim-buttons" && (
            <g>
              <line x1="210" y1="115" x2="210" y2="210" stroke={seamColor} strokeWidth="0.9" />
              <circle cx="210" cy="142" r="2.1" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.7" />
              <circle cx="210" cy="168" r="2.1" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.7" />
              <circle cx="210" cy="194" r="2.1" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.7" />
            </g>
          )}

          {/* ============================================================
              LOCKED SIGNATURE COLLAR / NECKLINE (IDENTITY-CRITICAL!)
              ============================================================ */}
          {isCollarless && (
            <g id="collar-collarless">
              {isOmaniCollar ? (
                <>
                  <path
                    d="M188 103 Q210 120 232 103"
                    fill="none"
                    stroke={accent}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M189 103 Q210 119 231 103"
                    fill="none"
                    stroke={dark ? "#FFFFFF" : "#F5F1EB"}
                    strokeWidth="1.2"
                    strokeDasharray="2 3"
                  />
                </>
              ) : (
                <path
                  d="M188 103 Q210 120 232 103"
                  fill="none"
                  stroke={seamColor}
                  strokeWidth="1.4"
                />
              )}
            </g>
          )}

          {isFoldedShirtCollar && (
            <g id="collar-folded-shirt">
              {/* Inner collar stand */}
              <path
                d="M188 94 Q210 105 232 94 L232 109 Q210 120 188 109 Z"
                fill={config.colorHex}
                stroke={seamColor}
                strokeWidth="1"
              />
              {/* Left & right crisp folded pointed shirt collar flaps */}
              <path
                d="M188 95 L178 112 L203 123 L210 111 L192 98 Z"
                fill={config.colorHex}
                stroke={seamColor}
                strokeWidth="1.15"
              />
              <path
                d="M232 95 L242 112 L217 123 L210 111 L228 98 Z"
                fill={config.colorHex}
                stroke={seamColor}
                strokeWidth="1.15"
              />
              {/* Collar button identifier (1 or 2) */}
              {config.collarButtonCount === 2 ? (
                <>
                  <circle cx="210" cy="105" r="2.1" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
                  <circle cx="210" cy="112" r="2.1" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
                </>
              ) : config.collarButtonCount === 1 ? (
                <circle cx="210" cy="109" r="2.3" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
              ) : null}
            </g>
          )}

          {!isCollarless && !isFoldedShirtCollar && (
            <g id="collar-mandarin-family">
              {isAbboodiCollar ? (
                /* ABBOODI / BAHRAINI — SIGNATURE OPEN CENTER GAP (V OR SHARP BOX) */
                <>
                  <path
                    d={
                      config.collarGapShape === "sharp-box"
                        ? "M188 93 L205 97 L205 117 Q195 115 188 109 Z"
                        : "M188 93 L203 97 L209.5 116 Q196 115 188 109 Z"
                    }
                    fill={config.colorHex}
                    stroke={seamColor}
                    strokeWidth="1.15"
                  />
                  <path
                    d={
                      config.collarGapShape === "sharp-box"
                        ? "M232 93 L215 97 L215 117 Q225 115 232 109 Z"
                        : "M232 93 L217 97 L210.5 116 Q224 115 232 109 Z"
                    }
                    fill={config.colorHex}
                    stroke={seamColor}
                    strokeWidth="1.15"
                  />
                  {/* Show warm skin inside the iconic open Abboodi center gap */}
                  <path
                    d={
                      config.collarGapShape === "sharp-box"
                        ? "M205.5 97 L214.5 97 L214.5 116 L205.5 116 Z"
                        : "M203.5 97 L216.5 97 L210 116 Z"
                    }
                    fill="#CE9F7B"
                  />
                </>
              ) : (
                /* CLOSED MANDARIN BAND (SAUDI 2-BTN / KUWAITI 1-BTN / KUWAITI CONTRAST) */
                <>
                  <path
                    d="M188 93 Q210 105 232 93 L232 109 Q210 121 188 109 Z"
                    fill={config.colorHex}
                    stroke={seamColor}
                    strokeWidth="1.15"
                  />
                  {/* Kuwaiti Contrast Top Edge Piping */}
                  {isContrastCollar && (
                    <path
                      d="M188 93.5 Q210 105.5 232 93.5"
                      fill="none"
                      stroke={accent}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  )}
                  {/* Collar button identifier (0 / 1 / 2) */}
                  {config.collarButtonCount === 2 ? (
                    <>
                      <rect x="208.1" y="102.5" width="3.8" height="3.8" rx="0.8" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
                      <rect x="208.1" y="108.5" width="3.8" height="3.8" rx="0.8" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
                    </>
                  ) : config.collarButtonCount === 1 ? (
                    <circle cx="210" cy="108" r="2.7" fill={btn.fill} stroke={btn.stroke} strokeWidth="0.8" />
                  ) : null}
                </>
              )}
            </g>
          )}
        </g>

        {/* ============================================================
            LIVE TAILOR MEASUREMENT CALLOUTS BESIDE THE PERSON (NO S/M/L!)
            ============================================================ */}
        {showMeasurements && !zoomed && (
          <g id="tailor-measurements" className="font-sans">
            {/* Guide Lines */}
            <g stroke="#B88E3B" strokeWidth="1" strokeDasharray="3 3" opacity="0.85">
              {/* Height / Length vertical line */}
              <line x1="94" y1="108" x2="94" y2="504" />
              <line x1="88" y1="108" x2="100" y2="108" strokeDasharray="none" />
              <line x1="88" y1="504" x2="100" y2="504" strokeDasharray="none" />

              {/* Shoulder horizontal */}
              <line x1="148" y1="120" x2="324" y2="120" />
              {/* Neck callout */}
              <line x1="232" y1="102" x2="324" y2="82" />
              {/* Chest horizontal */}
              <line x1="102" y1="176" x2="270" y2="176" />
              {/* Waist / Maja horizontal */}
              <line x1="102" y1="246" x2="272" y2="246" />
              {/* Sleeve vertical along right arm */}
              <line x1="316" y1="122" x2="316" y2="306" />
              <line x1="310" y1="306" x2="322" y2="306" strokeDasharray="none" />
              {/* Cuff callout */}
              <line x1="306" y1="311" x2="324" y2="340" />
              {/* Hem / Bottom horizontal */}
              <line x1="102" y1="496" x2="282" y2="496" />
            </g>

            {/* Left-Side Pills */}
            {[
              { y: 176, label: labelText("Chest", "", "الصدر"), val: `${m.chest} ${u}` },
              { y: 246, label: labelText("Waist", "Maja", "الخصر"), val: `${m.waist} ${u}` },
              { y: 342, label: labelText("Height", "", "الطول"), val: `${m.length} ${u}` },
              { y: 496, label: labelText("Hem", "Bot.", "الأسفل"), val: `${m.bottomWidth} ${u}` },
            ].map((item) => (
              <g key={item.label} transform={`translate(10, ${item.y - 16})`}>
                <rect width="88" height="32" rx="6" fill="#181614" fillOpacity="0.92" stroke="#C5A059" strokeWidth="0.9" />
                <text x="44" y="12.5" textAnchor="middle" fill="#E3CE9C" fontSize="7.4" fontWeight="600">
                  {item.label}
                </text>
                <text x="44" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="700">
                  {item.val}
                </text>
              </g>
            ))}

            {/* Right-Side Pills */}
            {[
              { y: 78, label: labelText("Neck", "Gola", "الرقبة"), val: `${m.neck} ${u}` },
              { y: 124, label: labelText("Shoulder", "Kadh", "الكتف"), val: `${m.shoulder} ${u}` },
              { y: 215, label: labelText("Sleeve", "Hata", "الكم"), val: `${m.sleeve} ${u}` },
              { y: 342, label: labelText("Cuff", "", "المعصم"), val: `${m.cuff} ${u}` },
            ].map((item) => (
              <g key={item.label} transform={`translate(322, ${item.y - 16})`}>
                <rect width="88" height="32" rx="6" fill="#181614" fillOpacity="0.92" stroke="#C5A059" strokeWidth="0.9" />
                <text x="44" y="12.5" textAnchor="middle" fill="#E3CE9C" fontSize="7.4" fontWeight="600">
                  {item.label}
                </text>
                <text x="44" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="700">
                  {item.val}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
