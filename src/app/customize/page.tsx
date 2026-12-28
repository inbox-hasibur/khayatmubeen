"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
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
  ZoomIn,
  Palette,
  Scissors,
  MapPin,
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

const COLLAR_LABELS: Record<CollarStyle, { en: string; ar: string }> = {
  "omani-round-embroidered": { en: "Omani Round (Sanjaf)", ar: "عُماني دائري (سنجاف)" },
  "emirati-collarless": { en: "Emirati Collarless", ar: "إماراتي بدون ياقة" },
  "saudi-mandarin-double": { en: "Saudi Mandarin Band", ar: "سعودي ياقة صينية" },
  "qatari-folded-shirt": { en: "Qatari Folded Shirt Collar", ar: "قطري ياقة قميص مطوية" },
  "kuwaiti-mandarin": { en: "Kuwaiti Mandarin Band", ar: "كويتي ياقة مسطحة" },
  "kuwaiti-shirt-collar": { en: "Kuwaiti Gov Shirt Collar", ar: "كويتي رسمي (ياقة قميص)" },
  "kuwaiti-contrast-piped": { en: "Kuwaiti Contrast Piped", ar: "كويتي بحواف متباينة" },
  "bahraini-notched": { en: "Abboodi / Bahraini Open", ar: "عبودي / بحريني مفتوح" },
};

const PLACKET_LABELS: Record<PlacketStyle, { en: string; ar: string }> = {
  "omani-embroidered": { en: "Omani Embroidered + Furakha", ar: "عُماني مطرز + فراخة" },
  "emirati-minimal": { en: "Emirati Minimal + Tarboosh", ar: "إماراتي ناعم + طربوش" },
  "saudi-strapped": { en: "Saudi Dual Chest Straps", ar: "سعودي بحزامي صدر" },
  "qatari-pointed": { en: "Qatari Concealed Pointed", ar: "قطري مخفي مدبب" },
  "kuwaiti-concealed": { en: "Kuwaiti Wide Concealed", ar: "كويتي عريض مخفي" },
  "kuwaiti-exposed-buttons": { en: "Kuwaiti Exposed + Bar-Tack", ar: "كويتي أزرار ظاهرة" },
  "bahraini-slim-buttons": { en: "Abboodi Slim 3-Button", ar: "عبودي رفيع ٣ أزرار" },
};

const CUFF_LABELS: Record<CuffStyle, { en: string; ar: string }> = {
  "omani-embroidered": { en: "Omani Embroidered Hem", ar: "عُماني مطرز" },
  "open-straight": { en: "Simple Open Sleeve", ar: "كم مفتوح بسيط" },
  "saudi-barrel": { en: "Saudi Barrel Cuff", ar: "أسورة سعودية" },
  "qatari-tailored": { en: "Qatari Tailored Cuff", ar: "أسورة قطرية" },
  "contrast-piped": { en: "Contrast Piped Cuff", ar: "أسورة بإطار متباين" },
};

const BUTTON_LABELS: Record<ButtonMaterial, { en: string; ar: string }> = {
  pearl: { en: "Mother of Pearl", ar: "صدفي لؤلؤي" },
  "matte-black": { en: "Matte Onyx", ar: "أسود مطفي" },
  "gold-rimmed": { en: "Gold-Rimmed (+1.5 OMR)", ar: "إطار ذهبي" },
  "brushed-silver": { en: "Brushed Silver", ar: "فضي مطفي" },
  "hidden-snap": { en: "Hidden Snap", ar: "كبس مخفي" },
};

