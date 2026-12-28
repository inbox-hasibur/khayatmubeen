"use client";

import dynamic from "next/dynamic";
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
import { buildWhatsAppUrl, SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL } from "@/lib/seo";
import type { CameraPreset } from "@/components/3d/StudioScene";

const StudioScene = dynamic(() => import("@/components/3d/StudioScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#141312] text-gold">
      <div className="flex flex-col items-center gap-2.5">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
        <p className="text-[10px] uppercase tracking-[0.22em]">Loading 3D Atelier…</p>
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
  const [autoSpin, setAutoSpin] = useState<boolean>(false);
  const [detailTab, setDetailTab] = useState<"collar" | "color" | "trim">("collar");
  const [seasonFilter, setSeasonFilter] = useState<"all" | "summer" | "winter" | "all-season">("all");
  const [copiedLink, setCopiedLink] = useState(false);

  // Lock body scroll while inside fixed 3D studio
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const urlCut = searchParams.get("cut") as RegionalCutId | null;
    const urlFabric = searchParams.get("fabric");
    const urlColor = searchParams.get("color");
    const urlStep = Number(searchParams.get("step"));

    if (urlCut && REGIONAL_CUTS.some((c) => c.id === urlCut)) setCut(urlCut);
    if (urlFabric && FABRICS.some((f) => f.id === urlFabric)) updateConfig({ fabricId: urlFabric });
    if (urlColor && /^#[0-9a-fA-F]{6}$/.test(urlColor)) updateConfig({ colorHex: urlColor });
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
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      window.prompt("Copy shareable build link:", url);
    }
  };

  const handleAddToBag = () => {
    const tags = [
      currentCut.shortNameEn,
      `${currentFabric.originKey} ${currentFabric.gsm}GSM`,
    ];
    if (config.collarGapShape !== "none") {
      tags.push(`Gap: ${config.collarGapShape === "sharp-box" ? "Sharp Box" : "V-Notch"}`);
    }
    if (config.collarButtonCount > 0) tags.push(`${config.collarButtonCount} Collar Btn`);
    tags.push(
      config.sizeMode === "standard"
        ? `Size ${config.standardSize}`
        : `L:${config.measurements.length} C:${config.measurements.chest} ${config.unit}`
    );

    addToCart({
      id: `custom-${config.cutId}-${config.fabricId}-${config.colorHex}-${config.collarGapShape}-${config.collarButtonCount}-${Date.now()}`,
      type: "custom-3d",
      nameEn: `Bespoke ${currentCut.nameEn}`,
      nameAr: `تفصيل خاص — ${currentCut.nameAr}`,
      image: currentCut.image,
      unitPriceOMR: totalOMR,
      quantity: 1,
      sizeLabel:
        config.sizeMode === "standard" ? `Size ${config.standardSize}` : `Custom (${config.unit})`,
      colorHex: config.colorHex,
      customConfig: config,
      detailsSummary: tags,
    });
  };

  const handleDirectWhatsApp = () => {
    const msg = [
      `Hello Mobin Gents Tailor (خياط مبين)!`,
      `Custom 3D Thobe Build:`,
      `• Cut: ${currentCut.nameEn} (${currentCut.nameAr})`,
      `• Fabric: ${currentFabric.nameEn} (${currentFabric.gsm} GSM)`,
      `• Shade: ${config.colorHex} | Collar: ${config.collarStyle}`,
      `• Gap: ${config.collarGapShape} | Collar Btns: ${config.collarButtonCount} | Drape: ${config.lowerDrapeStyle}`,
      `• Placket: ${config.placketStyle} | Buttons: ${config.buttonMaterial} | Cuff: ${config.cuffStyle}`,
      config.sizeMode === "standard"
        ? `• Size: Standard ${config.standardSize}`
        : `• Measurements (${config.unit}): L:${config.measurements.length}, C:${config.measurements.chest}, W:${config.measurements.waist}, S:${config.measurements.shoulder}, Slv:${config.measurements.sleeve}, Neck:${config.measurements.neck}, Cuff:${config.measurements.cuff}, Hem:${config.measurements.bottomWidth}`,
      `• Approx Total: ${formatExactPrice(totalOMR, countryCode, "en")}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const steps = [
    { id: 1, icon: Layers, en: "Cut", ar: "القصة" },
    { id: 2, icon: Sparkles, en: "Details", ar: "التفاصيل" },
    { id: 3, icon: ZoomIn, en: "Fabric", ar: "القماش" },
    { id: 4, icon: Ruler, en: "Fit", ar: "المقاس" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-[#141312] text-sand lg:flex-row">
      {/* ================================================================
          3D VIEWPORT — FULL-BLEED FIXED STAGE (NO SCROLLING!)
          ================================================================ */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <StudioScene
          config={config}
          activeStep={activeStep}
          cameraPreset={cameraPreset}
          autoSpin={autoSpin}
        />

        {/* Slim Floating Top Bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-b from-black/60 via-black/25 to-transparent p-2.5 sm:p-4">
          <div className="pointer-events-auto flex min-w-0 items-center gap-2">
            <button
              type="button"
              id="studio-back-btn"
              onClick={() => {
                if (window.history.length > 1) router.back();
                else router.push("/");
              }}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/20 bg-obsidian/80 px-2.5 text-[11px] font-medium text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span className="hidden sm:inline">{lang === "ar" ? "رجوع" : "Back"}</span>
            </button>

            <div className="min-w-0 rounded-full border border-white/10 bg-obsidian/75 px-3 py-1 backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                {currentCut.isGovStandard && (
                  <ShieldCheck className="h-3 w-3 shrink-0 text-gold" />
                )}
                <h1 className="truncate font-display text-xs font-medium text-ivory sm:text-sm">
                  {lang === "ar" ? currentCut.shortNameAr : currentCut.shortNameEn}
                </h1>
                <span className="hidden text-[10px] text-sand/65 sm:inline">
                  • {currentFabric.originKey} {currentFabric.gsm}G
                </span>
              </div>
            </div>
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={resetConfig}
              aria-label="Reset"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 text-sand/85 backdrop-blur-md hover:border-gold hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleShareBuild}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-gold/45 bg-obsidian/80 px-2.5 text-[11px] font-medium text-gold backdrop-blur-md hover:bg-gold hover:text-charcoal"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? "Copied" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* Floating Bottom Camera Strip */}
        <div className="absolute bottom-2.5 left-1/2 z-20 flex max-w-[96%] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-obsidian/80 p-1 backdrop-blur-md">
          {(
            [
              { id: "front", en: "Front", ar: "أمام" },
              { id: "side", en: "Side", ar: "جانب" },
              { id: "back", en: "Back", ar: "خلف" },
              { id: "step2", en: "Collar", ar: "الياقة" },
              { id: "step3", en: "Weave", ar: "القماش" },
              { id: "step4", en: "Fit", ar: "المخطط" },
            ] as { id: CameraPreset; en: string; ar: string }[]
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
                if ((cam.id === "front" || cam.id === "side" || cam.id === "back") && activeStep === 4) {
                  setActiveStep(1);
                }
              }}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium transition ${
                cameraPreset === cam.id ? "bg-gold text-charcoal" : "text-sand/80 hover:text-ivory"
              }`}
            >
              {lang === "ar" ? cam.ar : cam.en}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setAutoSpin((v) => !v);
              setCameraPreset("step1");
            }}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-medium ${
              autoSpin ? "bg-gold/20 text-gold" : "text-sand/75"
            }`}
          >
            <RotateCw className={`h-3 w-3 ${autoSpin ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* ================================================================
          COMPACT FIXED CONTROL DOCK (ZERO IMAGES, NO PAGE SCROLL!)
          ================================================================ */}
      <aside className="flex shrink-0 flex-col border-t border-white/10 bg-[#121110] lg:h-full lg:w-[360px] lg:border-s lg:border-t-0">
        {/* 4 Compact Step Tabs */}
        <div className="grid shrink-0 grid-cols-4 border-b border-white/10 bg-obsidian">
          {steps.map((st) => {
            const Icon = st.icon;
            const active = activeStep === st.id;
            return (
              <button
                key={st.id}
                type="button"
                id={`studio-step-${st.id}`}
                onClick={() => handleStepChange(st.id)}
                className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-[10px] font-semibold uppercase tracking-wider transition ${
                  active
                    ? "border-gold bg-white/[0.04] text-gold"
                    : "border-transparent text-sand/55 hover:text-sand"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? st.ar : st.en}</span>
              </button>
            );
          })}
        </div>

        {/* Fixed Compact Step Body (Zero bulky thumbnails — instant 3D feedback!) */}
        <div className="flex h-[156px] shrink-0 flex-col justify-center overflow-hidden px-3 py-2.5 sm:px-4 lg:h-auto lg:flex-1 lg:justify-start lg:overflow-y-auto lg:py-4">
          {/* STEP 1: REGIONAL CUTS (Text/Badge Pills — NO image cards!) */}
          {activeStep === 1 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5 lg:grid-cols-2 lg:gap-2">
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
                      className={`flex flex-col items-start justify-center rounded-lg border px-2.5 py-2 text-start transition ${
                        selected
                          ? "border-gold bg-gold/15 text-ivory"
                          : "border-white/10 bg-white/[0.03] text-sand/80 hover:border-white/30"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="truncate text-[10px] font-semibold sm:text-[11px]">
                          {lang === "ar" ? cut.shortNameAr : cut.shortNameEn}
                        </span>
                        {cut.isGovStandard && (
                          <span className="shrink-0 rounded bg-gold/20 px-1 text-[8px] font-bold text-gold">
                            GOV
                          </span>
                        )}
                      </div>
                      <span className="hidden text-[9px] tabular-nums text-gold/90 lg:mt-0.5 lg:block">
                        From {formatExactPrice(cut.basePriceOMR, countryCode, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden rounded-lg border border-white/10 bg-white/[0.025] p-3 lg:block">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                  {lang === "ar" ? "المواصفات الدقيقة" : "Cut Rules"}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-sand/75">
                  {lang === "ar" ? currentCut.descriptionAr : currentCut.descriptionEn}
                </p>
                <ul className="mt-2 space-y-1 text-[10px] text-sand/65">
                  {(lang === "ar" ? currentCut.specRulesAr : currentCut.specRulesEn).map((r, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* STEP 2: MICRO-DETAILS (Sub-tabs on compact mobile, full view on desktop) */}
          {activeStep === 2 && (
            <div className="space-y-2.5">
              {/* Compact sub-tabs (mobile only) */}
              <div className="grid grid-cols-3 gap-1 lg:hidden">
                {(
                  [
                    { id: "collar", en: "Collar / Gap", ar: "الياقة" },
                    { id: "color", en: "Shade", ar: "اللون" },
                    { id: "trim", en: "Buttons / Cuff", ar: "الأزرار" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDetailTab(t.id)}
                    className={`rounded-full py-1 text-[10px] font-semibold ${
                      detailTab === t.id
                        ? "bg-gold text-charcoal"
                        : "border border-white/15 text-sand/70"
                    }`}
                  >
                    {lang === "ar" ? t.ar : t.en}
                  </button>
                ))}
              </div>

              {/* Collar / Gap / Buttons / Drape */}
              <div className={`${detailTab === "collar" ? "space-y-2" : "hidden lg:block lg:space-y-3"}`}>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "none", en: "Closed", ar: "مغلق" },
                      { id: "v-notch", en: "V-Gap", ar: "فتحة V" },
                      { id: "sharp-box", en: "Sharp Box", ar: "مربع" },
                    ] as { id: CollarGapShape; en: string; ar: string }[]
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => updateConfig({ collarGapShape: g.id })}
                      className={`rounded border py-1.5 text-[10px] font-semibold ${
                        config.collarGapShape === g.id
                          ? "border-gold bg-gold text-charcoal"
                          : "border-white/15 bg-charcoal text-sand/80"
                      }`}
                    >
                      {lang === "ar" ? g.ar : g.en}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="flex items-center gap-1">
                    {([0, 1, 2] as CollarButtonCount[]).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => updateConfig({ collarButtonCount: cnt })}
                        className={`flex-1 rounded border py-1.5 text-[10px] font-semibold ${
                          config.collarButtonCount === cnt
                            ? "border-gold bg-gold/20 text-gold"
                            : "border-white/15 bg-charcoal text-sand/75"
                        }`}
                      >
                        {cnt} Btn
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: "classic-straight", en: "Std" },
                        { id: "emirati-flow", en: "Emirati Flow" },
                      ] as { id: LowerDrapeStyle; en: string }[]
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => updateConfig({ lowerDrapeStyle: d.id })}
                        className={`flex-1 rounded border py-1.5 text-[10px] font-semibold ${
                          config.lowerDrapeStyle === d.id
                            ? "border-gold bg-gold/20 text-gold"
                            : "border-white/15 bg-charcoal text-sand/75"
                        }`}
                      >
                        {d.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    aria-label="Collar Style"
                    value={config.collarStyle}
                    onChange={(e) => updateConfig({ collarStyle: e.target.value as CollarStyle })}
                    className="rounded border border-white/15 bg-charcoal px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-round-embroidered">Omani Sanjaf</option>
                    <option value="emirati-collarless">Emirati Round</option>
                    <option value="bahraini-notched">Abboodi Open</option>
                    <option value="kuwaiti-mandarin">Kuwaiti Band</option>
                    <option value="kuwaiti-shirt-collar">Kuwaiti Gov Shirt</option>
                    <option value="kuwaiti-contrast-piped">Kuwaiti Piped</option>
                    <option value="saudi-mandarin-double">Saudi Band</option>
                    <option value="qatari-folded-shirt">Qatari Shirt</option>
                  </select>
                  <select
                    aria-label="Placket Style"
                    value={config.placketStyle}
                    onChange={(e) => updateConfig({ placketStyle: e.target.value as PlacketStyle })}
                    className="rounded border border-white/15 bg-charcoal px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-embroidered">Omani Placket</option>
                    <option value="emirati-minimal">Emirati Tarboosh</option>
                    <option value="saudi-strapped">Saudi Straps</option>
                    <option value="qatari-pointed">Qatari Pointed</option>
                    <option value="kuwaiti-concealed">Kuwaiti Wide</option>
                    <option value="kuwaiti-exposed-buttons">Kuwaiti Exposed</option>
                    <option value="bahraini-slim-buttons">Abboodi 3-Btn</option>
                  </select>
                </div>
              </div>

              {/* Base Color Swatches */}
              <div className={`${detailTab === "color" ? "space-y-2" : "hidden lg:block lg:space-y-2"}`}>
                <p className="hidden text-[10px] font-semibold uppercase tracking-wider text-gold lg:block">
                  Garment Shade
                </p>
                <div className="flex flex-wrap gap-2">
                  {OFFICIAL_COLOR_PRESETS.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      title={lang === "ar" ? sw.nameAr : sw.nameEn}
                      onClick={() => updateConfig({ colorHex: sw.hex })}
                      className={`h-7 w-7 rounded-full border-2 transition ${
                        config.colorHex === sw.hex
                          ? "scale-110 border-gold ring-2 ring-gold/40"
                          : "border-white/25"
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
                <p className="text-[10px] text-sand/65 lg:hidden">
                  Tap accent:
                </p>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() =>
                        updateConfig({ tasselColor: c.hex, trimColor: c.hex, embroideryColor: c.hex })
                      }
                      className={`h-5 w-5 shrink-0 rounded-full border ${
                        config.tasselColor === c.hex ? "scale-110 border-gold ring-1 ring-gold" : "border-white/25"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Buttons / Cuff / Pocket */}
              <div className={`${detailTab === "trim" ? "space-y-2" : "hidden lg:block lg:space-y-2.5"}`}>
                <p className="hidden text-[10px] font-semibold uppercase tracking-wider text-gold lg:block">
                  Buttons, Cuffs & Pockets
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: "pearl", label: "Pearl" },
                      { id: "matte-black", label: "Onyx" },
                      { id: "gold-rimmed", label: "Gold+" },
                      { id: "brushed-silver", label: "Silver" },
                      { id: "hidden-snap", label: "Snap" },
                    ] as { id: ButtonMaterial; label: string }[]
                  ).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => updateConfig({ buttonMaterial: b.id })}
                      className={`rounded border py-1.5 text-[10px] font-medium ${
                        config.buttonMaterial === b.id
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-white/15 bg-charcoal text-sand/75"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    aria-label="Cuff Style"
                    value={config.cuffStyle}
                    onChange={(e) => updateConfig({ cuffStyle: e.target.value as CuffStyle })}
                    className="rounded border border-white/15 bg-charcoal px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="omani-embroidered">Omani Cuff</option>
                    <option value="open-straight">Simple Open</option>
                    <option value="saudi-barrel">Barrel Cuff</option>
                    <option value="qatari-tailored">Tailored Cuff</option>
                    <option value="contrast-piped">Piped Cuff</option>
                  </select>
                  <select
                    aria-label="Pocket Style"
                    value={config.pocketStyle}
                    onChange={(e) => updateConfig({ pocketStyle: e.target.value as PocketStyle })}
                    className="rounded border border-white/15 bg-charcoal px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    <option value="side-only">Side Only</option>
                    <option value="left-chest">Left Chest</option>
                    <option value="chest-plus-phone">Chest + Slot</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: FABRIC LIBRARY (Compact Pills & Swatches — NO tall cards on mobile) */}
          {activeStep === 3 && (
            <div className="space-y-2">
              <div className="flex gap-1">
                {(["all", "summer", "winter", "all-season"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeasonFilter(s)}
                    className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase ${
                      seasonFilter === s
                        ? "bg-gold text-charcoal"
                        : "border border-white/15 text-sand/70"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                {filteredFabrics.map((fab) => {
                  const selected = fab.id === config.fabricId;
                  return (
                    <div
                      key={fab.id}
                      onClick={() => {
                        updateConfig({ fabricId: fab.id });
                        setCameraPreset("step3");
                      }}
                      className={`min-w-[168px] shrink-0 cursor-pointer rounded-lg border p-2 transition lg:min-w-0 lg:p-3 ${
                        selected
                          ? "border-gold bg-gold/15"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-semibold text-ivory">
                            {lang === "ar" ? fab.nameAr : fab.nameEn}
                          </p>
                          <p className="text-[9px] text-sand/65">
                            {fab.originKey} • {fab.gsm}G
                          </p>
                        </div>
                        <span className="shrink-0 text-[10px] font-semibold tabular-nums text-gold">
                          +{formatExactPrice(fab.priceDeltaOMR, countryCode, lang)}
                        </span>
                      </div>

                      <div className="mt-2 flex gap-1.5">
                        {fab.swatches.map((sw) => (
                          <button
                            key={sw.hex}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateConfig({ fabricId: fab.id, colorHex: sw.hex });
                              setCameraPreset("step3");
                            }}
                            className={`h-5 w-5 rounded-full border ${
                              selected && config.colorHex === sw.hex
                                ? "scale-110 border-gold"
                                : "border-white/25"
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

          {/* STEP 4: COMPACT MEASUREMENTS & BLUEPRINT */}
          {activeStep === 4 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateConfig({ sizeMode: "standard" })}
                  className={`flex-1 rounded py-1 text-[10px] font-semibold ${
                    config.sizeMode === "standard"
                      ? "bg-gold text-charcoal"
                      : "border border-white/15 text-sand/75"
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() => updateConfig({ sizeMode: "custom" })}
                  className={`flex-1 rounded py-1 text-[10px] font-semibold ${
                    config.sizeMode === "custom"
                      ? "bg-gold text-charcoal"
                      : "border border-white/15 text-sand/75"
                  }`}
                >
                  Custom
                </button>
                {config.sizeMode === "custom" && (
                  <div className="flex overflow-hidden rounded border border-white/15">
                    {(["in", "cm"] as const).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => switchUnit(unit)}
                        className={`px-2 py-1 text-[10px] font-bold uppercase ${
                          config.unit === unit ? "bg-gold text-charcoal" : "text-sand/70"
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {config.sizeMode === "standard" ? (
                <div className="grid grid-cols-6 gap-1.5 lg:grid-cols-3">
                  {(["S", "M", "L", "XL", "2XL", "3XL"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateConfig({ standardSize: sz })}
                      className={`rounded border py-2 text-xs font-semibold ${
                        config.standardSize === sz
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-white/15 bg-charcoal text-ivory"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-1.5 lg:grid-cols-2 lg:gap-2">
                  {(
                    [
                      { key: "length", en: "Len", ar: "طول" },
                      { key: "chest", en: "Chest", ar: "صدر" },
                      { key: "waist", en: "Waist", ar: "خصر" },
                      { key: "shoulder", en: "Shldr", ar: "كتف" },
                      { key: "sleeve", en: "Sleeve", ar: "كم" },
                      { key: "neck", en: "Neck", ar: "رقبة" },
                      { key: "cuff", en: "Cuff", ar: "معصم" },
                      { key: "bottomWidth", en: "Hem", ar: "أسفل" },
                    ] as const
                  ).map((f) => (
                    <label key={f.key} className="block">
                      <span className="mb-0.5 block text-[9px] text-sand/65">
                        {lang === "ar" ? f.ar : f.en} ({config.unit})
                      </span>
                      <input
                        type="number"
                        step="0.5"
                        value={config.measurements[f.key]}
                        onChange={(e) => updateMeasurement(f.key, e.target.value)}
                        className="w-full rounded border border-white/15 bg-charcoal px-2 py-1 text-xs tabular-nums text-ivory focus:border-gold focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
              )}

              <a
                href={`tel:${SHOP_PHONE_TEL}`}
                className="hidden items-center justify-center gap-2 rounded-lg border border-gold/30 bg-gold/5 py-2.5 text-xs font-semibold text-gold lg:flex"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Book Sohar Fitting: {SHOP_PHONE_DISPLAY}</span>
              </a>
            </div>
          )}
        </div>

        {/* Sticky Bottom Price & Instant Order Dock */}
        <div className="shrink-0 border-t border-white/10 bg-obsidian px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:px-4">
          <div className="flex items-center gap-2">
            <div className="min-w-[86px]">
              <p className="text-[8px] uppercase tracking-wider text-sand/55">
                {lang === "ar" ? "تقريبي" : "Approx."}
              </p>
              <p className="font-display text-base font-semibold leading-none tabular-nums text-gold sm:text-lg">
                {formatExactPrice(totalOMR, countryCode, lang)}
              </p>
            </div>

            <button
              type="button"
              id="studio-add-to-bag"
              onClick={handleAddToBag}
              className="btn-luxury flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-charcoal hover:bg-gold-light"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{lang === "ar" ? "أضف للحقيبة" : "Add to Bag"}</span>
            </button>

            <button
              type="button"
              aria-label="WhatsApp"
              onClick={handleDirectWhatsApp}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle className="h-4 w-4" />
            </button>

            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              aria-label={`Call ${SHOP_PHONE_DISPLAY}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-ivory hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
            </a>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141312] text-gold">
          Loading 3D Bespoke Studio…
        </div>
      }
    >
      <CustomizeStudioInner />
    </Suspense>
  );
}
