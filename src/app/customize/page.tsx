"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  Ruler,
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
  Lock,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  ACCENT_COLORS,
  ButtonMaterial,
  CollarButtonCount,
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
import SameModelPhotoPreview, {
  getStudioPhoto,
} from "@/components/customize/SameModelPhotoPreview";
import {
  CUT_LOCKED_RULES,
  GAP_VARIANTS,
  MIX_MATCH_CUFFS,
  MIX_MATCH_PLACKETS,
  TAILOR_MEASUREMENTS,
} from "@/components/customize/cutRules";

const COLLAR_LABELS: Record<CollarStyle, { en: string; ar: string }> = {
  "omani-round-embroidered": { en: "Omani Round (Sanjaf)", ar: "عُماني دائري (سنجاف)" },
  "emirati-collarless": { en: "Emirati Collarless", ar: "إماراتي بدون ياقة" },
  "saudi-mandarin-double": { en: "Saudi Mandarin (2 Btn)", ar: "سعودي صينية (زرّين)" },
  "qatari-folded-shirt": { en: "Qatari Folded Shirt Collar", ar: "قطري ياقة قميص مطوية" },
  "kuwaiti-mandarin": { en: "Kuwaiti Mandarin (1 Btn)", ar: "كويتي صينية (زر واحد)" },
  "kuwaiti-shirt-collar": { en: "Kuwaiti Gov Shirt Collar", ar: "كويتي رسمي (ياقة قميص)" },
  "kuwaiti-contrast-piped": { en: "Kuwaiti Contrast Piped", ar: "كويتي بحواف متباينة" },
  "bahraini-notched": { en: "Abboodi / Bahraini Open", ar: "عبودي / بحريني مفتوح" },
};

const PLACKET_LABELS: Record<PlacketStyle, { en: string; ar: string }> = {
  "omani-embroidered": { en: "Omani Sanjaf + Furakha", ar: "عُماني مطرز + فراخة" },
  "emirati-minimal": { en: "Emirati Chest + Tarboosh", ar: "صدر إماراتي + طربوش" },
  "saudi-strapped": { en: "Saudi Dual Chest Straps", ar: "سعودي بحزامي صدر" },
  "qatari-pointed": { en: "Qatari Pointed Placket", ar: "قطري مخفي مدبب" },
  "kuwaiti-concealed": { en: "Kuwaiti Wide Concealed", ar: "كويتي عريض مخفي" },
  "kuwaiti-exposed-buttons": { en: "Exposed 3-Btn + Bar-Tack", ar: "أزرار ظاهرة + شريط" },
  "bahraini-slim-buttons": { en: "Abboodi Slim 3-Button", ar: "عبودي رفيع ٣ أزرار" },
};