const POCKET_LABELS: Record<PocketStyle, { en: string; ar: string }> = {
  "side-only": { en: "Side Hidden Only", ar: "جانبي مخفي فقط" },
  "left-chest": { en: "Left Chest + Side", ar: "جيب صدر أيسر + جانبي" },
  "chest-plus-phone": { en: "Chest + Phone Slot", ar: "صدر + جيب هاتف" },
};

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
    openImageViewer,
  } = useStore();

  const [activeStep, setActiveStep] = useState<number>(1);
  const [detailTab, setDetailTab] = useState<"collar" | "color" | "trim">("collar");
  const [seasonFilter, setSeasonFilter] = useState<"all" | "summer" | "winter" | "all-season">("all");
  const [copiedLink, setCopiedLink] = useState(false);

  // Lock body scroll for a crisp fixed app-like builder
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
    if (urlStep >= 1 && urlStep <= 4) setActiveStep(urlStep);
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

  // Human-readable color names matching selected hex
  const shadeInfo = useMemo(() => {
    const fromFabric = currentFabric.swatches.find(
      (s) => s.hex.toLowerCase() === config.colorHex.toLowerCase()
    );
    if (fromFabric) return fromFabric;
    const fromOfficial = OFFICIAL_COLOR_PRESETS.find(
      (s) => s.hex.toLowerCase() === config.colorHex.toLowerCase()
    );
    if (fromOfficial) return fromOfficial;
    return { nameEn: config.colorHex, nameAr: config.colorHex, hex: config.colorHex };
  }, [currentFabric, config.colorHex]);

  const accentInfo = useMemo(() => {
    return (
      ACCENT_COLORS.find((c) => c.hex.toLowerCase() === config.tasselColor.toLowerCase()) ?? {
        nameEn: config.tasselColor,
        nameAr: config.tasselColor,
        hex: config.tasselColor,
      }
    );
  }, [config.tasselColor]);

  const microDetailFeeOMR =
    (config.buttonMaterial === "gold-rimmed" ? 1.5 : 0) +
    (config.pocketStyle === "chest-plus-phone" ? 0.5 : 0);
  const totalOMR = currentCut.basePriceOMR + currentFabric.priceDeltaOMR + microDetailFeeOMR;

  const gapLabel =
    config.collarGapShape === "sharp-box"
      ? lang === "ar"
        ? "مربع حاد"
        : "Sharp Box Gap"
      : config.collarGapShape === "v-notch"
      ? lang === "ar"
        ? "فتحة V"
        : "V-Shape Gap"
      : lang === "ar"
      ? "مغلق"
      : "Closed";

  const drapeLabel =
    config.lowerDrapeStyle === "emirati-flow"
      ? lang === "ar"
        ? "قصة إماراتية انسيابية"
        : "Emirati Flow"
      : lang === "ar"
      ? "كلاسيكي مستقيم"
      : "Classic Straight";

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
      `${currentFabric.originKey} ${currentFabric.gsm}G`,
      shadeInfo.nameEn,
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
    if (config.homeAppointment) tags.push("Shinas Fitting");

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
      detailsSummary: tags,
    });
  };

  const handleDirectWhatsApp = () => {
    const msg = [
      `Hello Mobin Gents Tailor (خياط مبين)!`,
      `Custom Thobe Order Specs:`,
      `• Cut: ${currentCut.nameEn} (${currentCut.nameAr})`,
      `• Fabric: ${currentFabric.nameEn} (${currentFabric.originKey}, ${currentFabric.gsm} GSM)`,
      `• Garment Color: ${shadeInfo.nameEn} (${config.colorHex})`,
      `• Accent / Tassel / Piping: ${accentInfo.nameEn} (${config.tasselColor})`,
      `• Collar: ${COLLAR_LABELS[config.collarStyle].en}`,
      `• Collar Gap: ${gapLabel}`,
      `• Collar Buttons: ${config.collarButtonCount}`,
      `• Placket: ${PLACKET_LABELS[config.placketStyle].en}`,
      `• Cuff: ${CUFF_LABELS[config.cuffStyle].en}`,
      `• Buttons: ${BUTTON_LABELS[config.buttonMaterial].en}`,
      `• Pockets: ${POCKET_LABELS[config.pocketStyle].en}`,
      `• Lower Drape: ${drapeLabel}`,
      config.sizeMode === "standard"
        ? `• Size: Standard ${config.standardSize}`
        : `• Measurements (${config.unit}): Length ${config.measurements.length}, Chest ${config.measurements.chest}, Waist ${config.measurements.waist}, Shoulder ${config.measurements.shoulder}, Sleeve ${config.measurements.sleeve}, Neck ${config.measurements.neck}, Cuff ${config.measurements.cuff}, Hem ${config.measurements.bottomWidth}`,
      config.homeAppointment ? `• Aqar, Shinas Fitting Requested` : "",
      config.customerNote ? `• Note: ${config.customerNote}` : "",
      `• Approx Total: ${formatExactPrice(totalOMR, countryCode, "en")} (varies by fabric/measurements)`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const steps = [
    { id: 1, icon: Layers, en: "Cut", ar: "القصة" },
    { id: 2, icon: Sparkles, en: "Details", ar: "التفاصيل" },
    { id: 3, icon: Palette, en: "Fabric", ar: "القماش" },
    { id: 4, icon: Ruler, en: "Fit", ar: "المقاس" },
  ];

  const measurementRows = [
    { key: "length" as const, en: "Length", ar: "الطول" },
    { key: "chest" as const, en: "Chest", ar: "الصدر" },
    { key: "waist" as const, en: "Waist", ar: "الخصر" },
    { key: "shoulder" as const, en: "Shoulder", ar: "الكتف" },
    { key: "sleeve" as const, en: "Sleeve", ar: "الكم" },
    { key: "neck" as const, en: "Neck", ar: "الرقبة" },
    { key: "cuff" as const, en: "Cuff", ar: "المعصم" },
    { key: "bottomWidth" as const, en: "Hem", ar: "الأسفل" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-sand text-charcoal lg:flex-row">
      {/* ================================================================
          LEFT / TOP STAGE: REAL PHOTO + LIVE TEXTUAL SPECIFICATION SHEET
          ================================================================ */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-sand">
        {/* Compact Top Header Bar */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-sand-dark bg-ivory px-3 py-2 sm:px-5 sm:py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              id="studio-back-btn"
              onClick={() => {
                if (window.history.length > 1) router.back();
                else router.push("/");
              }}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-sand-dark bg-sand/60 px-2.5 text-[11px] font-semibold text-charcoal transition hover:border-gold hover:text-gold-dark sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span className="hidden sm:inline">{lang === "ar" ? "رجوع" : "Back"}</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                {currentCut.isGovStandard && (
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                )}
                <h1 className="truncate font-display text-sm font-semibold text-charcoal sm:text-base">
                  {lang === "ar" ? currentCut.nameAr : currentCut.nameEn}
                </h1>
              </div>
              <p className="hidden truncate text-[10px] text-muted sm:block">
                {lang === "ar"
                  ? "استوديو التفصيل • مواصفات القماش واللون والمقاسات نصياً"
                  : "Bespoke Spec Builder • Live Fabric, Color & Measurement Sheet"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={resetConfig}
              aria-label="Reset"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sand-dark text-muted transition hover:border-gold hover:text-charcoal"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleShareBuild}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-gold bg-charcoal px-2.5 text-[11px] font-semibold text-gold transition hover:bg-obsidian sm:px-3"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? "Copied" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* Main Content: Reference Photo + Live Textual Summary */}
        <div className="grid min-h-0 flex-1 grid-cols-[120px_1fr] gap-3 overflow-hidden p-3 sm:grid-cols-[200px_1fr] sm:gap-5 sm:p-5 lg:grid-cols-[310px_1fr] lg:items-stretch lg:p-6">
          {/* Authentic Reference Cut Photo (Tap to Zoom Fullscreen) */}
          <button
            type="button"
            onClick={() =>
              openImageViewer(
                currentCut.image,
                lang === "ar" ? currentCut.nameAr : currentCut.nameEn
              )
            }
            className="group relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-xl border border-sand-dark bg-ivory text-start shadow-sm transition hover:border-gold"
          >
            <div className="relative h-full w-full overflow-hidden">
              <img
                src={currentCut.image}
                alt={lang === "ar" ? currentCut.nameAr : currentCut.nameEn}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Live Chosen Shade Pill overlaid cleanly on bottom corner */}
              <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1 rounded-lg bg-charcoal/85 px-2 py-1 text-ivory backdrop-blur-sm sm:inset-x-2.5 sm:bottom-2.5 sm:px-2.5 sm:py-1.5">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-white/50 sm:h-3.5 sm:w-3.5"
                    style={{ backgroundColor: config.colorHex }}
                  />
                  <span className="truncate text-[9px] font-semibold sm:text-[11px]">
                    {lang === "ar" ? shadeInfo.nameAr : shadeInfo.nameEn}
                  </span>
                </div>
                <ZoomIn className="h-3 w-3 shrink-0 text-gold sm:h-3.5 sm:w-3.5" />
              </div>

              {currentCut.isGovStandard && (
                <span className="absolute start-1.5 top-1.5 rounded bg-charcoal/90 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-gold sm:start-2.5 sm:top-2.5 sm:text-[9px]">
                  GOV
                </span>
              )}
            </div>
          </button>

          {/* Structured Luxury Textual Specification Sheet */}
          <div className="flex min-h-0 flex-col gap-2 overflow-y-auto rounded-xl border border-sand-dark bg-ivory p-3 shadow-sm sm:gap-3.5 sm:p-5">
            {/* Section 1: Fabric & Color */}
            <div className="border-b border-sand pb-2 sm:pb-3">
              <div className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-[10px]">
                <Palette className="h-3 w-3" />
                <span>{lang === "ar" ? "القماش والألوان" : "Fabric & Colors"}</span>
              </div>
              <p className="font-display text-xs font-semibold text-charcoal sm:text-base">
                {lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn}
              </p>
              <p className="text-[10px] text-muted sm:text-xs">
                {lang === "ar" ? currentFabric.originAr : currentFabric.originEn} •{" "}
                {currentFabric.gsm} GSM • <span className="uppercase">{currentFabric.season}</span>
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] sm:text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sand-dark bg-sand/60 px-2 py-0.5 font-medium">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: config.colorHex }}
                  />
                  <span>
                    {lang === "ar" ? "اللون: " : "Shade: "}
                    {lang === "ar" ? shadeInfo.nameAr : shadeInfo.nameEn}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sand-dark bg-sand/60 px-2 py-0.5 font-medium">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: config.tasselColor }}
                  />
                  <span>
                    {lang === "ar" ? "التفصيل: " : "Accent: "}
                    {lang === "ar" ? accentInfo.nameAr : accentInfo.nameEn}
                  </span>
                </span>
              </div>
            </div>

            {/* Section 2: Design & Sensitive Cut Specs */}
            <div className="border-b border-sand pb-2 sm:pb-3">
              <div className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-[10px]">
                <Scissors className="h-3 w-3" />
                <span>{lang === "ar" ? "تفاصيل القصة والخياطة" : "Tailoring Details"}</span>
              </div>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] sm:gap-y-1.5 sm:text-xs">
                <div>
                  <dt className="text-muted">{lang === "ar" ? "الياقة" : "Collar"}</dt>
                  <dd className="truncate font-semibold text-charcoal">
                    {COLLAR_LABELS[config.collarStyle][lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">{lang === "ar" ? "فتحة الياقة" : "Collar Gap"}</dt>
                  <dd className="truncate font-semibold text-charcoal">{gapLabel}</dd>
                </div>
                <div>
                  <dt className="text-muted">{lang === "ar" ? "أزرار الياقة" : "Collar Buttons"}</dt>
                  <dd className="truncate font-semibold text-charcoal">
                    {config.collarButtonCount} {lang === "ar" ? "زر" : config.collarButtonCount === 1 ? "Button" : "Buttons"}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">{lang === "ar" ? "المرد الأمامي" : "Placket"}</dt>
                  <dd className="truncate font-semibold text-charcoal">
                    {PLACKET_LABELS[config.placketStyle][lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">{lang === "ar" ? "الأكمام" : "Cuff"}</dt>
                  <dd className="truncate font-semibold text-charcoal">
                    {CUFF_LABELS[config.cuffStyle][lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">{lang === "ar" ? "خامة الأزرار" : "Buttons"}</dt>
                  <dd className="truncate font-semibold text-charcoal">
                    {BUTTON_LABELS[config.buttonMaterial][lang]}
                  </dd>
                </div>
                <div className="hidden sm:block">
                  <dt className="text-muted">{lang === "ar" ? "الجيوب" : "Pockets"}</dt>
                  <dd className="truncate font-semibold text-charcoal">
                    {POCKET_LABELS[config.pocketStyle][lang]}
                  </dd>
                </div>
                <div className="hidden sm:block">
                  <dt className="text-muted">{lang === "ar" ? "قصة الأسفل" : "Lower Drape"}</dt>
                  <dd className="truncate font-semibold text-charcoal">{drapeLabel}</dd>
                </div>
              </dl>
            </div>

            {/* Section 3: Textual Measurements Sheet */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-[10px]">
                  <Ruler className="h-3 w-3" />
                  <span>{lang === "ar" ? "جدول المقاسات" : "Measurements Summary"}</span>
                </span>
                <span className="rounded bg-sand px-1.5 py-0.5 text-[9px] font-semibold uppercase text-charcoal">
                  {config.sizeMode === "standard"
                    ? `Standard ${config.standardSize}`
                    : `Custom (${config.unit})`}
                </span>
              </div>

              {config.sizeMode === "standard" ? (
                <p className="text-[11px] leading-relaxed text-ink sm:text-xs">
                  {lang === "ar"
                    ? `مقاس قياسي (${config.standardSize}) — يمكن التعديل لمقاسات مخصصة من تبويب «المقاس».`
                    : `Standard Size ${config.standardSize} — switch to Custom in the Fit tab for exact inch/cm tailoring.`}
                </p>
              ) : (
                <div className="grid grid-cols-4 gap-1.5 text-center sm:gap-2">
                  {measurementRows.map((m) => (
                    <div
                      key={m.key}
                      className="rounded-lg border border-sand-dark bg-sand/45 px-1 py-1 sm:py-2"
                    >
                      <p className="text-[8px] font-medium uppercase text-muted sm:text-[10px]">
                        {lang === "ar" ? m.ar : m.en}
                      </p>
                      <p className="text-[11px] font-bold tabular-nums text-charcoal sm:text-sm">
                        {config.measurements[m.key]}
                        <span className="ms-0.5 text-[8px] font-normal text-muted sm:text-[10px]">
                          {config.unit}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {config.homeAppointment && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded bg-gold/15 px-2 py-1 text-[10px] font-semibold text-charcoal">
                  <MapPin className="h-3 w-3 text-gold-dark" />
                  <span>
                    {lang === "ar"
                      ? "تم طلب أخذ مقاسات في العقر، شناص"
                      : "Aqar, Shinas Showroom / Home Fitting Requested"}
                  </span>
                </p>
              )}

              {/* Tailor Reference Notes (desktop) */}
              <div className="mt-3 hidden rounded-lg border border-sand-dark bg-sand/35 p-3 lg:block">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                  {lang === "ar" ? "ملاحظات القصة" : "Master Tailor Reference"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink/85">
                  {lang === "ar" ? currentCut.descriptionAr : currentCut.descriptionEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          COMPACT FIXED CONTROL DOCK (ZERO SCROLLING PAGE, NO IMAGE CARDS)
          ================================================================ */}
      <aside className="flex shrink-0 flex-col border-t border-white/10 bg-[#121110] text-sand lg:h-full lg:w-[390px] lg:border-s lg:border-t-0">
        {/* 4 Tabs */}
        <div className="grid shrink-0 grid-cols-4 border-b border-white/10 bg-obsidian">
          {steps.map((st) => {
            const Icon = st.icon;
            const active = activeStep === st.id;
            return (
              <button
                key={st.id}
                type="button"
                id={`studio-step-${st.id}`}
                onClick={() => setActiveStep(st.id)}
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

        {/* Fixed Compact Step Controls */}
        <div className="flex h-[182px] shrink-0 flex-col justify-center overflow-y-auto px-3 py-2.5 sm:px-4 lg:h-auto lg:flex-1 lg:justify-start lg:py-4">
          {/* STEP 1: REGIONAL CUTS */}
          {activeStep === 1 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5 lg:grid-cols-2 lg:gap-2">
                {REGIONAL_CUTS.map((cut) => {
                  const selected = cut.id === config.cutId;
                  return (
                    <button
                      key={cut.id}
                      type="button"
                      onClick={() => setCut(cut.id)}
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
                      <span className="hidden text-[10px] tabular-nums text-gold/90 lg:mt-0.5 lg:block">
                        From {formatExactPrice(cut.basePriceOMR, countryCode, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden rounded-lg border border-white/10 bg-white/[0.025] p-3 lg:block">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                  {lang === "ar" ? "المواصفات الأساسية" : "Authentic Cut Rules"}
                </p>
                <ul className="mt-2 space-y-1.5 text-[11px] text-sand/75">
                  {(lang === "ar" ? currentCut.specRulesAr : currentCut.specRulesEn).map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* STEP 2: SENSITIVE MICRO-DETAILS */}
          {activeStep === 2 && (
            <div className="space-y-2.5 lg:space-y-4">
              <div className="grid grid-cols-3 gap-1 lg:hidden">
                {(
                  [
                    { id: "collar", en: "Collar / Gap", ar: "الياقة" },
                    { id: "color", en: "Colors", ar: "الألوان" },
                    { id: "trim", en: "Buttons / Cuff", ar: "الأزرار" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDetailTab(t.id)}
                    className={`rounded-full py-1 text-[10px] font-semibold ${
                      detailTab === t.id ? "bg-gold text-charcoal" : "border border-white/15 text-sand/70"
                    }`}
                  >
                    {lang === "ar" ? t.ar : t.en}
                  </button>
                ))}
              </div>

              <div className={`${detailTab === "collar" ? "space-y-2" : "hidden lg:block lg:space-y-3"}`}>
                <p className="hidden text-[10px] font-semibold uppercase tracking-wider text-gold lg:block">
                  Center Collar Gap (Abboodi / Bahraini)
                </p>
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
                    {(Object.keys(COLLAR_LABELS) as CollarStyle[]).map((k) => (
                      <option key={k} value={k}>
                        {COLLAR_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Placket Style"
                    value={config.placketStyle}
                    onChange={(e) => updateConfig({ placketStyle: e.target.value as PlacketStyle })}
                    className="rounded border border-white/15 bg-charcoal px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    {(Object.keys(PLACKET_LABELS) as PlacketStyle[]).map((k) => (
                      <option key={k} value={k}>
                        {PLACKET_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Base & Accent Color Swatches */}
              <div className={`${detailTab === "color" ? "space-y-2" : "hidden lg:block lg:space-y-2"}`}>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "لون الثوب" : "Garment Shade"}: {lang === "ar" ? shadeInfo.nameAr : shadeInfo.nameEn}
                </p>
                <div className="flex flex-wrap gap-2">
                  {OFFICIAL_COLOR_PRESETS.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      title={lang === "ar" ? sw.nameAr : sw.nameEn}
                      onClick={() => updateConfig({ colorHex: sw.hex })}
                      className={`h-7 w-7 rounded-full border-2 transition ${
                        config.colorHex.toLowerCase() === sw.hex.toLowerCase()
                          ? "scale-110 border-gold ring-2 ring-gold/40"
                          : "border-white/25"
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
                <p className="text-[10px] text-sand/70">
                  {lang === "ar" ? "لون الفراخة / التطريز" : "Tassel / Embroidery / Piping"}:{" "}
                  {lang === "ar" ? accentInfo.nameAr : accentInfo.nameEn}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={lang === "ar" ? c.nameAr : c.nameEn}
                      onClick={() =>
                        updateConfig({ tasselColor: c.hex, trimColor: c.hex, embroideryColor: c.hex })
                      }
                      className={`h-6 w-6 rounded-full border-2 ${
                        config.tasselColor.toLowerCase() === c.hex.toLowerCase()
                          ? "scale-110 border-gold ring-1 ring-gold"
                          : "border-white/25"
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
                  {(Object.keys(BUTTON_LABELS) as ButtonMaterial[]).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => updateConfig({ buttonMaterial: b })}
                      className={`rounded border py-1.5 text-[10px] font-medium ${
                        config.buttonMaterial === b
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-white/15 bg-charcoal text-sand/75"
                      }`}
                    >
                      {b === "pearl"
                        ? "Pearl"
                        : b === "matte-black"
                        ? "Onyx"
                        : b === "gold-rimmed"
                        ? "Gold+"
                        : b === "brushed-silver"
                        ? "Silver"
                        : "Snap"}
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
                    {(Object.keys(CUFF_LABELS) as CuffStyle[]).map((k) => (
                      <option key={k} value={k}>
                        {CUFF_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Pocket Style"
                    value={config.pocketStyle}
                    onChange={(e) => updateConfig({ pocketStyle: e.target.value as PocketStyle })}
                    className="rounded border border-white/15 bg-charcoal px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    {(Object.keys(POCKET_LABELS) as PocketStyle[]).map((k) => (
                      <option key={k} value={k}>
                        {POCKET_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: FABRIC & COLOR SWATCH LIBRARY */}
          {activeStep === 3 && (
            <div className="space-y-2">
              <div className="flex gap-1">
                {(["all", "summer", "winter", "all-season"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeasonFilter(s)}
                    className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase ${
                      seasonFilter === s ? "bg-gold text-charcoal" : "border border-white/15 text-sand/70"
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
                      onClick={() => updateConfig({ fabricId: fab.id })}
                      className={`min-w-[180px] shrink-0 cursor-pointer rounded-lg border p-2.5 transition lg:min-w-0 lg:p-3 ${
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
                            {fab.originKey} • {fab.gsm} GSM • {fab.season}
                          </p>
                        </div>
                        <span className="shrink-0 text-[10px] font-semibold tabular-nums text-gold">
                          +{formatExactPrice(fab.priceDeltaOMR, countryCode, lang)}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {fab.swatches.map((sw) => (
                          <button
                            key={sw.hex}
                            type="button"
                            title={lang === "ar" ? sw.nameAr : sw.nameEn}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateConfig({ fabricId: fab.id, colorHex: sw.hex });
                            }}
                            className={`h-5 w-5 rounded-full border-2 ${
                              selected && config.colorHex.toLowerCase() === sw.hex.toLowerCase()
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

          {/* STEP 4: TEXTUAL MEASUREMENTS (AUTO-CONVERTING IN <-> CM) */}
          {activeStep === 4 && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateConfig({ sizeMode: "standard" })}
                  className={`flex-1 rounded py-1.5 text-[10px] font-semibold ${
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
                  className={`flex-1 rounded py-1.5 text-[10px] font-semibold ${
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
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase ${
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
                  {measurementRows.map((f) => (
                    <label key={f.key} className="block">
                      <span className="mb-0.5 block text-[9px] text-sand/70">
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

              <label className="hidden cursor-pointer items-center gap-2 rounded-lg border border-gold/30 bg-gold/5 p-2.5 text-xs text-sand/85 lg:flex">
                <input
                  type="checkbox"
                  checked={config.homeAppointment}
                  onChange={(e) => updateConfig({ homeAppointment: e.target.checked })}
                  className="accent-[#C5A059]"
                />
                <span>Book Aqar, Shinas Showroom / Home Fitting</span>
              </label>

              <a
                href={`tel:${SHOP_PHONE_TEL}`}
                className="hidden items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] py-2 text-xs font-semibold text-gold hover:border-gold lg:flex"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Shinas Tailor: {SHOP_PHONE_DISPLAY}</span>
              </a>
            </div>
          )}
        </div>

        {/* Sticky Bottom Price & Order Actions */}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-sand text-charcoal">
          Loading Bespoke Studio…
        </div>
      }
    >
      <CustomizeStudioInner />
    </Suspense>
  );
}
