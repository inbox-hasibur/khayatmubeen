"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";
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
  ArrowLeft,
  Phone,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  ACCENT_COLORS,
  ButtonMaterial,
  CollarButtonCount,
  CollarGapShape,
  CollarStyle,
  CuffStyle,
  FABRICS,
  LowerDrapeStyle,
  OFFICIAL_COLOR_PRESETS,
  PlacketStyle,
  PocketStyle,
  REGIONAL_CUTS,
  RegionalCutId,
} from "@/lib/catalog";
import { formatExactPrice } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";
import { buildWhatsAppUrl, SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL } from "@/lib/seo";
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    lang,
    countryCode,
    config,
    setCut,
    updateConfig,
    switchUnit,
    updateMeasurement,
    resetConfig,
    addToCart,
  } = useStore();

  const [activeStep, setActiveStep] = useState<number>(1);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("step1");
  const [autoSpin, setAutoSpin] = useState<boolean>(true);
  const [seasonFilter, setSeasonFilter] = useState<"all" | "summer" | "winter" | "all-season">("all");
  const [copiedLink, setCopiedLink] = useState(false);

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

  const microDetailFeeOMR =
    (config.buttonMaterial === "gold-rimmed" ? 1.5 : 0) +
    (config.pocketStyle === "chest-plus-phone" ? 0.5 : 0);
  const totalOMR =
    currentCut.basePriceOMR + currentFabric.priceDeltaOMR + microDetailFeeOMR;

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

  const buildSummaryTags = () => {
    const tags = [
      currentCut.shortNameEn,
      `${currentFabric.originKey} ${currentFabric.gsm}GSM`,
    ];
    if (config.collarGapShape !== "none") {
      tags.push(`Gap: ${config.collarGapShape === "sharp-box" ? "Sharp Box" : "V-Notch"}`);
    }
    if (config.collarButtonCount > 0) {
      tags.push(`${config.collarButtonCount} Collar Btn`);
    }
    tags.push(
      config.sizeMode === "standard"
        ? `Size ${config.standardSize}`
        : `L:${config.measurements.length} C:${config.measurements.chest} ${config.unit}`
    );
    if (config.homeAppointment) tags.push("Sohar Fitting");
    return tags;
  };

  const handleAddToBag = () => {
    addToCart({
      id: `custom-${config.cutId}-${config.fabricId}-${config.colorHex}-${config.collarGapShape}-${config.collarButtonCount}-${Date.now()}`,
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
      `• Collar Gap: ${config.collarGapShape}`,
      `• Collar Buttons: ${config.collarButtonCount}`,
      `• Lower Drape: ${config.lowerDrapeStyle}`,
      `• Placket: ${config.placketStyle}`,
      `• Buttons: ${config.buttonMaterial}`,
      `• Cuff: ${config.cuffStyle}`,
      `• Pocket: ${config.pocketStyle}`,
      `• Tassel/Accent: ${config.tasselColor} / Trim: ${config.trimColor}`,
      config.sizeMode === "standard"
        ? `• Size: Standard ${config.standardSize}`
        : `• Measurements (${config.unit}): L:${config.measurements.length}, Chest:${config.measurements.chest}, Waist:${config.measurements.waist}, Shoulder:${config.measurements.shoulder}, Sleeve:${config.measurements.sleeve}, Neck:${config.measurements.neck}, Cuff:${config.measurements.cuff}, Hem:${config.measurements.bottomWidth}`,
      config.homeAppointment ? `• Sohar Fitting Appointment Requested` : "",
      `• Approx Price: ${formatExactPrice(totalOMR, countryCode, "en")} (varies by fabric/measurements)`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const stepIcons = [Layers, Sparkles, ZoomIn, Ruler];

  return (
    <div className="flex min-h-[100dvh] flex-col bg-obsidian pb-20 text-sand lg:h-[calc(100dvh-118px)] lg:min-h-[600px] lg:flex-row lg:overflow-hidden lg:pb-0">
      {/* ================================================================
          LEFT / TOP: INTERACTIVE 3D VIEWPORT (Mobile-responsive!)
          ================================================================ */}
      <div className="relative h-[50dvh] min-h-[340px] w-full shrink-0 blueprint-backdrop sm:h-[56dvh] lg:h-full lg:w-[63%]">
        <StudioScene
          config={config}
          activeStep={activeStep}
          cameraPreset={cameraPreset}
          autoSpin={autoSpin}
        />

        {/* Subtle Luxury Corner Reticles */}
        <div className="pointer-events-none absolute inset-3 sm:inset-4">
          <div className="absolute start-0 top-0 h-4 w-4 border-s border-t border-gold/45 sm:h-5 sm:w-5" />
          <div className="absolute end-0 top-0 h-4 w-4 border-e border-t border-gold/45 sm:h-5 sm:w-5" />
          <div className="absolute bottom-0 start-0 h-4 w-4 border-b border-s border-gold/45 sm:h-5 sm:w-5" />
          <div className="absolute bottom-0 end-0 h-4 w-4 border-b border-e border-gold/45 sm:h-5 sm:w-5" />
        </div>

        {/* Top-Left Back Button + Compact HUD */}
        <div className="absolute start-3 top-3 z-20 flex flex-col items-start gap-2 sm:start-5 sm:top-5">
          <button
            type="button"
            id="studio-back-btn"
            onClick={() => {
              if (window.history.length > 1) router.back();
              else router.push("/");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-obsidian/85 px-3 py-1.5 text-xs font-medium text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{lang === "ar" ? "رجوع" : "Back"}</span>
          </button>

          <div className="pointer-events-none max-w-[235px] space-y-1 rounded-xl border border-white/10 bg-obsidian/75 px-3 py-2 backdrop-blur-md sm:max-w-[275px] sm:px-4 sm:py-2.5">
            <div className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {lang === "ar" ? "خياط مبين 3D" : "MOBIN 3D ATELIER"}
            </div>
            <h1 className="font-display text-sm font-medium leading-tight text-ivory sm:text-lg">
              {lang === "ar" ? currentCut.nameAr : currentCut.nameEn}
            </h1>
            <p className="truncate text-[10px] text-sand/85 sm:text-[11px]">
              {lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn} •{" "}
              <span className="text-gold">{currentFabric.gsm} GSM</span>
            </p>
            {currentCut.isGovStandard && (
              <div className="inline-flex items-center gap-1 rounded border border-gold/45 bg-gold/15 px-1.5 py-0.5 text-[9px] font-medium text-gold-light">
                <ShieldCheck className="h-3 w-3" />
                <span>{lang === "ar" ? "رسمي معتمد" : "Gov Standard"}</span>
              </div>
            )}
          </div>
        </div>

        {/* Top-Right Reset & Share */}
        <div className="absolute end-3 top-3 z-20 flex items-center gap-1.5 sm:end-5 sm:top-5 sm:gap-2">
          <button
            type="button"
            onClick={resetConfig}
            aria-label="Reset configuration"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-charcoal/85 px-2.5 py-1.5 text-[11px] text-sand/85 backdrop-blur-md transition hover:border-gold hover:text-gold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{UI_TEXT.studio.resetView[lang]}</span>
          </button>
          <button
            type="button"
            onClick={handleShareBuild}
            className="inline-flex items-center gap-1 rounded-full border border-gold/45 bg-charcoal/85 px-2.5 py-1.5 text-[11px] font-medium text-gold backdrop-blur-md transition hover:bg-gold hover:text-charcoal sm:px-3.5"
          >
            {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">
              {copiedLink ? UI_TEXT.studio.copied[lang] : UI_TEXT.studio.shareBuild[lang]}
            </span>
          </button>
        </div>

        {/* Bottom Camera Preset Dock */}
        <div className="absolute bottom-3 left-1/2 z-10 flex max-w-[94%] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-charcoal/88 p-1 backdrop-blur-md sm:bottom-4 sm:p-1.5">
          {(
            [
              { id: "front", label: lang === "ar" ? "أمام" : "Front" },
              { id: "side", label: lang === "ar" ? "جانب" : "Side" },
              { id: "back", label: lang === "ar" ? "خلف" : "Back" },
              { id: "step2", label: lang === "ar" ? "الياقة" : "Collar" },
              { id: "step3", label: lang === "ar" ? "القماش" : "Macro" },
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
              className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium transition sm:px-3 sm:py-1.5 sm:text-[11px] ${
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
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium transition sm:px-3 sm:py-1.5 sm:text-[11px] ${
              autoSpin ? "border border-gold/60 bg-gold/20 text-gold" : "text-sand/80 hover:text-ivory"
            }`}
          >
            <RotateCw className={`h-3 w-3 ${autoSpin ? "animate-spin" : ""}`} />
            <span>360°</span>
          </button>
        </div>
      </div>

      {/* ================================================================
          RIGHT / BOTTOM: MODULAR CONFIGURATOR PANEL
          ================================================================ */}
      <aside className="flex flex-1 flex-col border-t border-white/10 bg-[#141413] lg:h-full lg:w-[37%] lg:border-s lg:border-t-0">
        {/* Step Tabs */}
        <div className="sticky top-0 z-10 grid grid-cols-4 border-b border-white/10 bg-charcoal">
          {UI_TEXT.studio.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            const active = activeStep === step.id;
            return (
              <button
                key={step.id}
                type="button"
                id={`studio-step-${step.id}`}
                onClick={() => handleStepChange(step.id)}
                className={`flex flex-col items-center gap-1 border-b-2 px-1 py-2.5 text-[9px] font-semibold uppercase tracking-wider transition sm:px-2 sm:py-3 sm:text-[10px] ${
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
        <div className="studio-scroll flex-1 overflow-y-auto p-4 sm:p-5">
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
                    ? "كل تفصيلة صغيرة (فتحة الياقة، عدد الأزرار، نوع الياقة) تحدد هوية الثوب بدقة."
                    : "Every subtle collar gap, button count, and shirt-collar rule defines the authentic GCC style."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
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
                      <div className="relative h-24 w-full overflow-hidden sm:h-28">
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
                      <div className="p-2">
                        <p className="text-[11px] font-semibold text-ivory sm:text-xs">
                          {lang === "ar" ? cut.shortNameAr : cut.shortNameEn}
                        </p>
                        <p className="mt-0.5 text-[10px] tabular-nums text-gold">
                          {lang === "ar" ? "من " : "From "}
                          {formatExactPrice(cut.basePriceOMR, countryCode, lang)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Cut Spec Card */}
              <div className="rounded-lg border border-gold/25 bg-white/[0.03] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {lang === "ar" ? "مواصفات القصة المختارة" : "SENSITIVE STYLE RULES"}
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

          {/* STEP 2: SENSITIVE MICRO-DETAILS (COLLAR ZOOM) */}
          {activeStep === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar" ? "تفاصيل الياقة والأزرار الدقيقة" : "Sensitive Collar, Gap & Buttons"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "تم تقريب الكاميرا على الياقة والصدر لمعاينة شكل الفتحة وعدد الأزرار."
                    : "Zoomed to upper chest to configure Abboodi collar gap, Kuwaiti shirt collar & 1 vs 2 button IDs."}
                </p>
              </div>

              {/* Sensitive Collar Gap Selector (Abboodi / Bahraini hallmark) */}
              <div className="rounded-lg border border-gold/25 bg-gold/[0.04] p-3">
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar"
                    ? "فتحة منتصف الياقة (أساسي في العبودي البحريني)"
                    : "Center Collar Gap Shape (Abboodi / Bahraini Key)"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "none", en: "Closed", ar: "مغلقة" },
                      { id: "v-notch", en: "V-Shape Gap", ar: "فتحة V" },
                      { id: "sharp-box", en: "Sharp Box", ar: "مربع حاد" },
                    ] as { id: CollarGapShape; en: string; ar: string }[]
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        updateConfig({ collarGapShape: g.id });
                        setCameraPreset("step2");
                      }}
                      className={`rounded border px-2 py-2 text-[11px] font-medium transition ${
                        config.collarGapShape === g.id
                          ? "border-gold bg-gold text-charcoal"
                          : "border-white/15 bg-charcoal text-sand/80 hover:border-gold/50"
                      }`}
                    >
                      {lang === "ar" ? g.ar : g.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sensitive Collar Button Count (1 vs 2 Button Identifier) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "أزرار الياقة" : "Collar Buttons"}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([0, 1, 2] as CollarButtonCount[]).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => {
                          updateConfig({ collarButtonCount: cnt });
                          setCameraPreset("step2");
                        }}
                        className={`rounded border py-2 text-xs font-semibold transition ${
                          config.collarButtonCount === cnt
                            ? "border-gold bg-gold text-charcoal"
                            : "border-white/15 bg-charcoal text-sand/80"
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "قصة الأسفل" : "Lower Drape"}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: "classic-straight", en: "Classic", ar: "كلاسيكي" },
                        { id: "emirati-flow", en: "Emirati", ar: "إماراتي" },
                      ] as { id: LowerDrapeStyle; en: string; ar: string }[]
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => updateConfig({ lowerDrapeStyle: d.id })}
                        className={`rounded border py-2 text-[11px] font-medium transition ${
                          config.lowerDrapeStyle === d.id
                            ? "border-gold bg-gold text-charcoal"
                            : "border-white/15 bg-charcoal text-sand/80"
                        }`}
                      >
                        {lang === "ar" ? d.ar : d.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Base Shade */}
              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "درجة اللون الأساسي" : "Garment Shade"}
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

              {/* Collar & Placket Selects */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "نوع الياقة" : "Collar Architecture"}
                  </label>
                  <select
                    value={config.collarStyle}
                    onChange={(e) => {
                      updateConfig({ collarStyle: e.target.value as CollarStyle });
                      setCameraPreset("step2");
                    }}
                    className="w-full rounded border border-white/15 bg-charcoal px-2.5 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-round-embroidered">Omani Round (Sanjaf)</option>
                    <option value="emirati-collarless">Emirati Collarless</option>
                    <option value="bahraini-notched">Abboodi / Bahraini Open</option>
                    <option value="kuwaiti-mandarin">Kuwaiti Mandarin Band</option>
                    <option value="kuwaiti-shirt-collar">Kuwaiti Gov Shirt Collar</option>
                    <option value="kuwaiti-contrast-piped">Kuwaiti Contrast Piped</option>
                    <option value="saudi-mandarin-double">Saudi Structured Band</option>
                    <option value="qatari-folded-shirt">Qatari Stiff Shirt Collar</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "المرد الأمامي" : "Placket Style"}
                  </label>
                  <select
                    value={config.placketStyle}
                    onChange={(e) =>
                      updateConfig({ placketStyle: e.target.value as PlacketStyle })
                    }
                    className="w-full rounded border border-white/15 bg-charcoal px-2.5 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-embroidered">Omani Embroidered</option>
                    <option value="emirati-minimal">Emirati Minimal + Tarboosh</option>
                    <option value="saudi-strapped">Saudi Dual Chest Straps</option>
                    <option value="qatari-pointed">Qatari Pointed Concealed</option>
                    <option value="kuwaiti-concealed">Kuwaiti Wide Concealed</option>
                    <option value="kuwaiti-exposed-buttons">Kuwaiti Exposed + Bar-Tack</option>
                    <option value="bahraini-slim-buttons">Abboodi Slim 3-Button</option>
                  </select>
                </div>
              </div>

              {/* Button Material */}
              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "خامة الأزرار" : "Button Material"}
                </label>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {(
                    [
                      { id: "pearl", label: "Pearl" },
                      { id: "matte-black", label: "Matte Onyx" },
                      { id: "gold-rimmed", label: "Gold Rim (+)" },
                      { id: "brushed-silver", label: "Silver" },
                      { id: "hidden-snap", label: "Hidden Snap" },
                    ] as { id: ButtonMaterial; label: string }[]
                  ).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => updateConfig({ buttonMaterial: b.id })}
                      className={`rounded border px-2.5 py-2 text-[11px] font-medium transition ${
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
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {lang === "ar" ? "الأكمام" : "Cuff Finish"}
                  </label>
                  <select
                    value={config.cuffStyle}
                    onChange={(e) =>
                      updateConfig({ cuffStyle: e.target.value as CuffStyle })
                    }
                    className="w-full rounded border border-white/15 bg-charcoal px-2.5 py-2 text-[11px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-embroidered">Omani Embroidered</option>
                    <option value="open-straight">Simple Open Sleeve</option>
                    <option value="saudi-barrel">Saudi Barrel Cuff</option>
                    <option value="qatari-tailored">Qatari Tailored Cuff</option>
                    <option value="contrast-piped">Contrast Piped Cuff</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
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

              {/* Accent Colors */}
              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar"
                    ? "لون الفراخة / التطريز / الحواف"
                    : "Tassel / Embroidery / Piping Color"}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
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

          {/* STEP 3: FABRIC LIBRARY WITH MACRO ZOOM */}
          {activeStep === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar" ? "الأقمشة الفاخرة (ماكرو)" : "Fabric Library & Macro Weave"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "اختر القماش لمعاينة الملمس. السعر التقريبي يتغير حسب القماش والمقاس."
                    : "Tap any fabric to macro-zoom the weave. Final price varies slightly by fabric & measurements."}
                </p>
              </div>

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

              <div className="space-y-2.5">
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

          {/* STEP 4: ACCURATE MEASUREMENTS & BLUEPRINT */}
          {activeStep === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-medium text-ivory">
                  {lang === "ar" ? "المقاسات الدقيقة (تحويل تلقائي)" : "Tailored Measurements"}
                </h2>
                <p className="mt-1 text-xs text-sand/65">
                  {lang === "ar"
                    ? "يتم تحويل القيم تلقائياً بين الإنش والسنتيمتر وتظهر فوراً على المخطط."
                    : "Values auto-convert cleanly between inches & cm and update live on the 3D blueprint."}
                </p>
              </div>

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
                <div className="space-y-3">
                  <div className="flex items-center justify-end gap-2 text-xs">
                    <span className="text-sand/60">{lang === "ar" ? "الوحدة:" : "Unit:"}</span>
                    {(["in", "cm"] as const).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => switchUnit(unit)}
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

                  <div className="grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { key: "length", labelEn: "Full Length", labelAr: "الطول الكلي" },
                        { key: "chest", labelEn: "Chest (Half)", labelAr: "الصدر (نصف)" },
                        { key: "waist", labelEn: "Waist (Half)", labelAr: "الخصر (نصف)" },
                        { key: "shoulder", labelEn: "Shoulder Span", labelAr: "الكتف" },
                        { key: "sleeve", labelEn: "Sleeve Length", labelAr: "طول الكم" },
                        { key: "neck", labelEn: "Neck Collar", labelAr: "محيط الرقبة" },
                        { key: "cuff", labelEn: "Cuff / Wrist", labelAr: "محيط المعصم" },
                        { key: "bottomWidth", labelEn: "Bottom Flare", labelAr: "عرض الأسفل" },
                      ] as const
                    ).map((field) => (
                      <div key={field.key}>
                        <label className="mb-1 block text-[10px] text-sand/75">
                          {lang === "ar" ? field.labelAr : field.labelEn} ({config.unit})
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          value={config.measurements[field.key]}
                          onChange={(e) => updateMeasurement(field.key, e.target.value)}
                          className="w-full rounded border border-white/15 bg-charcoal px-3 py-2 text-sm tabular-nums text-ivory focus:border-gold focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sohar Showroom / Home Measurement Booking (Sohar only) */}
              <div className="rounded-lg border border-gold/30 bg-gold/5 p-3.5">
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={config.homeAppointment}
                    onChange={(e) => updateConfig({ homeAppointment: e.target.checked })}
                    className="mt-0.5 accent-[#C5A059]"
                  />
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-gold">
                      <MapPin className="h-3.5 w-3.5" />
                      {lang === "ar"
                        ? "حجز أخذ مقاسات في صحار (المعرض أو المنزل)"
                        : "Book Fitting in Sohar (Showroom / Home)"}
                    </span>
                    <p className="mt-1 text-[11px] text-sand/70">
                      {lang === "ar"
                        ? "يمكنك أيضاً الاتصال بنا مباشرة لتأكيد الموعد في صحار."
                        : "Need help measuring? Call our Sohar master tailors directly anytime."}
                    </p>
                  </div>
                </label>

                <a
                  href={`tel:${SHOP_PHONE_TEL}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{SHOP_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Price & Conversion Bar */}
        <div className="border-t border-white/10 bg-charcoal p-4 sm:p-5">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-sand/60">
                {lang === "ar"
                  ? "السعر التقريبي (يتغير حسب القماش والمقاس)"
                  : "Approx. Total (varies by fabric & size)"}
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums text-gold">
                {formatExactPrice(totalOMR, countryCode, lang)}
              </p>
            </div>
            <div className="text-end text-[10px] text-sand/60">
              <p>Cut: {formatExactPrice(currentCut.basePriceOMR, countryCode, lang)}</p>
              <p>Fabric: +{formatExactPrice(currentFabric.priceDeltaOMR, countryCode, lang)}</p>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-2">
            <button
              type="button"
              id="studio-add-to-bag"
              onClick={handleAddToBag}
              className="btn-luxury col-span-4 flex items-center justify-center gap-2 bg-gold py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal hover:bg-gold-light sm:py-3.5 sm:text-xs"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{UI_TEXT.studio.addToBag[lang]}</span>
            </button>
            <button
              type="button"
              title="Send Specs via WhatsApp"
              onClick={handleDirectWhatsApp}
              className="col-span-1 flex items-center justify-center border border-gold/50 bg-white/5 text-gold transition hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle className="h-4 w-4" />
            </button>
            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              title={`Call ${SHOP_PHONE_DISPLAY}`}
              className="col-span-1 flex items-center justify-center border border-white/20 bg-white/5 text-ivory transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-2.5 text-center text-[10px] text-sand/55">
            {lang === "ar" ? "لديك حساب؟ " : "Manage orders & edits in "}
            <Link href="/dashboard" className="text-gold underline underline-offset-2">
              {lang === "ar" ? "بوابة الحساب" : "Customer / Tailor Portal"}
            </Link>
          </p>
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