const CUFF_LABELS: Record<CuffStyle, { en: string; ar: string }> = {
  "omani-embroidered": { en: "Embroidered Hem", ar: "طرف مطرز" },
  "open-straight": { en: "Simple Open Sleeve", ar: "كم مفتوح بسيط" },
  "saudi-barrel": { en: "Button Barrel Cuff", ar: "أسورة بأزرار" },
  "qatari-tailored": { en: "Tailored Shirt Cuff", ar: "أسورة مفصلة" },
  "contrast-piped": { en: "Contrast Piped Cuff", ar: "أسورة بحافة متباينة" },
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

type StudioTab = "design" | "fabric" | "fit";
type DesignSubTab = "cut" | "mix" | "colors";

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

  const [activeTab, setActiveTab] = useState<StudioTab>("design");
  const [designSubTab, setDesignSubTab] = useState<DesignSubTab>("cut");
  const [zoomed, setZoomed] = useState(false);
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [seasonFilter, setSeasonFilter] = useState<"all" | "summer" | "winter" | "all-season">("all");
  const [copiedLink, setCopiedLink] = useState(false);

  // Lock body scroll for a crisp fixed zero-scroll app layout
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Hydrate URL query parameters on mount
  useEffect(() => {
    const urlCut = searchParams.get("cut") as RegionalCutId | null;
    const urlFabric = searchParams.get("fabric");
    const urlColor = searchParams.get("color");
    const urlStep = Number(searchParams.get("step"));

    if (urlCut && REGIONAL_CUTS.some((c) => c.id === urlCut)) setCut(urlCut);
    if (urlFabric && FABRICS.some((f) => f.id === urlFabric)) updateConfig({ fabricId: urlFabric });
    if (urlColor && /^#[0-9a-fA-F]{6}$/.test(urlColor)) updateConfig({ colorHex: urlColor });
    // Always default to custom tailor measurements (never S/M/L)
    updateConfig({ sizeMode: "custom" });

    if (urlStep === 3) setActiveTab("fabric");
    else if (urlStep === 4) {
      setActiveTab("fit");
      setZoomed(false);
      setShowMeasurements(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-sync view helpers when switching tabs
  const handleTabChange = (tab: StudioTab) => {
    setActiveTab(tab);
    if (tab === "fit") {
      setZoomed(false);
      setShowMeasurements(true);
    } else if (tab === "fabric") {
      setShowMeasurements(false);
    }
  };

  const currentCut = useMemo(
    () => REGIONAL_CUTS.find((c) => c.id === config.cutId) ?? REGIONAL_CUTS[0],
    [config.cutId]
  );

  const lockedRule = CUT_LOCKED_RULES[currentCut.id];

  const currentFabric = useMemo(
    () => FABRICS.find((f) => f.id === config.fabricId) ?? FABRICS[0],
    [config.fabricId]
  );

  const filteredFabrics = useMemo(() => {
    if (seasonFilter === "all") return FABRICS;
    return FABRICS.filter((f) => f.season === seasonFilter);
  }, [seasonFilter]);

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
        ? "مربع حاد (عبودي)"
        : "Sharp Box Cut"
      : config.collarGapShape === "v-notch"
      ? lang === "ar"
        ? "فتحة V (عبودي)"
        : "V-Shape Cut"
      : lang === "ar"
      ? "مغلق"
      : "Closed";

  const drapeLabel =
    config.lowerDrapeStyle === "emirati-flow"
      ? lang === "ar"
        ? "انسيابي إماراتي"
        : "Emirati Flow"
      : lang === "ar"
      ? "مستقيم كلاسيكي"
      : "Classic Straight";

  const handleSelectCut = (cutId: RegionalCutId) => {
    setCut(cutId);
    // Keep custom tailor measurements active when switching cuts
    updateConfig({ sizeMode: "custom" });
  };

  const handleShareBuild = async () => {
    const stepNum = activeTab === "design" ? 1 : activeTab === "fabric" ? 3 : 4;
    const params = new URLSearchParams({
      cut: config.cutId,
      fabric: config.fabricId,
      color: config.colorHex,
      step: String(stepNum),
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
      `Chest: ${PLACKET_LABELS[config.placketStyle].en}`,
      `Cuff: ${CUFF_LABELS[config.cuffStyle].en}`,
      `${currentFabric.originKey} ${currentFabric.gsm}G`,
      shadeInfo.nameEn,
    ];
    if (config.collarGapShape !== "none") {
      tags.push(`Gap: ${config.collarGapShape === "sharp-box" ? "Sharp Box" : "V-Shape"}`);
    }
    if (config.collarButtonCount > 0) tags.push(`${config.collarButtonCount} Collar Btn`);
    tags.push(
      `H:${config.measurements.length} Kadh:${config.measurements.shoulder} Gola:${config.measurements.neck} ${config.unit}`
    );
    if (config.homeAppointment) tags.push("Aqar Shinas Fitting");

    addToCart({
      id: `custom-${config.cutId}-${config.placketStyle}-${config.cuffStyle}-${config.fabricId}-${config.colorHex}-${Date.now()}`,
      type: "custom-3d",
      nameEn: `Bespoke ${currentCut.nameEn}`,
      nameAr: `تفصيل خاص — ${currentCut.nameAr}`,
      image: getStudioPhoto(config),
      unitPriceOMR: totalOMR,
      quantity: 1,
      sizeLabel: `Custom (${config.unit})`,
      colorHex: config.colorHex,
      customConfig: { ...config, sizeMode: "custom" },
      detailsSummary: tags,
    });
  };

  const handleDirectWhatsApp = () => {
    const m = config.measurements;
    const msg = [
      `Hello Mobin Gents Tailor (خياط مبين)!`,
      `Custom Thobe Order Specifications:`,
      `• Cut Identity: ${currentCut.nameEn} (${currentCut.nameAr})`,
      `• Fixed Rule: ${lockedRule.lockedEn}`,
      `• Collar: ${COLLAR_LABELS[config.collarStyle].en}`,
      config.collarGapShape !== "none" ? `• Abboodi Collar Gap: ${gapLabel}` : "",
      `• Collar Buttons: ${config.collarButtonCount}`,
      `• Chest / Placket (Mix): ${PLACKET_LABELS[config.placketStyle].en}`,
      `• Hand / Cuff (Mix): ${CUFF_LABELS[config.cuffStyle].en}`,
      `• Pocket: ${POCKET_LABELS[config.pocketStyle].en}`,
      `• Lower Drape: ${drapeLabel}`,
      `• Buttons: ${BUTTON_LABELS[config.buttonMaterial].en}`,
      `• Fabric: ${currentFabric.nameEn} (${currentFabric.originKey}, ${currentFabric.gsm} GSM)`,
      `• Fabric Color: ${shadeInfo.nameEn} (${config.colorHex})`,
      `• Accent / Tassel / Piping: ${accentInfo.nameEn} (${config.tasselColor})`,
      `• Custom Measurements (${config.unit}): Height/Length ${m.length}, Shoulder (Kadh) ${m.shoulder}, Neck (Gola) ${m.neck}, Sleeve (Hata) ${m.sleeve}, Chest ${m.chest}, Waist (Maja) ${m.waist}, Cuff ${m.cuff}, Hem ${m.bottomWidth}`,
      config.homeAppointment ? `• Aqar, Shinas Fitting Requested` : "",
      config.customerNote ? `• Note: ${config.customerNote}` : "",
      `• Approx Total: ${formatExactPrice(totalOMR, countryCode, "en")} (varies by fabric/measurements)`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const tabs: { id: StudioTab; icon: React.ComponentType<{ className?: string }>; en: string; ar: string }[] = [
    { id: "design", icon: Scissors, en: "Design", ar: "التصميم" },
    { id: "fabric", icon: Palette, en: "Fabric", ar: "القماش" },
    { id: "fit", icon: Ruler, en: "Fit", ar: "المقاس" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-sand text-charcoal lg:flex-row">
      {/* ================================================================
          LEFT / TOP STAGE: SAME-PERSON LIVE PREVIEW + DETAILS SHEET
          ================================================================ */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-sand">
        {/* Compact Top Bar */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-sand-dark bg-ivory px-3 py-2 sm:px-4">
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
                <Lock className="me-1 inline h-2.5 w-2.5 text-gold-dark" />
                {lang === "ar" ? lockedRule.lockedAr : lockedRule.lockedEn}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                resetConfig();
                updateConfig({ sizeMode: "custom" });
              }}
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

        {/* Stage Body: Same-Person Real Photo + Live Customized Details Panel */}
        <div className="grid min-h-0 flex-1 grid-cols-[1fr] gap-2 overflow-hidden p-2 sm:p-3 lg:grid-cols-[minmax(0,1fr)_275px] lg:gap-3 lg:p-4">
          {/* Same-Model Real Studio Photography Card */}
          <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-xl border border-black/10 bg-[#EFEDE8] shadow-sm">
            <SameModelPhotoPreview
              config={config}
              lang={lang}
              zoomed={zoomed}
              showMeasurements={showMeasurements}
              onOpenZoom={openImageViewer}
            />

            {/* Top-Left Preview Mode Toggle (Full / Collar Zoom / Measures) */}
            <div className="absolute start-2 top-2 z-30 flex flex-wrap items-center gap-1 sm:start-3 sm:top-3">
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm transition ${
                  !zoomed
                    ? "bg-charcoal text-gold shadow-sm"
                    : "border border-black/10 bg-white/80 text-charcoal hover:bg-white"
                }`}
              >
                {lang === "ar" ? "كامل" : "Full"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomed(true);
                  setShowMeasurements(false);
                }}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm transition ${
                  zoomed
                    ? "bg-charcoal text-gold shadow-sm"
                    : "border border-black/10 bg-white/80 text-charcoal hover:bg-white"
                }`}
              >
                <Maximize2 className="h-2.5 w-2.5" />
                <span>{lang === "ar" ? "تقريب الياقة" : "Collar Zoom"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setShowMeasurements((v) => !v);
                }}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm transition ${
                  showMeasurements && !zoomed
                    ? "bg-gold text-charcoal shadow-sm"
                    : "border border-black/10 bg-white/80 text-charcoal hover:bg-white"
                }`}
              >
                <Ruler className="h-2.5 w-2.5" />
                <span>{lang === "ar" ? "المقاسات" : "Measures"}</span>
              </button>
            </div>

            {/* Top-Right: Zoom Fullscreen Photo */}
            <div className="absolute end-2 top-2 z-30 flex flex-col items-end gap-1.5 sm:end-3 sm:top-3">
              <button
                type="button"
                onClick={() =>
                  openImageViewer(
                    getStudioPhoto(config),
                    `${lang === "ar" ? currentCut.nameAr : currentCut.nameEn}`
                  )
                }
                className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-white"
              >
                <ImageIcon className="h-3 w-3 text-gold-dark" />
                <span>{lang === "ar" ? "تكبير الصورة" : "Zoom Photo"}</span>
              </button>
            </div>

            {/* Bottom-Left Compact Fabric Macro + Color Chip Overlay */}
            <button
              type="button"
              onClick={() =>
                openImageViewer(
                  currentFabric.sampleImage,
                  `${lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn} • ${currentFabric.gsm} GSM`
                )
              }
              className="absolute bottom-2 start-2 z-30 flex items-center gap-2 rounded-lg border border-white/15 bg-charcoal/90 p-1.5 pe-2.5 text-start text-ivory shadow-md backdrop-blur-sm transition hover:border-gold/60 sm:bottom-3 sm:start-3"
            >
              <img
                src={currentFabric.sampleImage}
                alt={currentFabric.nameEn}
                className="h-8 w-10 rounded object-cover"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/50"
                    style={{ backgroundColor: config.colorHex }}
                  />
                  <span className="max-w-[110px] truncate text-[10px] font-semibold sm:max-w-[150px]">
                    {lang === "ar" ? shadeInfo.nameAr : shadeInfo.nameEn}
                  </span>
                </div>
                <p className="max-w-[130px] truncate text-[9px] text-gold/90 sm:max-w-[170px]">
                  {currentFabric.originKey} • {currentFabric.gsm} GSM
                </p>
              </div>
              <ZoomIn className="h-3 w-3 shrink-0 text-gold" />
            </button>

            {/* Bottom-Right Subtle Locked Name Pill */}
            <div className="absolute bottom-2 end-2 z-30 hidden items-center gap-1 rounded-full bg-charcoal/85 px-2.5 py-1 text-[9px] font-semibold text-gold backdrop-blur-sm sm:bottom-3 sm:end-3 sm:inline-flex">
              <Lock className="h-2.5 w-2.5" />
              <span>{lang === "ar" ? currentCut.shortNameAr : currentCut.shortNameEn}</span>
            </div>
          </div>

          {/* Desktop Live Customized Details Summary Panel */}
          <div className="hidden min-h-0 flex-col gap-3 overflow-y-auto rounded-xl border border-black/10 bg-ivory p-3.5 shadow-sm lg:flex">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                {lang === "ar" ? "ملخص التصميم المخصص" : "Your Customized Specs"}
              </p>
              <h2 className="mt-0.5 font-display text-sm font-semibold text-charcoal">
                {lang === "ar" ? currentCut.nameAr : currentCut.nameEn}
              </h2>
              <p className="mt-1 flex items-start gap-1 rounded-md border border-gold/30 bg-gold/10 px-2 py-1 text-[10px] leading-snug text-charcoal">
                <Lock className="mt-0.5 h-3 w-3 shrink-0 text-gold-dark" />
                <span>{lang === "ar" ? lockedRule.lockedAr : lockedRule.lockedEn}</span>
              </p>
            </div>

            <dl className="space-y-1.5 border-y border-sand py-2.5 text-[11px]">
              {[
                { k: lang === "ar" ? "الياقة (ثابت)" : "Collar (Fixed)", v: COLLAR_LABELS[config.collarStyle][lang] },
                ...(config.collarGapShape !== "none"
                  ? [{ k: lang === "ar" ? "فتحة عبودي" : "Abboodi Gap", v: gapLabel }]
                  : []),
                {
                  k: lang === "ar" ? "أزرار الياقة" : "Collar Buttons",
                  v: `${config.collarButtonCount}`,
                },
                { k: lang === "ar" ? "تصميم الصدر" : "Chest / Placket", v: PLACKET_LABELS[config.placketStyle][lang] },
                { k: lang === "ar" ? "تصميم الكم" : "Hand / Cuff", v: CUFF_LABELS[config.cuffStyle][lang] },
                { k: lang === "ar" ? "الجيوب" : "Pockets", v: POCKET_LABELS[config.pocketStyle][lang] },
                { k: lang === "ar" ? "القصة السفلية" : "Lower Drape", v: drapeLabel },
                { k: lang === "ar" ? "الأزرار" : "Buttons", v: BUTTON_LABELS[config.buttonMaterial][lang] },
              ].map((row) => (
                <div key={row.k} className="flex items-start justify-between gap-2">
                  <dt className="shrink-0 text-muted">{row.k}</dt>
                  <dd className="text-end font-semibold text-charcoal">{row.v}</dd>
                </div>
              ))}
            </dl>

            {/* Close-up Fabric & Colors Row */}
            <div>
              <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                {lang === "ar" ? "القماش والألوان" : "Fabric & Colors"}
              </p>
              <div className="flex items-center gap-2 rounded-lg border border-sand-dark bg-sand/40 p-2">
                <button
                  type="button"
                  onClick={() =>
                    openImageViewer(
                      currentFabric.sampleImage,
                      `${lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn}`
                    )
                  }
                  className="shrink-0 overflow-hidden rounded border border-sand-dark"
                >
                  <img
                    src={currentFabric.sampleImage}
                    alt={currentFabric.nameEn}
                    className="h-11 w-14 object-cover"
                  />
                </button>
                <div className="min-w-0 text-[10px]">
                  <p className="truncate font-semibold text-charcoal">
                    {lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn}
                  </p>
                  <p className="text-muted">
                    {currentFabric.originKey} • {currentFabric.gsm} GSM
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/25"
                        style={{ backgroundColor: config.colorHex }}
                      />
                      <span className="truncate max-w-[70px]">{shadeInfo.nameEn}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/25"
                        style={{ backgroundColor: config.tasselColor }}
                      />
                      <span className="truncate max-w-[55px]">{accentInfo.nameEn}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Custom Tailor Measurements */}
            <div>
              <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                {lang === "ar" ? `المقاسات المخصصة (${config.unit})` : `Tailor Measures (${config.unit})`}
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                {TAILOR_MEASUREMENTS.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-center justify-between rounded border border-sand-dark bg-sand/35 px-2 py-1"
                  >
                    <span className="truncate text-muted">
                      {lang === "ar" ? row.ar : row.local !== row.en ? row.local : row.en}
                    </span>
                    <span className="font-bold tabular-nums text-charcoal">
                      {config.measurements[row.key]}
                      <span className="ms-0.5 font-normal text-muted">{config.unit}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {config.homeAppointment && (
              <p className="inline-flex items-center gap-1.5 rounded bg-gold/15 px-2 py-1 text-[10px] font-semibold text-charcoal">
                <MapPin className="h-3 w-3 text-gold-dark" />
                <span>Aqar, Shinas Fitting Requested</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ================================================================
          RIGHT / BOTTOM COMPACT CONTROL DOCK (3 COMBINED TABS)
          ================================================================ */}
      <aside className="flex shrink-0 flex-col border-t border-white/10 bg-[#121110] text-sand lg:h-full lg:w-[400px] lg:border-s lg:border-t-0">
        {/* 3 Combined Tabs: Design (Cut + Details), Fabric, Fit */}
        <div className="grid shrink-0 grid-cols-3 border-b border-white/10 bg-obsidian">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                id={`studio-tab-${tab.id}`}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                  active
                    ? "border-gold bg-white/[0.05] text-gold"
                    : "border-transparent text-sand/55 hover:text-sand"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? tab.ar : tab.en}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Dock Body */}
        <div className="flex h-[215px] shrink-0 flex-col overflow-y-auto px-3 py-2.5 sm:px-4 lg:h-auto lg:flex-1 lg:py-4">
          {/* ==========================================================
              TAB 1: DESIGN (CUT IDENTITY + LOCKED RULE + MIX & MATCH)
              ========================================================== */}
          {activeTab === "design" && (
            <div className="space-y-3 lg:space-y-4">
              {/* Mobile Compact Sub-Tabs inside Design */}
              <div className="grid grid-cols-3 gap-1 lg:hidden">
                {(
                  [
                    { id: "cut", en: "Cut & Lock", ar: "القصة" },
                    { id: "mix", en: "Chest & Hand", ar: "الصدر والكم" },
                    { id: "colors", en: "Colors / Trim", ar: "الألوان" },
                  ] as { id: DesignSubTab; en: string; ar: string }[]
                ).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setDesignSubTab(sub.id)}
                    className={`rounded-full py-1 text-[10px] font-semibold ${
                      designSubTab === sub.id
                        ? "bg-gold text-charcoal"
                        : "border border-white/10 text-sand/70 hover:border-white/25"
                    }`}
                  >
                    {lang === "ar" ? sub.ar : sub.en}
                  </button>
                ))}
              </div>

              {/* A. TOP: Regional Cut Selector + Fixed Identity Rule */}
              <div className={`${designSubTab === "cut" ? "space-y-2" : "hidden lg:block lg:space-y-2.5"}`}>
                <p className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-gold lg:block">
                  {lang === "ar" ? "١. اختر الهوية الأساسية للقصة" : "1. Base Cut Identity (Fixed Signature)"}
                </p>

                <div className="grid grid-cols-3 gap-1.5">
                  {REGIONAL_CUTS.map((cut) => {
                    const selected = cut.id === config.cutId;
                    return (
                      <button
                        key={cut.id}
                        type="button"
                        onClick={() => handleSelectCut(cut.id)}
                        className={`flex flex-col items-start rounded-lg border px-2 py-1.5 text-start transition ${
                          selected
                            ? "border-gold/60 bg-gold/15 text-ivory"
                            : "border-white/10 bg-white/[0.04] text-sand/85 hover:border-white/25 hover:bg-white/[0.08]"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-1">
                          <span className="truncate text-[10px] font-semibold">
                            {lang === "ar" ? cut.shortNameAr : cut.shortNameEn}
                          </span>
                          {cut.isGovStandard && (
                            <span className="shrink-0 rounded bg-gold/25 px-1 text-[7px] font-bold text-gold">
                              GOV
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Locked Signature Identity Box */}
                <div className="rounded-lg border border-gold/25 bg-gold/[0.07] p-2.5">
                  <div className="flex items-start gap-2">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <div className="min-w-0 text-[10px] leading-snug">
                      <p className="font-bold text-gold">
                        {lang === "ar" ? "التصميم الثابت لهذا الاسم:" : "Fixed Identity (Name-Defining):"}
                      </p>
                      <p className="mt-0.5 font-semibold text-ivory">
                        {lang === "ar" ? lockedRule.lockedAr : lockedRule.lockedEn}
                      </p>
                      <p className="mt-0.5 text-sand/75">
                        {lang === "ar" ? lockedRule.whyAr : lockedRule.whyEn}
                      </p>
                    </div>
                  </div>

                  {/* Allowed Variant INSIDE Locked Identity (Abboodi V vs Box OR Kuwaiti Gov 1 vs 2 Btn) */}
                  {lockedRule.allowGapVariant && (
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {GAP_VARIANTS.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => updateConfig({ collarGapShape: g.id })}
                          className={`rounded border py-1 text-[10px] font-bold transition ${
                            config.collarGapShape === g.id
                              ? "border-gold bg-gold text-charcoal"
                              : "border-white/15 bg-white/[0.04] text-sand/85 hover:border-gold/60"
                          }`}
                        >
                          {lang === "ar" ? g.ar : g.en}
                        </button>
                      ))}
                    </div>
                  )}

                  {lockedRule.fixedCollarButtons === null && (
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="text-[10px] text-sand/80">
                        {lang === "ar" ? "أزرار الياقة:" : "Collar Buttons:"}
                      </span>
                      {([1, 2] as CollarButtonCount[]).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => updateConfig({ collarButtonCount: cnt })}
                          className={`rounded border px-3 py-0.5 text-[10px] font-bold ${
                            config.collarButtonCount === cnt
                              ? "border-gold bg-gold text-charcoal"
                              : "border-white/15 bg-white/[0.04] text-sand/80 hover:border-gold/60"
                          }`}
                        >
                          {cnt} Btn
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* B. BELOW: Mix & Match Secondary Customizations (Chest, Hand/Cuff, Pocket, Drape) */}
              <div className={`${designSubTab === "mix" ? "space-y-2.5" : "hidden lg:block lg:space-y-3"}`}>
                <div className="border-t border-white/10 pt-2 lg:pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                    {lang === "ar" ? "٢. تخصيص الصدر والكم والتفاصيل" : "2. Mix & Match Below (Chest, Hand & Fit)"}
                  </p>
                  <p className="mt-0.5 hidden text-[10px] text-sand/65 lg:block">
                    {lang === "ar" ? lockedRule.mixMatchNoteAr : lockedRule.mixMatchNoteEn}
                  </p>
                </div>

                {/* Chest / Placket Style */}
                <div>
                  <span className="mb-1 block text-[10px] font-semibold text-sand/80">
                    {lang === "ar" ? "تصميم الصدر / المرد" : "Chest / Placket Design"}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {MIX_MATCH_PLACKETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => updateConfig({ placketStyle: p.id })}
                        className={`rounded border px-2 py-1.5 text-start text-[10px] transition ${
                          config.placketStyle === p.id
                            ? "border-gold/60 bg-gold/15 font-semibold text-gold"
                            : "border-white/10 bg-white/[0.04] text-sand/85 hover:border-white/25 hover:bg-white/[0.08]"
                        }`}
                      >
                        {lang === "ar" ? p.ar : p.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hand / Sleeve Cuff */}
                <div>
                  <span className="mb-1 block text-[10px] font-semibold text-sand/80">
                    {lang === "ar" ? "تصميم اليد / الكم" : "Hand / Sleeve Cuff"}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {MIX_MATCH_CUFFS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => updateConfig({ cuffStyle: c.id })}
                        className={`rounded border px-1.5 py-1.5 text-[10px] transition ${
                          config.cuffStyle === c.id
                            ? "border-gold/60 bg-gold/15 font-semibold text-gold"
                            : "border-white/10 bg-white/[0.04] text-sand/85 hover:border-white/25 hover:bg-white/[0.08]"
                        }`}
                      >
                        {lang === "ar" ? c.ar : c.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pocket & Lower Drape */}
                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    aria-label="Pocket Style"
                    value={config.pocketStyle}
                    onChange={(e) => updateConfig({ pocketStyle: e.target.value as PocketStyle })}
                    className="rounded border border-white/10 bg-[#1D1B18] px-2 py-1.5 text-[10px] text-ivory focus:border-gold focus:outline-none"
                  >
                    {(Object.keys(POCKET_LABELS) as PocketStyle[]).map((k) => (
                      <option key={k} value={k}>
                        {POCKET_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-1">
                    {(
                      [
                        { id: "classic-straight", en: "Std" },
                        { id: "emirati-flow", en: "Flow" },
                      ] as { id: LowerDrapeStyle; en: string }[]
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => updateConfig({ lowerDrapeStyle: d.id })}
                        className={`rounded border py-1.5 text-[10px] font-semibold ${
                          config.lowerDrapeStyle === d.id
                            ? "border-gold/60 bg-gold/15 text-gold"
                            : "border-white/10 bg-white/[0.04] text-sand/80 hover:border-white/25"
                        }`}
                      >
                        {d.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* C. Buttons & Accent Color */}
              <div className={`${designSubTab === "colors" ? "space-y-2.5" : "hidden lg:block lg:space-y-2.5"}`}>
                <div className="border-t border-white/10 pt-2">
                  <span className="mb-1.5 block text-[10px] font-semibold text-sand/80">
                    {lang === "ar" ? "خامة الأزرار" : "Button Material"}
                  </span>
                  <div className="grid grid-cols-5 gap-1">
                    {(Object.keys(BUTTON_LABELS) as ButtonMaterial[]).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => updateConfig({ buttonMaterial: b })}
                        className={`rounded border py-1.5 text-[9px] font-semibold ${
                          config.buttonMaterial === b
                            ? "border-gold/60 bg-gold/15 text-gold"
                            : "border-white/10 bg-white/[0.04] text-sand/80 hover:border-white/25"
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
                </div>

                <div>
                  <span className="mb-1 block text-[10px] text-sand/80">
                    {lang === "ar" ? "لون الفراخة / الطربوش / التطريز: " : "Accent / Tassel / Piping: "}
                    <strong className="text-gold">{lang === "ar" ? accentInfo.nameAr : accentInfo.nameEn}</strong>
                  </span>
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
              </div>
            </div>
          )}

          {/* ==========================================================
              TAB 2: FABRIC (CLOSE-SHOT SAMPLE IMAGE + COLORS SIDE BY SIDE)
              ========================================================== */}
          {activeTab === "fabric" && (
            <div className="space-y-2.5">
              {/* Season Filters */}
              <div className="flex gap-1">
                {(["all", "summer", "winter", "all-season"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeasonFilter(s)}
                    className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase ${
                      seasonFilter === s
                        ? "bg-gold text-charcoal"
                        : "border border-white/10 text-sand/70 hover:border-white/25"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Active Fabric Close-Shot Preview + Selected Color Side-by-Side */}
              <div className="hidden items-center gap-3 rounded-lg border border-gold/40 bg-white/[0.04] p-2.5 lg:flex">
                <button
                  type="button"
                  onClick={() =>
                    openImageViewer(
                      currentFabric.sampleImage,
                      `${lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn} • ${currentFabric.gsm} GSM`
                    )
                  }
                  className="group relative h-20 w-24 shrink-0 overflow-hidden rounded-md border border-gold/40"
                >
                  <img
                    src={currentFabric.sampleImage}
                    alt={currentFabric.nameEn}
                    className="h-full w-full object-cover transition group-hover:scale-110"
                  />
                  <span className="absolute bottom-1 end-1 rounded bg-charcoal/85 p-0.5 text-gold">
                    <ZoomIn className="h-3 w-3" />
                  </span>
                </button>
                <div className="min-w-0 flex-1 text-[10px]">
                  <p className="truncate font-semibold text-ivory">
                    {lang === "ar" ? currentFabric.nameAr : currentFabric.nameEn}
                  </p>
                  <p className="text-sand/70">
                    {currentFabric.originKey} • {currentFabric.gsm} GSM • {currentFabric.weave}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-gold">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/60"
                      style={{ backgroundColor: config.colorHex }}
                    />
                    <span className="truncate font-semibold">
                      {lang === "ar" ? shadeInfo.nameAr : shadeInfo.nameEn}
                    </span>
                  </p>
                </div>
              </div>

              {/* Fabric Cards: Close-Shot Sample Photo beside Color Swatches */}
              <div className="space-y-2">
                {filteredFabrics.map((fab) => {
                  const selected = fab.id === config.fabricId;
                  return (
                    <div
                      key={fab.id}
                      onClick={() => updateConfig({ fabricId: fab.id })}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border p-2 transition ${
                        selected
                          ? "border-gold bg-gold/15"
                          : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                      }`}
                    >
                      {/* Close-Shot Macro Fabric Swatch Photo (tap zoom icon for fullscreen) */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openImageViewer(
                            fab.sampleImage,
                            `${lang === "ar" ? fab.nameAr : fab.nameEn} • ${fab.gsm} GSM`
                          );
                        }}
                        className="group relative h-14 w-16 shrink-0 overflow-hidden rounded-md border border-white/20"
                        title={lang === "ar" ? "تكبير العينة" : "Zoom close-shot sample"}
                      >
                        <img
                          src={fab.sampleImage}
                          alt={`${fab.nameEn} close-shot fabric sample`}
                          className="h-full w-full object-cover transition group-hover:scale-110"
                        />
                        <span className="absolute bottom-0.5 end-0.5 rounded bg-black/75 p-0.5 text-gold">
                          <ZoomIn className="h-2.5 w-2.5" />
                        </span>
                      </button>

                      {/* Info + Color Swatches RIGHT BESIDE the close-shot photo */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-[11px] font-semibold text-ivory">
                            {lang === "ar" ? fab.nameAr : fab.nameEn}
                          </p>
                          <span className="shrink-0 text-[10px] font-semibold tabular-nums text-gold">
                            +{formatExactPrice(fab.priceDeltaOMR, countryCode, lang)}
                          </span>
                        </div>
                        <p className="text-[9px] text-sand/65">
                          {fab.originKey} • {fab.gsm} GSM • {fab.season}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          {fab.swatches.map((sw) => (
                            <button
                              key={sw.hex}
                              type="button"
                              title={lang === "ar" ? sw.nameAr : sw.nameEn}
                              onClick={(e) => {
                                e.stopPropagation();
                                updateConfig({ fabricId: fab.id, colorHex: sw.hex });
                              }}
                              className={`h-5 w-5 rounded-full border-2 transition ${
                                selected && config.colorHex.toLowerCase() === sw.hex.toLowerCase()
                                  ? "scale-110 border-gold ring-1 ring-gold/50"
                                  : "border-white/30"
                              }`}
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Official Quick Shades */}
              <div className="border-t border-white/10 pt-2">
                <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-sand/65">
                  {lang === "ar" ? "ألوان رسمية إضافية" : "More Classic / Official Shades"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {OFFICIAL_COLOR_PRESETS.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      title={lang === "ar" ? sw.nameAr : sw.nameEn}
                      onClick={() => updateConfig({ colorHex: sw.hex })}
                      className={`h-6 w-6 rounded-full border-2 ${
                        config.colorHex.toLowerCase() === sw.hex.toLowerCase()
                          ? "scale-110 border-gold ring-1 ring-gold/50"
                          : "border-white/25"
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              TAB 3: FIT (CUSTOM TAILOR MEASUREMENTS — NO S/M/L!)
              ========================================================== */}
          {activeTab === "fit" && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold">
                  {lang === "ar" ? "مقاسات التفصيل الخاصة" : "Custom Tailor Measurements"}
                </p>
                <div className="flex overflow-hidden rounded border border-white/20">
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
              </div>

              <div className="grid grid-cols-4 gap-1.5 lg:grid-cols-2 lg:gap-2">
                {TAILOR_MEASUREMENTS.map((f) => (
                  <label key={f.key} className="block">
                    <span className="mb-0.5 block truncate text-[9px] text-sand/80">
                      {lang === "ar"
                        ? f.ar
                        : f.local && f.local !== f.en
                        ? `${f.en} (${f.local})`
                        : f.en}
                    </span>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.5"
                        value={config.measurements[f.key]}
                        onChange={(e) => {
                          updateConfig({ sizeMode: "custom" });
                          updateMeasurement(f.key, e.target.value);
                        }}
                        className="w-full rounded border border-white/10 bg-[#1D1B18] px-2 py-1.5 pe-6 text-xs tabular-nums text-ivory focus:border-gold focus:outline-none"
                      />
                      <span className="pointer-events-none absolute end-1.5 top-1/2 -translate-y-1/2 text-[9px] text-sand/45">
                        {config.unit}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              <textarea
                rows={2}
                value={config.customerNote}
                onChange={(e) => updateConfig({ customerNote: e.target.value })}
                placeholder={
                  lang === "ar"
                    ? "ملاحظات للخياط (مثال: قصة مريحة، طول الفراخة...)"
                    : "Note for master tailor (e.g. looser chest, collar stiffness...)"
                }
                className="w-full rounded border border-white/10 bg-[#1D1B18] px-2.5 py-1.5 text-[11px] text-ivory placeholder:text-sand/40 focus:border-gold focus:outline-none"
              />

              <label className="hidden cursor-pointer items-center gap-2 rounded-lg border border-gold/25 bg-gold/[0.06] p-2.5 text-xs text-sand/85 lg:flex">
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
                className="hidden items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] py-2 text-xs font-semibold text-gold hover:border-gold lg:flex"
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle className="h-4 w-4" />
            </button>

            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              aria-label={`Call ${SHOP_PHONE_DISPLAY}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-ivory hover:border-gold/60 hover:text-gold"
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
