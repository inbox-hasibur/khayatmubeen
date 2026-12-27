"use client";

import dynamic from "next/dynamic";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  RotateCw,
  ZoomIn,
  Ruler,
  Layers,
  Sparkles,
  Share2,
  Check,
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
  RotateCcw,
  MapPin,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  ACCENT_COLORS,
  ButtonMaterial,
  CollarStyle,
  CuffStyle,
  FABRICS,
  OFFICIAL_COLOR_PRESETS,
  PlacketStyle,
  PocketStyle,
  REGIONAL_CUTS,
  RegionalCutId,
} from "@/lib/catalog";
import { formatExactPrice } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/seo";
import type { CameraPreset } from "@/components/3d/StudioScene";

const StudioScene = dynamic(() => import("@/components/3d/StudioScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-charcoal text-gold">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
        <p className="text-xs uppercase tracking-[0.22em]">Loading 3D Atelier…</p>
      </div>
    </div>
  ),
});

function CustomizeStudioInner() {
  const searchParams = useSearchParams();
  const {
    lang,
    countryCode,
    config,
    setCut,
    updateConfig,
    updateMeasurement,
    resetConfig,
    addToCart,
  } = useStore();

  const [activeStep, setActiveStep] = useState<number>(1);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("step1");
  const [autoSpin, setAutoSpin] = useState<boolean>(true);
  const [seasonFilter, setSeasonFilter] = useState<"all" | "summer" | "winter" | "all-season">("all");
  const [copiedLink, setCopiedLink] = useState(false);

  // Hydrate initial URL parameters (shareable builds + deep links from storefront)
  useEffect(() => {
    const urlCut = searchParams.get("cut") as RegionalCutId | null;
    const urlFabric = searchParams.get("fabric");
    const urlColor = searchParams.get("color");
    const urlStep = Number(searchParams.get("step"));

    if (urlCut && REGIONAL_CUTS.some((c) => c.id === urlCut)) {
      setCut(urlCut);
    }
    if (urlFabric && FABRICS.some((f) => f.id === urlFabric)) {
      updateConfig({ fabricId: urlFabric });
    }
    if (urlColor && /^#[0-9a-fA-F]{6}$/.test(urlColor)) {
      updateConfig({ colorHex: urlColor });
    }
    if (urlStep >= 1 && urlStep <= 4) {
      setActiveStep(urlStep);
      setCameraPreset(`step${urlStep}` as CameraPreset);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentCut = useMemo(
    () => REGIONAL_CUTS.find((c) => c.id === config.cutId) ?? REGIONAL_CUTS[0],
    [config.cutId]
  );

  const currentFabric = useMemo(
    () => FABRICS.find((f) => f.id === config.fabricId) ?? FABRICS[0],
    [config.fabricId]
  );

  const filteredFabrics = useMemo(() => {
    if (seasonFilter === "all") return FABRICS;
    return FABRICS.filter((f) => f.season === seasonFilter);
  }, [seasonFilter]);

  // Live price breakdown in OMR (auto-converted via formatExactPrice)
  const microDetailFeeOMR =
    (config.buttonMaterial === "gold-rimmed" ? 2 : 0) +
    (config.pocketStyle === "chest-plus-phone" ? 1 : 0);
  const totalOMR = currentCut.basePriceOMR + currentFabric.priceDeltaOMR + microDetailFeeOMR;

  const handleStepChange = (step: number) => {
    setActiveStep(step);
    setCameraPreset(`step${step}` as CameraPreset);
    if (step !== 1) setAutoSpin(false);
  };

  const handleShareBuild = async () => {
    const params = new URLSearchParams({
      cut: config.cutId,
      fabric: config.fabricId,
      color: config.colorHex,
      step: String(activeStep),
    });
    const url = `${window.location.origin}/customize?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      window.prompt("Copy your shareable 3D build link:", url);
    }
  };

  const buildSummaryTags = () => [
    currentCut.shortNameEn,
    currentFabric.originKey + " " + currentFabric.gsm + "GSM",
    `Button: ${config.buttonMaterial}`,
    config.sizeMode === "standard"
      ? `Size ${config.standardSize}`
      : `Custom L:${config.measurements.length} C:${config.measurements.chest} ${config.unit}`,
    ...(config.homeAppointment ? [`Fitting: ${config.appointmentCity}`] : []),
  ];

  const handleAddToBag = () => {
    addToCart({
      id: `custom-${config.cutId}-${config.fabricId}-${config.colorHex}-${Date.now()}`,
      type: "custom-3d",
      nameEn: `Bespoke ${currentCut.nameEn}`,
      nameAr: `تفصيل خاص — ${currentCut.nameAr}`,
      image: currentCut.image,
      unitPriceOMR: totalOMR,
      quantity: 1,
      sizeLabel:
        config.sizeMode === "standard"
          ? `Size ${config.standardSize}`
          : `Custom (${config.unit})`,
      colorHex: config.colorHex,
      customConfig: config,
      detailsSummary: buildSummaryTags(),
    });
  };

  const handleDirectWhatsApp = () => {
    const msg = [
      `Hello Mobin Gents Tailor (خياط مبين)!`,
      `I designed a custom 3D Thobe build:`,
      `• Cut: ${currentCut.nameEn} (${currentCut.nameAr})`,
      `• Fabric: ${currentFabric.nameEn} (${currentFabric.gsm} GSM)`,
      `• Shade Hex: ${config.colorHex}`,
      `• Collar: ${config.collarStyle}`,
      `• Placket: ${config.placketStyle}`,
      `• Buttons: ${config.buttonMaterial}`,
      `• Cuff: ${config.cuffStyle}`,
      `• Pocket: ${config.pocketStyle}`,
      `• Tassel/Accent: ${config.tasselColor} / Trim: ${config.trimColor}`,
      config.sizeMode === "standard"
        ? `• Size: Standard ${config.standardSize}`
        : `• Measurements (${config.unit}): Length ${config.measurements.length}, Chest ${config.measurements.chest}, Waist ${config.measurements.waist}, Shoulder ${config.measurements.shoulder}, Sleeve ${config.measurements.sleeve}, Neck ${config.measurements.neck}`,
      config.homeAppointment
        ? `• Fitting Appointment Requested: ${config.appointmentCity}`
        : "",
      `• Estimated Price: ${formatExactPrice(totalOMR, countryCode, "en")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const stepIcons = [Layers, Sparkles, ZoomIn, Ruler];

  return (
    <div className="flex min-h-[calc(100vh-140px)] flex-col bg-obsidian text-sand lg:h-[calc(100vh-140px)] lg:flex-row lg:overflow-hidden">
      {/* ================================================================
          LEFT / CENTER 65%: INTERACTIVE 3D VIEWPORT
          ================================================================ */}
      <div className="relative h-[56vh] w-full shrink-0 blueprint-backdrop lg:h-full lg:w-[64%]">
        <StudioScene
          config={config}
          activeStep={activeStep}
          cameraPreset={cameraPreset}
          autoSpin={autoSpin}
        />

        {/* Subtle Luxury Corner Reticles */}
        <div className="pointer-events-none absolute inset-4">
          <div className="absolute start-0 top-0 h-5 w-5 border-s border-t border-gold/45" />
          <div className="absolute end-0 top-0 h-5 w-5 border-e border-t border-gold/45" />
          <div className="absolute bottom-0 start-0 h-5 w-5 border-b border-s border-gold/45" />
          <div className="absolute bottom-0 end-0 h-5 w-5 border-b border-e border-gold/45" />
        </div>

        {/* Top-Left Live HUD Spec Readout (frosted backing guarantees legibility over white fabric macro zoom) */}
        <div className="pointer-events-none absolute start-5 top-5 max-w-[275px] space-y-1.5 rounded-xl border border-white/10 bg-obsidian/72 px-4 py-3 backdrop-blur-md">
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {lang === "ar" ? "استوديو خياط مبين 3D" : "MOBIN 3D ATELIER"}
          </div>
          <h1 className="font-display text-lg font-medium leading-tight text-ivory sm:text-xl">
            {lang === "ar" ? currentCut.nameAr : currentCut.nameEn}
          </h1>
          <p className="text-[11px] text-sand/85">
            {lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn} •{" "}
            <span className="text-gold">{currentFabric.gsm} GSM</span>
          </p>
          {currentCut.isGovStandard && (
            <div className="inline-flex items-center gap-1 rounded border border-gold/45 bg-gold/15 px-2 py-0.5 text-[10px] font-medium text-gold-light">
              <ShieldCheck className="h-3 w-3" />
              <span>
                {lang === "ar" ? "مطابق للمواصفات الرسمية" : "Government Standard Compliant"}
              </span>
            </div>
          )}
        </div>

        {/* Top-Right Reset & Share */}
        <div className="absolute end-6 top-6 flex items-center gap-2">
          <button
            type="button"
            onClick={resetConfig}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-charcoal/80 px-3 py-1.5 text-[11px] text-sand/85 backdrop-blur-md transition hover:border-gold hover:text-gold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{UI_TEXT.studio.resetView[lang]}</span>
          </button>
          <button
            type="button"
            onClick={handleShareBuild}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-charcoal/85 px-3.5 py-1.5 text-[11px] font-medium text-gold backdrop-blur-md transition hover:bg-gold hover:text-charcoal"
          >
            {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
            <span>
              {copiedLink
                ? UI_TEXT.studio.copied[lang]
                : UI_TEXT.studio.shareBuild[lang]}
            </span>
          </button>
        </div>

        {/* Bottom Camera Angle & Preset Choreography Dock */}
        <div className="absolute bottom-5 left-1/2 z-10 flex max-w-[95%] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-charcoal/85 p-1.5 backdrop-blur-md">
          {(
            [
              { id: "front", label: lang === "ar" ? "أمام" : "Front" },
              { id: "side", label: lang === "ar" ? "جانب" : "Side" },
              { id: "back", label: lang === "ar" ? "خلف" : "Back" },
              { id: "step2", label: lang === "ar" ? "الياقة" : "Collar Zoom" },
              { id: "step3", label: lang === "ar" ? "القماش" : "Macro Weave" },
              { id: "step4", label: lang === "ar" ? "المخطط" : "Blueprint" },
            ] as { id: CameraPreset; label: string }[]
          ).map((cam) => (
            <button
              key={cam.id}
              type="button"
              onClick={() => {
                setCameraPreset(cam.id);
                setAutoSpin(false);
                if (cam.id === "step2") setActiveStep(2);
                if (cam.id === "step3") setActiveStep(3);
                if (cam.id === "step4") setActiveStep(4);
                if (cam.id === "front" || cam.id === "side" || cam.id === "back") {
                  if (activeStep === 4) setActiveStep(1);
                }
              }}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                cameraPreset === cam.id
                  ? "bg-gold text-charcoal"
                  : "text-sand/80 hover:text-ivory"
              }`}
            >
              {cam.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setAutoSpin((v) => !v);
              setCameraPreset("step1");
            }}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
              autoSpin ? "border border-gold/60 bg-gold/20 text-gold" : "text-sand/80 hover:text-ivory"
            }`}
          >
            <RotateCw className={`h-3 w-3 ${autoSpin ? "animate-spin" : ""}`} />
            <span>360°</span>
          </button>
        </div>
      </div>

      {/* ================================================================
          RIGHT 35%: MODULAR PC-BUILDER CONFIGURATOR PANEL
          ================================================================ */}
      <aside className="flex flex-1 flex-col border-s border-white/10 bg-[#141413] lg:h-full lg:w-[36%]">
        {/* Step Tabs */}
        <div className="grid grid-cols-4 border-b border-white/10 bg-charcoal">
          {UI_TEXT.studio.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            const active = activeStep === step.id;
            return (
              <button
                key={step.id}
                type="button"
                id={`studio-step-${step.id}`}
                onClick={() => handleStepChange(step.id)}
                className={`flex flex-col items-center gap-1 border-b-2 px-2 py-3 text-[10px] font-semibold uppercase tracking-wider transition ${
                  active
                    ? "border-gold bg-white/5 text-gold"
                    : "border-transparent text-sand/55 hover:text-sand"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate">{step.title[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Step Controls */}
        <div className="studio-scroll flex-1 overflow-y-auto p-5">
          {/* STEP 1: REGIONAL CUTS & OFFICIAL STANDARDS */}
          {activeStep === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar"
                    ? "اختر القصة الخليجية والمعيار"
                    : "Select Regional Cut & Standard"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "كل قصة تضبط تلقائياً الياقة والمرد والأزرار والفراخة وفق المواصفات الأصيلة."
                    : "Selecting a cut configures authentic collar, placket, button, and tassel architecture."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {REGIONAL_CUTS.map((cut) => {
                  const selected = cut.id === config.cutId;
                  return (
                    <button
                      key={cut.id}
                      type="button"
                      onClick={() => {
                        setCut(cut.id);
                        setCameraPreset("step1");
                      }}
                      className={`group relative flex flex-col overflow-hidden rounded-lg border text-start transition ${
                        selected
                          ? "border-gold bg-gold/10 ring-1 ring-gold/40"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30"
                      }`}
                    >
                      <div className="relative h-28 w-full overflow-hidden">
                        <img
                          src={cut.image}
                          alt={cut.nameEn}
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        />
                        {cut.isGovStandard && (
                          <span className="absolute start-1.5 top-1.5 rounded bg-charcoal/90 px-1.5 py-0.5 text-[9px] font-semibold text-gold">
                            {lang === "ar" ? "رسمي" : "GOV"}
                          </span>
                        )}
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs font-semibold text-ivory">
                          {lang === "ar" ? cut.shortNameAr : cut.shortNameEn}
                        </p>
                        <p className="mt-0.5 text-[10px] tabular-nums text-gold">
                          {formatExactPrice(cut.basePriceOMR, countryCode, lang)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Cut Tailoring Spec Card */}
              <div className="rounded-lg border border-gold/25 bg-white/[0.03] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {lang === "ar" ? "مواصفات القصة المختارة" : "SPECIFICATION NOTES"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-sand/80">
                  {lang === "ar" ? currentCut.descriptionAr : currentCut.descriptionEn}
                </p>
                <ul className="mt-3 space-y-1.5 text-[11px] text-sand/70">
                  {(lang === "ar" ? currentCut.specRulesAr : currentCut.specRulesEn).map(
                    (rule, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        <span>{rule}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          )}

          {/* STEP 2: MICRO-DETAILS (COLLAR ZOOM) */}
          {activeStep === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar" ? "التفاصيل الدقيقة والياقة" : "Collar, Buttons & Trim"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "تم تقريب الكاميرا تلقائياً على الياقة والصدر لمعاينة أدق التفاصيل."
                    : "Camera zoomed to upper chest & neckline to inspect every trim & button."}
                </p>
              </div>

              {/* Garment Base Shade */}
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "درجة اللون الأساسي" : "Garment Shade (Official & Seasonal)"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {OFFICIAL_COLOR_PRESETS.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      title={lang === "ar" ? sw.nameAr : sw.nameEn}
                      onClick={() => updateConfig({ colorHex: sw.hex })}
                      className={`h-8 w-8 rounded-full border-2 transition ${
                        config.colorHex === sw.hex
                          ? "scale-110 border-gold ring-2 ring-gold/40"
                          : "border-white/25 hover:border-white/60"
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Collar Override */}
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "شكل الياقة" : "Collar Shape"}
                </label>
                <select
                  value={config.collarStyle}
                  onChange={(e) => {
                    updateConfig({ collarStyle: e.target.value as CollarStyle });
                    setCameraPreset("step2");
                  }}
                  className="w-full rounded border border-white/15 bg-charcoal px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                >
                  <option value="omani-round-embroidered">Omani Round Embroidered (Sanjaf)</option>
                  <option value="emirati-collarless">Emirati Collarless Minimal</option>
                  <option value="saudi-mandarin-double">Saudi Double-Snap Mandarin</option>
                  <option value="qatari-folded-shirt">Qatari Stiff Folded Shirt Collar</option>
                  <option value="kuwaiti-mandarin">Kuwaiti Flat Mandarin Band</option>
                  <option value="kuwaiti-contrast-piped">Kuwaiti Contrast Piped Collar</option>
                  <option value="bahraini-notched">Bahraini Open V-Notch Band</option>
                </select>
              </div>

              {/* Placket Style */}
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "تصميم المرد الأمامي" : "Placket Style"}
                </label>
                <select
                  value={config.placketStyle}
                  onChange={(e) =>
                    updateConfig({ placketStyle: e.target.value as PlacketStyle })
                  }
                  className="w-full rounded border border-white/15 bg-charcoal px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                >
                  <option value="omani-embroidered">Omani Vertical Embroidered</option>
                  <option value="emirati-minimal">Emirati Minimal Concealed</option>
                  <option value="saudi-strapped">Saudi Dual Chest Straps</option>
                  <option value="qatari-pointed">Qatari Concealed Pointed Tip</option>
                  <option value="kuwaiti-concealed">Kuwaiti Wide Concealed</option>
                  <option value="kuwaiti-exposed-buttons">Kuwaiti Exposed Buttons + Bar-Tack</option>
                  <option value="bahraini-slim-buttons">Bahraini Slim 3-Button</option>
                </select>
              </div>

              {/* Button Material */}
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "خامة الأزرار" : "Button Material"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "pearl", label: "Mother of Pearl" },
                      { id: "matte-black", label: "Matte Onyx" },
                      { id: "gold-rimmed", label: "Gold-Rimmed (+)" },
                      { id: "brushed-silver", label: "Brushed Silver" },
                      { id: "hidden-snap", label: "Hidden Snap" },
                    ] as { id: ButtonMaterial; label: string }[]
                  ).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => updateConfig({ buttonMaterial: b.id })}
                      className={`rounded border px-3 py-2 text-start text-[11px] font-medium transition ${
                        config.buttonMaterial === b.id
                          ? "border-gold bg-gold/15 text-gold"
                          : "border-white/10 bg-white/[0.03] text-sand/80 hover:border-white/30"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cuff & Pocket */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "الأكمام" : "Cuff Style"}
                  </label>
                  <select
                    value={config.cuffStyle}
                    onChange={(e) =>
                      updateConfig({ cuffStyle: e.target.value as CuffStyle })
                    }
                    className="w-full rounded border border-white/15 bg-charcoal px-2.5 py-2 text-[11px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-embroidered">Omani Embroidered</option>
                    <option value="open-straight">Wide Open Straight</option>
                    <option value="saudi-barrel">Saudi Barrel Cuff</option>
                    <option value="qatari-tailored">Qatari Cufflink Ready</option>
                    <option value="contrast-piped">Contrast Piped Cuff</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "الجيوب" : "Pockets"}
                  </label>
                  <select
                    value={config.pocketStyle}
                    onChange={(e) =>
                      updateConfig({ pocketStyle: e.target.value as PocketStyle })
                    }
                    className="w-full rounded border border-white/15 bg-charcoal px-2.5 py-2 text-[11px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="side-only">Side Hidden Only</option>
                    <option value="left-chest">Left Chest + Side</option>
                    <option value="chest-plus-phone">Chest + Phone Slot (+)</option>
                  </select>
                </div>
              </div>

              {/* Tassel / Embroidery / Piping Accent Color */}
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar"
                    ? "لون الفراخة / التطريز / الحواف"
                    : "Tassel / Embroidery / Piping Color"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={lang === "ar" ? c.nameAr : c.nameEn}
                      onClick={() =>
                        updateConfig({
                          tasselColor: c.hex,
                          trimColor: c.hex,
                          embroideryColor: c.hex,
                        })
                      }
                      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] transition ${
                        config.tasselColor === c.hex
                          ? "border-gold bg-gold/15 text-gold"
                          : "border-white/15 text-sand/75 hover:border-white/40"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/25"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{lang === "ar" ? c.nameAr : c.nameEn}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: FABRIC LIBRARY WITH LIVE MACRO ZOOM */}
          {activeStep === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar" ? "الأقمشة الفاخرة (معاينة ماكرو)" : "Fabric Library & Macro Weave"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "اختر القماش لمشاهدة ملمس النسيج ولمعانه مباشرة عن قرب."
                    : "Tap any mill fabric to macro-zoom onto the chest weave in real time."}
                </p>
              </div>

              {/* Season Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(["all", "summer", "winter", "all-season"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeasonFilter(s)}
                    className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                      seasonFilter === s
                        ? "border-gold bg-gold text-charcoal"
                        : "border-white/15 text-sand/70 hover:border-gold/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredFabrics.map((fab) => {
                  const selected = fab.id === config.fabricId;
                  return (
                    <div
                      key={fab.id}
                      onClick={() => {
                        updateConfig({ fabricId: fab.id });
                        setCameraPreset("step3");
                      }}
                      className={`cursor-pointer rounded-lg border p-3.5 transition ${
                        selected
                          ? "border-gold bg-gold/10"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-ivory">
                            {lang === "ar" ? fab.nameAr : fab.nameEn}
                          </p>
                          <p className="mt-0.5 text-[10px] text-sand/65">
                            {lang === "ar" ? fab.originAr : fab.originEn} • {fab.gsm} GSM •{" "}
                            <span className="uppercase">{fab.season}</span>
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-semibold tabular-nums text-gold">
                          +{formatExactPrice(fab.priceDeltaOMR, countryCode, lang)}
                        </span>
                      </div>

                      <p className="mt-2 text-[11px] leading-relaxed text-sand/70">
                        {lang === "ar" ? fab.descriptionAr : fab.descriptionEn}
                      </p>

                      {/* Swatches */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {fab.swatches.map((sw) => (
                          <button
                            key={sw.hex}
                            type="button"
                            title={lang === "ar" ? sw.nameAr : sw.nameEn}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateConfig({ fabricId: fab.id, colorHex: sw.hex });
                              setCameraPreset("step3");
                            }}
                            className={`h-6 w-6 rounded-full border-2 transition ${
                              selected && config.colorHex === sw.hex
                                ? "scale-110 border-gold"
                                : "border-white/25 hover:border-white/70"
                            }`}
                            style={{ backgroundColor: sw.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: MEASUREMENTS & BLUEPRINT FIT */}
          {activeStep === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar" ? "المقاسات الدقيقة" : "Tailored Measurements"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "تظهر قياساتك مباشرة على مخطط الأبعاد الذهبي فوق المجسم."
                    : "Dimensions update live on the 3D blueprint overlay rings."}
                </p>
              </div>

              {/* Standard vs Custom Mode */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateConfig({ sizeMode: "standard" })}
                  className={`rounded border py-2.5 text-xs font-semibold transition ${
                    config.sizeMode === "standard"
                      ? "border-gold bg-gold text-charcoal"
                      : "border-white/15 text-sand/75 hover:border-gold/50"
                  }`}
                >
                  {lang === "ar" ? "مقاس قياسي (S–3XL)" : "Standard Size"}
                </button>
                <button
                  type="button"
                  onClick={() => updateConfig({ sizeMode: "custom" })}
                  className={`rounded border py-2.5 text-xs font-semibold transition ${
                    config.sizeMode === "custom"
                      ? "border-gold bg-gold text-charcoal"
                      : "border-white/15 text-sand/75 hover:border-gold/50"
                  }`}
                >
                  {lang === "ar" ? "مقاس مخصص بالكامل" : "Custom Tailored"}
                </button>
              </div>

              {config.sizeMode === "standard" ? (
                <div className="grid grid-cols-3 gap-2">
                  {(["S", "M", "L", "XL", "2XL", "3XL"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateConfig({ standardSize: sz })}
                      className={`rounded border py-3 text-sm font-semibold transition ${
                        config.standardSize === sz
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-white/10 bg-white/[0.03] text-ivory hover:border-white/30"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Unit toggle */}
                  <div className="flex items-center justify-end gap-2 text-xs">
                    <span className="text-sand/60">{lang === "ar" ? "الوحدة:" : "Unit:"}</span>
                    {(["in", "cm"] as const).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => updateConfig({ unit })}
                        className={`rounded px-2.5 py-1 text-[11px] font-semibold uppercase ${
                          config.unit === unit
                            ? "bg-gold text-charcoal"
                            : "border border-white/15 text-sand/70"
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { key: "length", labelEn: "Full Length", labelAr: "الطول الكلي" },
                        { key: "chest", labelEn: "Chest Width", labelAr: "الصدر" },
                        { key: "waist", labelEn: "Waist Width", labelAr: "الخصر" },
                        { key: "shoulder", labelEn: "Shoulder Span", labelAr: "الكتف" },
                        { key: "sleeve", labelEn: "Sleeve Length", labelAr: "طول الكم" },
                        { key: "neck", labelEn: "Neck Collar", labelAr: "محيط الرقبة" },
                      ] as const
                    ).map((field) => (
                      <div key={field.key}>
                        <label className="mb-1 block text-[11px] text-sand/75">
                          {lang === "ar" ? field.labelAr : field.labelEn} ({config.unit})
                        </label>
                        <input
                          type="text"
                          value={config.measurements[field.key]}
                          onChange={(e) => updateMeasurement(field.key, e.target.value)}
                          className="w-full rounded border border-white/15 bg-charcoal px-3 py-2 text-sm tabular-nums text-ivory focus:border-gold focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Home / Showroom Measurement Booking (Sohar & Muscat) */}
              <div className="rounded-lg border border-gold/30 bg-gold/5 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={config.homeAppointment}
                    onChange={(e) =>
                      updateConfig({ homeAppointment: e.target.checked })
                    }
                    className="mt-0.5 accent-[#C5A059]"
                  />
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-gold">
                      <MapPin className="h-3.5 w-3.5" />
                      {lang === "ar"
                        ? "احجز قياساً في المعرض أو المنزل (صحار / مسقط)"
                        : "Book Home / Showroom Measurement (Sohar or Muscat)"}
                    </span>
                    <p className="mt-1 text-[11px] text-sand/70">
                      {lang === "ar"
                        ? "سيؤكد الخياط موعدك مباشرة عبر واتساب مع تعديلات مجانية."
                        : "Our master tailor will confirm your fitting slot via WhatsApp with free alterations."}
                    </p>
                  </div>
                </label>

                {config.homeAppointment && (
                  <div className="mt-3 flex gap-2 ps-6">
                    {(["Sohar", "Muscat"] as const).map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => updateConfig({ appointmentCity: city })}
                        className={`rounded border px-3 py-1 text-[11px] font-medium ${
                          config.appointmentCity === city
                            ? "border-gold bg-gold text-charcoal"
                            : "border-white/20 text-sand/75"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Price & Conversion Bar */}
        <div className="border-t border-white/10 bg-charcoal p-5">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-sand/60">
                {lang === "ar" ? "السعر الإجمالي للتفصيل" : "Estimated Bespoke Total"}
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums text-gold">
                {formatExactPrice(totalOMR, countryCode, lang)}
              </p>
            </div>
            <div className="text-end text-[10px] text-sand/60">
              <p>
                Cut: {formatExactPrice(currentCut.basePriceOMR, countryCode, lang)}
              </p>
              <p>
                Fabric: +{formatExactPrice(currentFabric.priceDeltaOMR, countryCode, lang)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            <button
              type="button"
              id="studio-add-to-bag"
              onClick={handleAddToBag}
              className="btn-luxury col-span-4 flex items-center justify-center gap-2 bg-gold py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-gold-light"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{UI_TEXT.studio.addToBag[lang]}</span>
            </button>
            <button
              type="button"
              title="Order via WhatsApp"
              onClick={handleDirectWhatsApp}
              className="col-span-1 flex items-center justify-center border border-gold/50 bg-white/5 text-gold transition hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function CustomizePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center bg-obsidian text-gold">
          Loading 3D Bespoke Studio…
        </div>
      }
    >
      <CustomizeStudioInner />
    </Suspense>
  );
}
