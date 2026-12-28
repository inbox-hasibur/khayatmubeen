export type RegionalCutId =
  | "omani-classic"
  | "omani-gov"
  | "emirati"
  | "saudi"
  | "qatari"
  | "kuwaiti-classic"
  | "kuwaiti-gov"
  | "kuwaiti-contrast"
  | "bahraini-abboodi";

export type CollarStyle =
  | "omani-round-embroidered"
  | "emirati-collarless"
  | "saudi-mandarin-double"
  | "qatari-folded-shirt"
  | "kuwaiti-mandarin"
  | "kuwaiti-shirt-collar"
  | "kuwaiti-contrast-piped"
  | "bahraini-notched";

export type CollarGapShape = "none" | "v-notch" | "sharp-box";

export type CollarButtonCount = 0 | 1 | 2;

export type LowerDrapeStyle = "classic-straight" | "emirati-flow";

export type PlacketStyle =
  | "omani-embroidered"
  | "emirati-minimal"
  | "saudi-strapped"
  | "qatari-pointed"
  | "kuwaiti-concealed"
  | "kuwaiti-exposed-buttons"
  | "bahraini-slim-buttons";

export type ButtonMaterial =
  | "pearl"
  | "matte-black"
  | "gold-rimmed"
  | "brushed-silver"
  | "hidden-snap";

export type CuffStyle =
  | "omani-embroidered"
  | "open-straight"
  | "saudi-barrel"
  | "qatari-tailored"
  | "contrast-piped";

export type PocketStyle = "side-only" | "left-chest" | "chest-plus-phone";

export type FabricWeave = "toyobo" | "poplin" | "twill" | "wool" | "linen" | "herringbone";

export interface RegionalCut {
  id: RegionalCutId;
  nameEn: string;
  nameAr: string;
  shortNameEn: string;
  shortNameAr: string;
  originEn: string;
  originAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  specRulesEn: string[];
  specRulesAr: string[];
  isGovStandard?: boolean;
  govNoteEn?: string;
  govNoteAr?: string;
  /** Base stitching + standard cut price in OMR (total varies with fabric & measurements, avg 10–15 OMR) */
  basePriceOMR: number;
  image: string;
  defaultCollar: CollarStyle;
  defaultGapShape: CollarGapShape;
  defaultCollarButtons: CollarButtonCount;
  defaultLowerDrape: LowerDrapeStyle;
  defaultPlacket: PlacketStyle;
  defaultButton: ButtonMaterial;
  defaultCuff: CuffStyle;
  defaultPocket: PocketStyle;
  defaultColor: string;
  defaultTasselColor: string;
  defaultTrimColor: string;
  defaultEmbroideryColor: string;
  hasFurakhaSide?: boolean;
  hasLongTarboosh?: boolean;
  hasChestStraps?: boolean;
  hasChevronYoke?: boolean;
  hasContrastBarTack?: boolean;
}

export const REGIONAL_CUTS: RegionalCut[] = [
  {
    id: "omani-classic",
    nameEn: "Omani Classic Dishdasha",
    nameAr: "الدشداشة العُمانية الكلاسيكية",
    shortNameEn: "Omani Classic",
    shortNameAr: "عُماني كلاسيكي",
    originEn: "Aqar, Shinas, Oman",
    originAr: "العقر، شناص، سلطنة عُمان",
    taglineEn: "Signature Furakha Tassel & Hand Embroidery",
    taglineAr: "الفراخة العُمانية والتطريز اليدوي الأصيل",
    descriptionEn:
      "Our Aqar, Shinas house signature since 1988. Collarless round neckline bordered with fine geometric Sanjaf embroidery, vertical chest placket, embroidered cuff edges, and the unmistakable right-side Omani Furakha tassel.",
    descriptionAr:
      "توقيع دار خياط مبين في العقر، شناص منذ ١٩٨٨. ياقة دائرية بدون قبة محاطة بتطريز سنجاف هندسي مع جيب صدري مطرز وفراخة عُمانية جانبية أنيقة.",
    specRulesEn: [
      "Collarless round neckline with geometric Sanjaf border",
      "Side-mounted braided Furakha tassel (right chest)",
      "Embroidered vertical placket & matching sleeve cuffs",
      "Approx. 10–14 OMR total depending on fabric & measurements",
    ],
    specRulesAr: [
      "ياقة دائرية بدون قبة مع تطريز سنجاف هندسي",
      "فراخة عُمانية مجدولة على الجهة اليمنى للصدر",
      "تطريز عمودي للصدر وأطراف أكمام متناسقة",
      "السعر التقريبي ١٠–١٤ ر.ع. حسب القماش والمقاسات",
    ],
    basePriceOMR: 7.5,
    image: "/images/style-omani.jpg",
    defaultCollar: "omani-round-embroidered",
    defaultGapShape: "none",
    defaultCollarButtons: 0,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "omani-embroidered",
    defaultButton: "pearl",
    defaultCuff: "omani-embroidered",
    defaultPocket: "side-only",
    defaultColor: "#FAF9F6",
    defaultTasselColor: "#6B1D2A",
    defaultTrimColor: "#6B1D2A",
    defaultEmbroideryColor: "#6B1D2A",
    hasFurakhaSide: true,
  },
  {
    id: "omani-gov",
    nameEn: "Omani Government Standard",
    nameAr: "الدشداشة العُمانية الرسمية (المعتمدة)",
    shortNameEn: "Omani Gov",
    shortNameAr: "عُماني رسمي",
    originEn: "Sultanate of Oman Protocol",
    originAr: "المواصفات الرسمية لسلطنة عُمان",
    taglineEn: "Ministry & Official Dress-Code Compliant",
    taglineAr: "مطابقة لمعايير الوزارات والجهات الرسمية",
    descriptionEn:
      "Tailored strictly for Omani ministries, official workplaces, and royal protocol. Crisp approved white or muted ivory shade with tonal white-on-white or hairline embroidery and regulation side Furakha tassel.",
    descriptionAr:
      "مصممة بدقة لتطابق لوائح اللباس الرسمي في الوزارات والمؤسسات الحكومية العُمانية. ألوان بيضاء أو عاجية معتمدة وتطريز رسمي هادئ مطابق للمعايير.",
    specRulesEn: [
      "Strictly approved crisp white or ivory official shades",
      "Tonal white-on-white or narrow official border stitching",
      "Exact regulation Furakha tassel length & placement",
      "Balanced relaxed drape tailored for Mussar & Khanjar",
    ],
    specRulesAr: [
      "درجات الأبيض والعاجي المعتمدة رسمياً فقط",
      "تطريز هادئ بنفس اللون أو إطار رفيع رسمي",
      "طول وموقع الفراخة مطابق للمواصفات الرسمية",
      "قصة رسمية متزنة متناسقة مع المصر والخنجر",
    ],
    isGovStandard: true,
    govNoteEn: "Compliant with Oman Ministry & Official Protocol specifications.",
    govNoteAr: "مطابقة لاشتراطات الوزارات والبروتوكول الرسمي في سلطنة عُمان.",
    basePriceOMR: 8,
    image: "/images/hero-omani.jpg",
    defaultCollar: "omani-round-embroidered",
    defaultGapShape: "none",
    defaultCollarButtons: 0,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "omani-embroidered",
    defaultButton: "hidden-snap",
    defaultCuff: "omani-embroidered",
    defaultPocket: "side-only",
    defaultColor: "#FFFFFF",
    defaultTasselColor: "#EAE6DF",
    defaultTrimColor: "#D8D2C5",
    defaultEmbroideryColor: "#CFC6B2",
    hasFurakhaSide: true,
  },
  {
    id: "emirati",
    nameEn: "Emirati Kandura",
    nameAr: "الكندورة الإماراتية",
    shortNameEn: "Emirati Kandura",
    shortNameAr: "إماراتي",
    originEn: "UAE Heritage Cut",
    originAr: "القصة الإماراتية الأصيلة",
    taglineEn: "Long Central Tarboosh & Fluid Minimalism",
    taglineAr: "الطربوش الطويل المركزي وبساطة فاخرة",
    descriptionEn:
      "Iconic UAE silhouette with a clean collarless neckline and a graceful long central braided Tarboosh tassel descending down the chest. Tailored with wide cuffless sleeves for effortless desert airflow.",
    descriptionAr:
      "الكندورة الإماراتية الأيقونية بياقة دائرية بدون قبة مع طربوش طويل مجدول يتدلى من المنتصف، وأكمام مستقيمة مفتوحة تمنح راحة مثالية.",
    specRulesEn: [
      "Collarless minimalist round neckline",
      "Long central hanging braided Tarboosh tassel",
      "Subtle tonal chest stitching & concealed snaps",
      "Straight open cuffless sleeves for breathability",
    ],
    specRulesAr: [
      "ياقة دائرية ناعمة بدون قبة",
      "طربوش مركزي طويل مجدول يتدلى على الصدر",
      "خياطة صدرية ناعمة وأزرار كبس مخفية",
      "أكمام مستقيمة واسعة بدون أساور",
    ],
    basePriceOMR: 7.5,
    image: "/images/style-emirati.jpg",
    defaultCollar: "emirati-collarless",
    defaultGapShape: "none",
    defaultCollarButtons: 0,
    defaultLowerDrape: "emirati-flow",
    defaultPlacket: "emirati-minimal",
    defaultButton: "hidden-snap",
    defaultCuff: "open-straight",
    defaultPocket: "side-only",
    defaultColor: "#D8C5A8",
    defaultTasselColor: "#E8DFCF",
    defaultTrimColor: "#C8B392",
    defaultEmbroideryColor: "#C8B392",
    hasLongTarboosh: true,
  },
  {
    id: "saudi",
    nameEn: "Saudi Royal Thobe",
    nameAr: "الثوب السعودي الملكي",
    shortNameEn: "Saudi Thobe",
    shortNameAr: "سعودي",
    originEn: "Riyadh & Jeddah Tailoring",
    originAr: "تفصيل الرياض وجدة",
    taglineEn: "Double-Snap Collar & Chest Straps",
    taglineAr: "ياقة بزرّين عموديين وأحزمة صدرية معدنية",
    descriptionEn:
      "Crisp architectural tailoring recognized across the Kingdom: structured mandarin band collar identified by two vertical snap buttons, dual horizontal chest strap tabs, and crisp buttoned barrel shirt cuffs.",
    descriptionAr:
      "تصميم معماري أنيق بياقة صينية متماسكة بكبسين عموديين، ومرد أمامي مزين بحزامين أفقيين بأزرار مربعة فاخرة مع أساور قميص أنيقة.",
    specRulesEn: [
      "Structured band collar with 2 vertical snaps (switchable to 1)",
      "Two signature horizontal chest strap tabs with metal studs",
      "Crisp buttoned barrel shirt cuffs (cufflink compatible)",
      "Structured left chest pocket & sharp shoulder seams",
    ],
    specRulesAr: [
      "ياقة متماسكة بزرّين عموديين (مع خيار زر واحد)",
      "حزامان أفقيان على الصدر بأزرار معدنية مربعة",
      "أساور أكمام رسمية قابلة للأزرار المعدنية",
      "جيب صدري أيسر متقن وقصة جانبية مستقيمة",
    ],
    basePriceOMR: 8.5,
    image: "/images/style-saudi.jpg",
    defaultCollar: "saudi-mandarin-double",
    defaultGapShape: "none",
    defaultCollarButtons: 2,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "saudi-strapped",
    defaultButton: "brushed-silver",
    defaultCuff: "saudi-barrel",
    defaultPocket: "left-chest",
    defaultColor: "#FFFFFF",
    defaultTasselColor: "#FFFFFF",
    defaultTrimColor: "#9BA0A6",
    defaultEmbroideryColor: "#E5E7EB",
    hasChestStraps: true,
  },
  {
    id: "qatari",
    nameEn: "Qatari Executive Thobe",
    nameAr: "الثوب القطري الفاخر",
    shortNameEn: "Qatari Thobe",
    shortNameAr: "قطري",
    originEn: "Doha Signature Silhouette",
    originAr: "تصميم الدوحة الراقي",
    taglineEn: "Tall Stiff Folded Collar & Pointed Placket",
    taglineAr: "ياقة مطوية رسمية ومرد طويل مدبب الطرف",
    descriptionEn:
      "Distinguished by its crisp, tall folded pointed shirt collar and long concealed covered placket ending in a sharp triangular tip. Favored by diplomats and executives for its unmistakable poised drape.",
    descriptionAr:
      "يتميز بياقة قميص مطوية متماسكة ومرد أمامي طويل مخفي ينتهي بطرف مثلث حاد. خيار الدبلوماسيين ورجال الأعمال لإطلالة رسمية مهيبة.",
    specRulesEn: [
      "Tall stiff folded pointed shirt collar",
      "Long concealed placket terminating in a crisp point",
      "Tailored square-corner shirt cuffs (cufflink ready)",
      "Single collar button closure & left chest pocket",
    ],
    specRulesAr: [
      "ياقة قميص مطوية متماسكة وحادة الزوايا",
      "مرد طويل مخفي ينتهي بطرف مثلثي أنيق",
      "أساور مفصلة جاهزة لأزرار الكم الفاخرة",
      "إغلاق زر واحد بالياقة وجيب صدري أنيق",
    ],
    basePriceOMR: 8.5,
    image: "/images/style-qatari.jpg",
    defaultCollar: "qatari-folded-shirt",
    defaultGapShape: "none",
    defaultCollarButtons: 1,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "qatari-pointed",
    defaultButton: "pearl",
    defaultCuff: "qatari-tailored",
    defaultPocket: "left-chest",
    defaultColor: "#FFFFFF",
    defaultTasselColor: "#FFFFFF",
    defaultTrimColor: "#D1D5DB",
    defaultEmbroideryColor: "#E5E7EB",
  },
  {
    id: "kuwaiti-classic",
    nameEn: "Kuwaiti Classic Dishdasha",
    nameAr: "الدشداشة الكويتية الكلاسيكية",
    shortNameEn: "Kuwaiti Classic",
    shortNameAr: "كويتي كلاسيكي",
    originEn: "Kuwait Heritage Cut",
    originAr: "التفصيل الكويتي التقليدي",
    taglineEn: "Wide Concealed Placket & Effortless Straight Fit",
    taglineAr: "ياقة ناعمة ومرد عريض مخفي وقصة مريحة",
    descriptionEn:
      "Refined understated Gulf tailoring with a flat solid mandarin collar (1-button identifier), wide concealed central placket, left chest pocket, and straight open sleeves cut for supreme daily elegance.",
    descriptionAr:
      "أناقة خليجية هادئة بياقة صينية مسطحة بزر واحد ومرد أمامي عريض مخفي وأكمام مستقيمة مفتوحة، مثالية للاستخدام اليومي والمناسبات الرسمية.",
    specRulesEn: [
      "Flat solid mandarin band collar (1 or 2 buttons selectable)",
      "Wide clean concealed central placket",
      "Classic left chest pocket with rounded lower corners",
      "Wide straight open cuffless sleeves",
    ],
    specRulesAr: [
      "ياقة صينية مسطحة (زر واحد أو زرّين حسب الطلب)",
      "مرد أمامي عريض مخفي",
      "جيب صدري أيسر بزوايا سفلية دائرية",
      "أكمام مستقيمة واسعة بدون أساور",
    ],
    basePriceOMR: 7.5,
    image: "/images/style-kuwaiti.jpg",
    defaultCollar: "kuwaiti-mandarin",
    defaultGapShape: "none",
    defaultCollarButtons: 1,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "kuwaiti-concealed",
    defaultButton: "matte-black",
    defaultCuff: "open-straight",
    defaultPocket: "left-chest",
    defaultColor: "#B8AA98",
    defaultTasselColor: "#B8AA98",
    defaultTrimColor: "#9E8F7E",
    defaultEmbroideryColor: "#9E8F7E",
  },
  {
    id: "kuwaiti-gov",
    nameEn: "Kuwaiti Government Standard",
    nameAr: "الدشداشة الكويتية الرسمية (ياقة قميص)",
    shortNameEn: "Kuwaiti Gov",
    shortNameAr: "كويتي رسمي",
    originEn: "Kuwait Official Protocol",
    originAr: "المواصفات الكويتية الرسمية",
    taglineEn: "Structured Shirt-Style Collar & Crisp Cuffs",
    taglineAr: "ياقة قميص رسمية متماسكة وأساور أنيقة",
    descriptionEn:
      "Built for formal Kuwaiti government and executive dress standards where the defining identifier is a structured shirt-style folded collar paired with a wide concealed placket and sharp tailored cuffs.",
    descriptionAr:
      "مصممة وفق المعايير الكويتية الرسمية حيث تتميز بياقة قميص مطوية متماسكة ومرد أمامي عريض مخفي مع أساور قميص أنيقة.",
    isGovStandard: true,
    govNoteEn: "Features the official Kuwaiti shirt-style folded collar specification.",
    govNoteAr: "تعتمد ياقة القميص الرسمية المطابقة للذوق الكويتي الحكومي.",
    specRulesEn: [
      "Official structured shirt-style collar (Kuwaiti formal rule)",
      "Wide concealed central placket with crisp pressing",
      "1-button or 2-button neck closure selectable in Studio",
      "Tailored shirt cuffs or open sleeve option",
    ],
    specRulesAr: [
      "ياقة قميص مطوية متماسكة مطابقة للمعيار الكويتي الرسمي",
      "مرد أمامي عريض مخفي بمكواة دقيقة",
      "خيار زر واحد أو زرّين بالياقة في الاستوديو",
      "أساور قميص مفصلة أو أكمام مستقيمة",
    ],
    basePriceOMR: 8.5,
    image: "/images/style-kuwaiti.jpg",
    defaultCollar: "kuwaiti-shirt-collar",
    defaultGapShape: "none",
    defaultCollarButtons: 1,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "kuwaiti-concealed",
    defaultButton: "pearl",
    defaultCuff: "qatari-tailored",
    defaultPocket: "left-chest",
    defaultColor: "#FFFFFF",
    defaultTasselColor: "#FFFFFF",
    defaultTrimColor: "#D1D5DB",
    defaultEmbroideryColor: "#E5E7EB",
  },
  {
    id: "kuwaiti-contrast",
    nameEn: "Kuwaiti Contrast Trim Edition",
    nameAr: "الدشداشة الكويتية بحواف متباينة",
    shortNameEn: "Kuwaiti Contrast",
    shortNameAr: "كويتي عصري",
    originEn: "Contemporary Kuwaiti Cut",
    originAr: "التصميم الكويتي العصري",
    taglineEn: "Piped Collar, Exposed Buttons & Bar-Tack",
    taglineAr: "تحديد ياقة متباين وأزرار ظاهرة وشريط سفلي",
    descriptionEn:
      "Modern interpretation featuring precision matte contrast piping along the collar top edge and shirt cuffs, exposed tonal/contrast center buttons (1 collar + 3 chest), and a horizontal bar-tack finishing the placket.",
    descriptionAr:
      "لمسة عصرية دقيقة تتميز بحواف متباينة على أعلى الياقة والأساور مع أزرار ظاهرة أنيقة (زر بالياقة و٣ على الصدر) وشريط عرضي مميز أسفل المرد.",
    specRulesEn: [
      "Mandarin collar with crisp contrast top-edge piping",
      "Exposed buttons (1 collar + 3 placket) in matching finish",
      "Signature horizontal contrast bar-tack at placket end",
      "Contrast-piped buttoned shirt cuffs",
    ],
    specRulesAr: [
      "ياقة صينية بإطار علوي متباين دقيق",
      "أزرار ظاهرة متناسقة (١ بالياقة + ٣ بالصدر)",
      "شريط عرضي متباين في نهاية المرد الأمامي",
      "أساور قميص بأزرار وحواف متباينة",
    ],
    basePriceOMR: 9,
    image: "/images/style-kuwaiti-contrast.jpg",
    defaultCollar: "kuwaiti-contrast-piped",
    defaultGapShape: "none",
    defaultCollarButtons: 1,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "kuwaiti-exposed-buttons",
    defaultButton: "matte-black",
    defaultCuff: "contrast-piped",
    defaultPocket: "side-only",
    defaultColor: "#FFFFFF",
    defaultTasselColor: "#1A1A1A",
    defaultTrimColor: "#1A1A1A",
    defaultEmbroideryColor: "#1A1A1A",
    hasContrastBarTack: true,
  },
  {
    id: "bahraini-abboodi",
    nameEn: "Abboodi / Bahraini Heritage Thobe",
    nameAr: "الثوب البحريني (عبودي)",
    shortNameEn: "Abboodi / Bahraini",
    shortNameAr: "عبودي / بحريني",
    originEn: "Manama Classic Cut",
    originAr: "التفصيل البحريني الأصيل",
    taglineEn: "Open Collar Gap (V-Shape or Sharp Box) & Chevron Yoke",
    taglineAr: "فتحة ياقة أمامية (V أو مربعة) وخياطة صدرية",
    descriptionEn:
      "The defining trait of the Abboodi / Bahraini thobe is the crisp open gap centered at the front of the stand collar—tailored either as a delicate V-notch or a sharp square box opening. Customers can pair this iconic collar with simple open or cuffed sleeves and optional Emirati-style flowing lower drape.",
    descriptionAr:
      "الميزة الأساسية لثوب عبودي البحريني هي الفتحة المفتوحة في منتصف الياقة الواقفة (فراغ أمامي على شكل حرف V أو شكل مربع حاد). ويمكن دمجه مع أكمام مفتوحة أو أساور ومع قصة سفلية انسيابية.",
    specRulesEn: [
      "Defining open center collar gap: choose V-Shape or Sharp Box",
      "Subtle tonal chevron V-yoke stitching across upper chest",
      "Three minimal small buttons down slim concealed placket",
      "Pair with simple open/cuffed sleeves & optional Emirati flow",
    ],
    specRulesAr: [
      "فتحة الياقة الأمامية المميزة: اختيار شكل V أو مربع حاد",
      "خياطة صدرية ناعمة على شكل حرف V",
      "٣ أزرار صغيرة أنيقة على مرد رفيع",
      "إمكانية دمجها مع أكمام مفتوحة أو أساور وقصة انسيابية",
    ],
    basePriceOMR: 7,
    image: "/images/style-bahraini.jpg",
    defaultCollar: "bahraini-notched",
    defaultGapShape: "v-notch",
    defaultCollarButtons: 0,
    defaultLowerDrape: "classic-straight",
    defaultPlacket: "bahraini-slim-buttons",
    defaultButton: "pearl",
    defaultCuff: "open-straight",
    defaultPocket: "side-only",
    defaultColor: "#F6F2E8",
    defaultTasselColor: "#F6F2E8",
    defaultTrimColor: "#DED6C5",
    defaultEmbroideryColor: "#DED6C5",
    hasChevronYoke: true,
  },
];

export interface FabricOption {
  id: string;
  nameEn: string;
  nameAr: string;
  originEn: string;
  originAr: string;
  originKey: "Japan" | "Switzerland" | "Italy" | "Oman" | "UK";
  season: "summer" | "winter" | "all-season";
  gsm: number;
  compositionEn: string;
  compositionAr: string;
  weave: FabricWeave;
  descriptionEn: string;
  descriptionAr: string;
  priceDeltaOMR: number;
  roughness: number;
  metalness: number;
  sheen: number;
  bumpScale: number;
  sampleImage: string;
  swatches: { nameEn: string; nameAr: string; hex: string }[];
  badgeEn?: string;
  badgeAr?: string;
}

export const FABRICS: FabricOption[] = [
  {
    id: "japanese-zenith-twill",
    nameEn: "Everyday Zenith Matte Cotton",
    nameAr: "زينيث الياباني المات (اقتصادي يومي)",
    originEn: "Tokyo, Japan",
    originAr: "طوكيو، اليابان",
    originKey: "Japan",
    season: "all-season",
    gsm: 165,
    compositionEn: "100% Anti-Static Micro Twill",
    compositionAr: "١٠٠٪ تويل دقيق مضاد للكهرباء الساكنة",
    weave: "twill",
    descriptionEn:
      "Our best-value everyday fabric (total ~8.5–10 OMR). Zero static cling, wrinkle-resistant matte sheen, and balanced all-year weight.",
    descriptionAr:
      "خيار يومي اقتصادي ممتاز (إجمالي تقريبي ٨.٥–١٠ ر.ع.). ثبات مثالي ومقاومة للتجعد طوال العام.",
    priceDeltaOMR: 1.5,
    roughness: 0.64,
    metalness: 0.02,
    sheen: 0.28,
    bumpScale: 0.028,
    sampleImage: "/images/fabric-zenith-twill.jpg",
    badgeEn: "Value Pick",
    badgeAr: "الأكثر توفيراً",
    swatches: [
      { nameEn: "Crisp Snow", nameAr: "أبيض ثلجي", hex: "#F9F9F9" },
      { nameEn: "Desert Linen", nameAr: "بيج صحراوي", hex: "#D6C9B4" },
      { nameEn: "Pearl Grey", nameAr: "رمادي لؤلؤي", hex: "#C2C6C9" },
      { nameEn: "Mocha Shadow", nameAr: "موكا داكن", hex: "#544A42" },
    ],
  },
  {
    id: "toyobo-super-white",
    nameEn: "Japanese Toyobo Royal Silk-Touch",
    nameAr: "تويوبو الياباني الملكي (لمسة حريرية)",
    originEn: "Osaka, Japan",
    originAr: "أوساكا، اليابان",
    originKey: "Japan",
    season: "summer",
    gsm: 135,
    compositionEn: "100% High-Twist Japanese Polyester Cotton",
    compositionAr: "١٠٠٪ قطن ياباني عالي الالتواء مضاد للتجعد",
    weave: "toyobo",
    descriptionEn:
      "Our Shinas customer favorite (total ~11–13 OMR). Featherlight cool-touch drape, exceptional opacity, and breathable comfort in 45°C summer heat.",
    descriptionAr:
      "المفضل لدى عملائنا في شناص (إجمالي تقريبي ١١–١٣ ر.ع.). خفة فائقة وبرودة عند اللمس ومقاومة للتجعد.",
    priceDeltaOMR: 3.5,
    roughness: 0.56,
    metalness: 0.04,
    sheen: 0.42,
    bumpScale: 0.018,
    sampleImage: "/images/fabric-toyobo.jpg",
    badgeEn: "Best Seller",
    badgeAr: "الأكثر طلباً",
    swatches: [
      { nameEn: "Pure Official White", nameAr: "أبيض رسمي نقي", hex: "#FFFFFF" },
      { nameEn: "Warm Pearl Ivory", nameAr: "عاجي لؤلؤي", hex: "#F7F4EC" },
      { nameEn: "Soft Cream", nameAr: "كريمي ناعم", hex: "#EDE5D4" },
      { nameEn: "Cool Platinum", nameAr: "بلاتيني بارد", hex: "#DDE1E4" },
    ],
  },
  {
    id: "omani-summer-linen",
    nameEn: "Batinah Breathable Summer Linen",
    nameAr: "كتان الباطنة الصيفي المسامي",
    originEn: "Curated for Aqar, Shinas, Oman",
    originAr: "مختار خصيصاً لالعقر، شناص، عُمان",
    originKey: "Oman",
    season: "summer",
    gsm: 155,
    compositionEn: "65% Belgian Linen, 35% Fine Cotton",
    compositionAr: "٦٥٪ كتان بلجيكي، ٣٥٪ قطن ناعم",
    weave: "linen",
    descriptionEn:
      "Organic slub weave engineered for coastal humidity in Shinas. Softens beautifully after every wash while maintaining a refined tailored drape.",
    descriptionAr:
      "نسيج طبيعي مسامي مصمم لرطوبة السواحل في شناص، يزداد نعومة وأناقة مع كل استخدام.",
    priceDeltaOMR: 4.5,
    roughness: 0.88,
    metalness: 0.0,
    sheen: 0.12,
    bumpScale: 0.052,
    sampleImage: "/images/fabric-batinah-linen.jpg",
    swatches: [
      { nameEn: "Omani Dune", nameAr: "كثبان عُمانية", hex: "#CBB89D" },
      { nameEn: "Raw Flax", nameAr: "كتان طبيعي", hex: "#E5DEC9" },
      { nameEn: "Deep Sage", nameAr: "أخضر هادئ", hex: "#6F786B" },
      { nameEn: "Burgundy Clay", nameAr: "عنابي طيني", hex: "#5C2B32" },
    ],
  },
  {
    id: "swiss-alumo-poplin",
    nameEn: "Swiss Cotton Poplin 120/2",
    nameAr: "قطن سويسري بوبلين ١٢٠/٢",
    originEn: "St. Gallen, Switzerland",
    originAr: "سانت غالن، سويسرا",
    originKey: "Switzerland",
    season: "all-season",
    gsm: 145,
    compositionEn: "100% Extra-Long Staple Swiss Cotton",
    compositionAr: "١٠٠٪ قطن سويسري فائق الطول",
    weave: "poplin",
    descriptionEn:
      "Woven from ultra-fine two-ply yarns for a luminous crisp surface favored for weddings, Eid prayers, and formal occasions (~13–15 OMR total).",
    descriptionAr:
      "منسوج بخيوط مزدوجة فائقة النعومة مخصصة للأعياد والمناسبات الرسمية والأعراس (إجمالي تقريبي ١٣–١٥ ر.ع.).",
    priceDeltaOMR: 5.5,
    roughness: 0.48,
    metalness: 0.05,
    sheen: 0.55,
    bumpScale: 0.022,
    sampleImage: "/images/fabric-swiss-poplin.jpg",
    badgeEn: "Eid & Weddings",
    badgeAr: "للأعياد والأعراس",
    swatches: [
      { nameEn: "Optical Ivory", nameAr: "أبيض عاجي", hex: "#FAF9F5" },
      { nameEn: "Desert Sand", nameAr: "رملي صحراوي", hex: "#D8C5A8" },
      { nameEn: "Alabaster Mist", nameAr: "ضبابي فاتح", hex: "#EAE6E0" },
      { nameEn: "Slate Sky", nameAr: "رمادي سماوي", hex: "#8B95A1" },
    ],
  },
  {
    id: "uk-herringbone-luxe",
    nameEn: "British Executive Herringbone",
    nameAr: "هيرنغ بون بريطاني رسمي",
    originEn: "Huddersfield, UK",
    originAr: "هادرسفيلد، بريطانيا",
    originKey: "UK",
    season: "winter",
    gsm: 240,
    compositionEn: "60% Fine Wool, 40% Combed Viscose",
    compositionAr: "٦٠٪ صوف ناعم، ٤٠٪ فيسكوز ممشط",
    weave: "herringbone",
    descriptionEn:
      "Distinctive micro-herringbone texture visible under close inspection. Combines crisp English suiting structure with fluid GCC drape.",
    descriptionAr:
      "نقشة هيرنغ بون دقيقة تبرز عند الفحص القريب، تجمع بين متانة البدلات البريطانية وانسيابية الثوب الخليجي.",
    priceDeltaOMR: 7.5,
    roughness: 0.74,
    metalness: 0.03,
    sheen: 0.25,
    bumpScale: 0.038,
    sampleImage: "/images/fabric-uk-herringbone.jpg",
    swatches: [
      { nameEn: "Warm Taupe", nameAr: "رمادي دافئ", hex: "#9E9386" },
      { nameEn: "Graphite", nameAr: "غرافيت", hex: "#3D4044" },
      { nameEn: "Deep Camel", nameAr: "جملي داكن", hex: "#8B6F4E" },
      { nameEn: "Storm Blue", nameAr: "أزرق عاصف", hex: "#334155" },
    ],
  },
  {
    id: "italian-super-wool",
    nameEn: "Italian Winter Merino Twill",
    nameAr: "صوف ميرينو إيطالي شتوي فاخر",
    originEn: "Biella, Italy",
    originAr: "بييلا، إيطاليا",
    originKey: "Italy",
    season: "winter",
    gsm: 265,
    compositionEn: "80% Merino Wool, 20% Cashmere Finish",
    compositionAr: "٨٠٪ صوف ميرينو، ٢٠٪ لمسة كشمير",
    weave: "wool",
    descriptionEn:
      "Our finest luxury winter fabric (~17–20 OMR total). Deep matte wool handfeel with subtle diagonal twill elegance and natural warmth.",
    descriptionAr:
      "أفخر أقمشة الشتاء لدينا (إجمالي تقريبي ١٧–٢٠ ر.ع.). ملمس صوفي ناعم ودافئ بخياطة مائلة أنيقة.",
    priceDeltaOMR: 9.5,
    roughness: 0.86,
    metalness: 0.02,
    sheen: 0.18,
    bumpScale: 0.045,
    sampleImage: "/images/fabric-italian-wool.jpg",
    badgeEn: "Premium Max",
    badgeAr: "إصدار فاخر",
    swatches: [
      { nameEn: "Royal Charcoal", nameAr: "فحمي ملكي", hex: "#2D3033" },
      { nameEn: "Espresso Taupe", nameAr: "ترابي داكن", hex: "#5C5047" },
      { nameEn: "Olive Heritage", nameAr: "زيتوني تراثي", hex: "#4D5543" },
      { nameEn: "Midnight Navy", nameAr: "كحلي ليلي", hex: "#1F2937" },
      { nameEn: "Warm Stone", nameAr: "حجري دافئ", hex: "#B8AA98" },
    ],
  },
];

export interface ProductItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: "omani" | "emirati" | "saudi" | "qatari" | "kuwaiti" | "bahraini" | "kids";
  cutId?: RegionalCutId;
  fabricId?: string;
  priceOMR: number;
  compareAtOMR?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage?: string;
  badgeEn?: string;
  badgeAr?: string;
  descriptionEn: string;
  descriptionAr: string;
  sizes: string[];
  colorNameEn: string;
  colorNameAr: string;
  colorHex: string;
}

export const PRODUCTS: ProductItem[] = [
  // OMANI (4 distinct designs & colors)
  {
    id: "prod-omani-royal-white",
    nameEn: "Shinas Signature Omani Dishdasha",
    nameAr: "دشداشة شناص العُمانية الفاخرة",
    category: "omani",
    cutId: "omani-classic",
    fabricId: "toyobo-super-white",
    priceOMR: 11,
    compareAtOMR: 13.5,
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/style-omani.jpg",
    secondaryImage: "/images/hero-omani.jpg",
    badgeEn: "Heritage Icon",
    badgeAr: "أيقونة التراث",
    descriptionEn:
      "Hand-embroidered neckline and vertical placket with burgundy Furakha tassel. Breathable Japanese Toyobo fabric (varies by fabric & measurements).",
    descriptionAr:
      "ياقة مطرزة يدوياً مع فراخة عُمانية عنابية وقماش تويوبو الياباني المريح (السعر يتفاوت حسب القماش والمقاس).",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Ivory & Burgundy",
    colorNameAr: "عاجي مع عنابي",
    colorHex: "#FAF9F6",
  },
  {
    id: "prod-omani-gov-white",
    nameEn: "Omani Official Protocol Dishdasha",
    nameAr: "دشداشة عُمانية رسمية معتمدة",
    category: "omani",
    cutId: "omani-gov",
    fabricId: "swiss-alumo-poplin",
    priceOMR: 13.5,
    rating: 5.0,
    reviewsCount: 94,
    image: "/images/hero-omani.jpg",
    badgeEn: "Gov Standard",
    badgeAr: "رسمي معتمد",
    descriptionEn:
      "Approved pure white and ivory shade with restrained tonal embroidery and regulation Furakha tassel length.",
    descriptionAr:
      "مطابقة لمواصفات الوزارات والبروتوكول الرسمي مع تطريز هادئ وفراخة قياسية.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Pure Official White",
    colorNameAr: "أبيض رسمي نقي",
    colorHex: "#FFFFFF",
  },
  {
    id: "prod-omani-olive-gold",
    nameEn: "Olive Heritage Omani Dishdasha",
    nameAr: "دشداشة عُمانية زيتونية بتطريز ذهبي",
    category: "omani",
    cutId: "omani-classic",
    fabricId: "italian-super-wool",
    priceOMR: 14.5,
    rating: 4.9,
    reviewsCount: 68,
    image: "/images/prod-omani-emerald.jpg",
    badgeEn: "Winter Luxe",
    badgeAr: "شتوي فاخر",
    descriptionEn:
      "Deep olive winter drape accented with antique gold geometric Sanjaf neckline embroidery and matching braided Furakha tassel.",
    descriptionAr:
      "لون زيتوني دافئ مع تطريز سنجاف ذهبي عتيق وفراخة متناسقة مثالي لأمسيات الشتاء.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Heritage Olive",
    colorNameAr: "زيتوني تراثي",
    colorHex: "#4D5543",
  },
  {
    id: "prod-omani-slate-blue",
    nameEn: "Slate Blue Summer Omani Dishdasha",
    nameAr: "دشداشة عُمانية صيفية زرقاء هادئة",
    category: "omani",
    cutId: "omani-classic",
    fabricId: "omani-summer-linen",
    priceOMR: 12,
    rating: 4.8,
    reviewsCount: 52,
    image: "/images/prod-omani-slate.jpg",
    badgeEn: "New Shade",
    badgeAr: "لون جديد",
    descriptionEn:
      "Cool slate-blue breathable weave highlighted with crisp silver-white Sanjaf border stitching and side Furakha.",
    descriptionAr:
      "نسيج مسامي بلون أزرق أردوازي مع تطريز أبيض فضي أنيق على الياقة والأكمام.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Cool Slate",
    colorNameAr: "أزرق هادئ",
    colorHex: "#6E7F91",
  },

  // EMIRATI (3 distinct designs & colors)
  {
    id: "prod-emirati-dune",
    nameEn: "Desert Sand Emirati Kandura",
    nameAr: "كندورة إماراتية رملية فاخرة",
    category: "emirati",
    cutId: "emirati",
    fabricId: "swiss-alumo-poplin",
    priceOMR: 13,
    rating: 4.9,
    reviewsCount: 89,
    image: "/images/style-emirati.jpg",
    badgeEn: "GCC Best Seller",
    badgeAr: "الأكثر مبيعاً",
    descriptionEn:
      "Refined warm sand Emirati Kandura with a flowing central braided Tarboosh tassel and wide cuffless sleeves.",
    descriptionAr:
      "كندورة إماراتية بلون الرمل الدافئ مع طربوش مركزي طويل وأكمام مستقيمة ناعمة.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Desert Sand",
    colorNameAr: "رملي صحراوي",
    colorHex: "#D8C5A8",
  },
  {
    id: "prod-emirati-charcoal",
    nameEn: "Royal Charcoal Emirati Kandura",
    nameAr: "كندورة إماراتية فحمية شتوية",
    category: "emirati",
    cutId: "emirati",
    fabricId: "uk-herringbone-luxe",
    priceOMR: 15,
    rating: 4.9,
    reviewsCount: 74,
    image: "/images/prod-emirati-charcoal.jpg",
    badgeEn: "Winter Edition",
    badgeAr: "إصدار الشتاء",
    descriptionEn:
      "Deep matte charcoal winter Kandura with tonal chevron chest stitching, concealed snaps, and long charcoal Tarboosh.",
    descriptionAr:
      "كندورة إماراتية شتوية بلون فحمي ملكي مع خياطة صدرية متناسقة وطربوش طويل.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Royal Charcoal",
    colorNameAr: "فحمي ملكي",
    colorHex: "#3D4044",
  },
  {
    id: "prod-emirati-peacock",
    nameEn: "Aqua Peacock Winter Kandura",
    nameAr: "كندورة إماراتية بلون الطاووس الفاخر",
    category: "emirati",
    cutId: "emirati",
    fabricId: "italian-super-wool",
    priceOMR: 16.5,
    rating: 5.0,
    reviewsCount: 47,
    image: "/images/prod-emirati-peacock.jpg",
    badgeEn: "Signature Drop",
    badgeAr: "إصدار مميز",
    descriptionEn:
      "Rich teal-peacock winter drape with braided silk central Tarboosh tassel and ultra-smooth cuffless tailoring.",
    descriptionAr:
      "قصة إماراتية شتوية بلون التركواز العميق مع طربوش حريري مجدول وتفصيل ناعم.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Aqua Peacock",
    colorNameAr: "أزرق طاووسي",
    colorHex: "#1E5968",
  },

  // SAUDI (3 distinct designs & colors)
  {
    id: "prod-saudi-executive",
    nameEn: "Riyadh Double-Snap Saudi Thobe",
    nameAr: "ثوب سعودي رسمي بزرّين",
    category: "saudi",
    cutId: "saudi",
    fabricId: "toyobo-super-white",
    priceOMR: 12,
    rating: 4.8,
    reviewsCount: 76,
    image: "/images/style-saudi.jpg",
    descriptionEn:
      "Structured mandarin collar, double vertical snaps, dual horizontal chest strap tabs, and crisp buttoned cuffs.",
    descriptionAr:
      "ياقة متماسكة بكبسين عموديين وحزامي صدر بأزرار مربعة وأساور رسمية.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Pure White",
    colorNameAr: "أبيض نقي",
    colorHex: "#FFFFFF",
  },
  {
    id: "prod-saudi-navy",
    nameEn: "Midnight Navy Winter Saudi Thobe",
    nameAr: "ثوب سعودي كحلي ليلي شتوي",
    category: "saudi",
    cutId: "saudi",
    fabricId: "italian-super-wool",
    priceOMR: 15.5,
    rating: 4.9,
    reviewsCount: 64,
    image: "/images/prod-saudi-navy.jpg",
    badgeEn: "Executive Pick",
    badgeAr: "اختيار النخبة",
    descriptionEn:
      "Deep midnight navy wool-blend Saudi cut with matte silver square studs on dual chest strap tabs and double-snap band collar.",
    descriptionAr:
      "ثوب سعودي شتوي كحلي مع أزرار فضية مربعة على أحزمة الصدر وياقة بزرّين عموديين.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Midnight Navy",
    colorNameAr: "كحلي ليلي",
    colorHex: "#1F2937",
  },
  {
    id: "prod-saudi-sage-gold",
    nameEn: "Sage Forest Saudi Gold-Snap Thobe",
    nameAr: "ثوب سعودي أخضر بأزرار ذهبية",
    category: "saudi",
    cutId: "saudi",
    fabricId: "uk-herringbone-luxe",
    priceOMR: 16,
    rating: 5.0,
    reviewsCount: 39,
    image: "/images/prod-saudi-green.jpg",
    badgeEn: "Winter Special",
    badgeAr: "إصدار شتوي",
    descriptionEn:
      "Refined forest-sage Saudi Thobe elevated with brushed-gold vertical collar snaps and matching square chest tab studs.",
    descriptionAr:
      "ثوب سعودي بلون أخضر غابي مع كبسات ذهبية مطفية بالياقة وأحزمة الصدر.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Forest Sage",
    colorNameAr: "أخضر غابي",
    colorHex: "#445142",
  },

  // QATARI (3 distinct designs & colors)
  {
    id: "prod-qatari-diplomat",
    nameEn: "Doha Stiff-Collar Qatari Thobe",
    nameAr: "ثوب قطري بياقة مطوية رسمية",
    category: "qatari",
    cutId: "qatari",
    fabricId: "swiss-alumo-poplin",
    priceOMR: 14,
    rating: 5.0,
    reviewsCount: 63,
    image: "/images/style-qatari.jpg",
    badgeEn: "Official Cut",
    badgeAr: "قصة رسمية",
    descriptionEn:
      "Tall folded pointed shirt collar with a sharp triangular concealed placket end crafted in luminous Swiss Cotton.",
    descriptionAr:
      "ياقة مطوية حادة ومرد طويل مخفي بطرف مثلثي من القطن السويسري الفاخر.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Crisp White",
    colorNameAr: "أبيض ناصع",
    colorHex: "#FFFFFF",
  },
  {
    id: "prod-qatari-espresso",
    nameEn: "Espresso Taupe Winter Qatari Thobe",
    nameAr: "ثوب قطري شتوي ترابي داكن",
    category: "qatari",
    cutId: "qatari",
    fabricId: "italian-super-wool",
    priceOMR: 17.5,
    rating: 4.9,
    reviewsCount: 51,
    image: "/images/prod-qatari-sand.jpg",
    badgeEn: "Merino Wool",
    badgeAr: "صوف ميرينو",
    descriptionEn:
      "Warm espresso-taupe Biella wool Qatari cut featuring crisp pointed shirt collar, concealed placket tip, and cufflink-ready cuffs.",
    descriptionAr:
      "ثوب قطري من صوف الميرينو بلون ترابي داكن وياقة قميص متماسكة.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Espresso Taupe",
    colorNameAr: "ترابي داكن",
    colorHex: "#6B5B4E",
  },
  {
    id: "prod-qatari-royal-blue",
    nameEn: "Royal Blue Qatari Executive Thobe",
    nameAr: "ثوب قطري أزرق ملكي",
    category: "qatari",
    cutId: "qatari",
    fabricId: "uk-herringbone-luxe",
    priceOMR: 15,
    rating: 4.9,
    reviewsCount: 44,
    image: "/images/prod-qatari-blue.jpg",
    badgeEn: "Royal Edition",
    badgeAr: "الإصدار الملكي",
    descriptionEn:
      "Tailored royal-blue executive drape with tall stiff folded shirt collar, neat left pocket, and sharp concealed placket.",
    descriptionAr:
      "لون أزرق ملكي راقي بياقة مطوية رسمية وجيب صدري متقن.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Royal Blue",
    colorNameAr: "أزرق ملكي",
    colorHex: "#2A4066",
  },

  // KUWAITI (4 distinct designs & colors)
  {
    id: "prod-kuwaiti-winter-taupe",
    nameEn: "Winter Luxe Kuwaiti Thobe — Taupe",
    nameAr: "دشداشة كويتية شتوية — ترابي",
    category: "kuwaiti",
    cutId: "kuwaiti-classic",
    fabricId: "italian-super-wool",
    priceOMR: 18,
    compareAtOMR: 20,
    rating: 4.9,
    reviewsCount: 54,
    image: "/images/style-kuwaiti.jpg",
    badgeEn: "Winter Wool",
    badgeAr: "صوف شتوي",
    descriptionEn:
      "Tailored from Biella Italian Merino wool blend with a flat solid mandarin collar and relaxed wide straight sleeves.",
    descriptionAr:
      "من صوف الميرينو الإيطالي الدافئ بياقة مسطحة وأكمام واسعة مريحة.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Warm Taupe",
    colorNameAr: "ترابي دافئ",
    colorHex: "#B8AA98",
  },
  {
    id: "prod-kuwaiti-contrast-piped",
    nameEn: "Kuwaiti Contrast Trim Edition",
    nameAr: "دشداشة كويتية بإطار أسود عصري",
    category: "kuwaiti",
    cutId: "kuwaiti-contrast",
    fabricId: "japanese-zenith-twill",
    priceOMR: 10.5,
    rating: 4.9,
    reviewsCount: 48,
    image: "/images/style-kuwaiti-contrast.jpg",
    badgeEn: "New Arrival",
    badgeAr: "وصل حديثاً",
    descriptionEn:
      "Precision matte-black collar piping, exposed center buttons, horizontal bar-tack detail, and matching piped cuffs.",
    descriptionAr:
      "تحديد أسود دقيق على الياقة والأساور مع أزرار ظاهرة وشريط عرضي مميز.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "White / Onyx Trim",
    colorNameAr: "أبيض مع إطار أسود",
    colorHex: "#FFFFFF",
  },
  {
    id: "prod-kuwaiti-emerald",
    nameEn: "Emerald Forest Kuwaiti Thobe",
    nameAr: "دشداشة كويتية خضراء زمردية",
    category: "kuwaiti",
    cutId: "kuwaiti-classic",
    fabricId: "uk-herringbone-luxe",
    priceOMR: 14.5,
    rating: 5.0,
    reviewsCount: 36,
    image: "/images/prod-kuwaiti-green.jpg",
    badgeEn: "Trending",
    badgeAr: "رائج الآن",
    descriptionEn:
      "Rich emerald winter Kuwaiti silhouette featuring a clean single-button mandarin collar, wide concealed placket, and tailored cuffs.",
    descriptionAr:
      "قصة كويتية شتوية بلون أخضر زمردي فاخر بياقة بزر واحد ومرد عريض مخفي.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Emerald Forest",
    colorNameAr: "أخضر زمردي",
    colorHex: "#204037",
  },
  {
    id: "prod-kuwaiti-gov-striped",
    nameEn: "Kuwaiti Official Pinstriped Thobe",
    nameAr: "دشداشة كويتية رسمية مقلّمة (ياقة قميص)",
    category: "kuwaiti",
    cutId: "kuwaiti-gov",
    fabricId: "uk-herringbone-luxe",
    priceOMR: 15.5,
    rating: 4.9,
    reviewsCount: 41,
    image: "/images/prod-kuwaiti-striped.jpg",
    badgeEn: "Gov Shirt Collar",
    badgeAr: "ياقة قميص رسمية",
    descriptionEn:
      "Platinum-grey subtle pinstriped suiting cut tailored with the official Kuwaiti structured shirt collar and crisp cuffs.",
    descriptionAr:
      "رمادي بلاتيني مقلّم ناعم بياقة القميص الرسمية المعتمدة في الكويت.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Platinum Pinstripe",
    colorNameAr: "رمادي مقلّم",
    colorHex: "#9EA2A6",
  },

  // BAHRAINI / ABBOODI (3 distinct designs & colors)
  {
    id: "prod-bahraini-abboodi",
    nameEn: "Abboodi Heritage Bahraini Thobe",
    nameAr: "ثوب عبودي بحريني تراثي",
    category: "bahraini",
    cutId: "bahraini-abboodi",
    fabricId: "japanese-zenith-twill",
    priceOMR: 9,
    rating: 4.8,
    reviewsCount: 41,
    image: "/images/style-bahraini.jpg",
    badgeEn: "V / Box Collar",
    badgeAr: "فتحة V / مربعة",
    descriptionEn:
      "Defining open center collar gap (choose V-shape or sharp box), subtle tonal chevron chest seam, and airy everyday tailoring.",
    descriptionAr:
      "يتميز بفتحة ياقة أمامية (V أو مربعة حادة) مع خياطة صدرية ناعمة.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Soft Ivory",
    colorNameAr: "عاجي ناعم",
    colorHex: "#F6F2E8",
  },
  {
    id: "prod-bahraini-maroon-box",
    nameEn: "Abboodi Sharp-Box Maroon Thobe",
    nameAr: "ثوب عبودي عنابي بفتحة مربعة حادة",
    category: "bahraini",
    cutId: "bahraini-abboodi",
    fabricId: "omani-summer-linen",
    priceOMR: 12.5,
    rating: 5.0,
    reviewsCount: 33,
    image: "/images/prod-bahraini-maroon.jpg",
    badgeEn: "Sharp Box Gap",
    badgeAr: "فتحة مربعة حادة",
    descriptionEn:
      "Rich burgundy-maroon Abboodi cut spotlighting the squared open center collar gap, tonal chevron yoke, and 3 delicate buttons.",
    descriptionAr:
      "لون عنابي فاخر مع فتحة ياقة مربعة حادة وخياطة صدرية V و٣ أزرار صغيرة.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Royal Maroon",
    colorNameAr: "عنابي ملكي",
    colorHex: "#5C2B32",
  },
  {
    id: "prod-bahraini-navy-v",
    nameEn: "Abboodi Midnight V-Notch Thobe",
    nameAr: "ثوب عبودي كحلي بفتحة V",
    category: "bahraini",
    cutId: "bahraini-abboodi",
    fabricId: "swiss-alumo-poplin",
    priceOMR: 13.5,
    rating: 4.9,
    reviewsCount: 29,
    image: "/images/prod-bahraini-slate.jpg",
    badgeEn: "V-Notch Cut",
    badgeAr: "فتحة V أنيقة",
    descriptionEn:
      "Crisp midnight-navy Abboodi silhouette tailored with an open V-notch throat gap and smooth straight cuffless sleeves.",
    descriptionAr:
      "كحلي ليلي أنيق مع فتحة ياقة V ناعمة وأكمام مستقيمة مريحة.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Midnight Navy",
    colorNameAr: "كحلي ليلي",
    colorHex: "#1E293B",
  },

  // KIDS
  {
    id: "prod-kids-duo-set",
    nameEn: "Heritage Kids Dishdasha",
    nameAr: "دشداشة الأطفال التراثية",
    category: "kids",
    cutId: "omani-classic",
    fabricId: "japanese-zenith-twill",
    priceOMR: 8.5,
    rating: 5.0,
    reviewsCount: 67,
    image: "/images/kids-dishdasha.jpg",
    badgeEn: "Kids Edition",
    badgeAr: "مجموعة الأطفال",
    descriptionEn:
      "Crafted with the same Aqar, Shinas precision for the next generation. Available in Omani sand tassel and Bahraini midnight navy.",
    descriptionAr:
      "بنفس دقة الخياطة العُمانية للجيل الجديد. متوفر بلون الرمل العُماني والأزرق البحريني.",
    sizes: ["34", "38", "42", "46", "50"],
    colorNameEn: "Sand / Navy",
    colorNameAr: "رملي / كحلي",
    colorHex: "#CBB89D",
  },
];

export interface Testimonial {
  id: string;
  nameEn: string;
  nameAr: string;
  locationEn: string;
  locationAr: string;
  roleEn: string;
  roleAr: string;
  quoteEn: string;
  quoteAr: string;
  rating: number;
  yearsCustomer: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    nameEn: "Salim Al Balushi",
    nameAr: "سالم البلوشي",
    locationEn: "Aqar, Shinas, Oman",
    locationAr: "العقر، شناص، عُمان",
    roleEn: "Senior Ministry Director",
    roleAr: "مدير أول بجهة حكومية",
    quoteEn:
      "My father tailored his Eid Dishdashas at Mobin Gents Tailor in the early 1990s, and today my sons and I still refuse to go anywhere else. Their government-standard Omani cut sits impeccably under a Mussar.",
    quoteAr:
      "كان والدي يفصل دشاديش العيد لدى خياط مبين منذ أوائل التسعينيات، واليوم أنا وأبنائي لا نقبل بغيره. قصتهم الرسمية متقنة جداً مع المصر.",
    rating: 5,
    yearsCustomer: "28+ Years",
  },
  {
    id: "rev-2",
    nameEn: "Ahmed Al Lawati",
    nameAr: "أحمد اللواتي",
    locationEn: "Al Batinah North, Oman",
    locationAr: "شمال الباطنة، عُمان",
    roleEn: "Corporate Executive",
    roleAr: "مسؤول تنفيذي",
    quoteEn:
      "I ordered three custom Japanese Toyobo Dishdashas through the online studio for my wedding week. The collar embroidery tension and exact shoulder fall are unmatched in Shinas.",
    quoteAr:
      "طلبت ثلاث دشاديش تويوبو ياباني عبر الاستوديو الرقمي لأسبوع زفافي. دقة التطريز وقياس الكتف لا مثيل لها في شناص.",
    rating: 5,
    yearsCustomer: "12 Years",
  },
  {
    id: "rev-3",
    nameEn: "Khalid Al Qahtani",
    nameAr: "خالد القحطاني",
    locationEn: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    roleEn: "Private Banking Advisor",
    roleAr: "مستشار مصرفي خاص",
    quoteEn:
      "Finding a tailor outside Doha who understands the exact stiff pointed Qatari collar and concealed placket point is rare. Mobin shipped to Qatar in three days—flawless finish.",
    quoteAr:
      "من النادر إيجاد خياط خارج الدوحة يتقن الياقة القطرية المطوية والمرد المدبب بهذه الدقة. وصلني الطلب خلال ٣ أيام بإتقان تام.",
    rating: 5,
    yearsCustomer: "2 Years",
  },
  {
    id: "rev-4",
    nameEn: "Faisal Al Harthi",
    nameAr: "فيصل الحارثي",
    locationEn: "Riyadh, Saudi Arabia",
    locationAr: "الرياض، المملكة العربية السعودية",
    roleEn: "Architect",
    roleAr: "مهندس معماري",
    quoteEn:
      "The online custom spec studio made it effortless to pick the Italian wool, exact Saudi double-snap collar, and enter my precise measurements before ordering. True heritage craftsmanship brought into the modern era.",
    quoteAr:
      "أتاح لي استوديو التفصيل اختيار الصوف الإيطالي وتخصيص الياقة السعودية بكبسين وإدخال مقاساتي بدقة قبل الطلب. حرفية تراثية بروح عصرية.",
    rating: 5,
    yearsCustomer: "Verified GCC Client",
  },
];

export interface HeritageMilestone {
  year: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    year: "1988",
    titleEn: "Founded in the Aqar, Shinas",
    titleAr: "التأسيس في العقر، شناص",
    descriptionEn:
      "Established as a family bespoke house dedicated to hand-stitched Omani Dishdashas and traditional Furakha tassels, serving Al Batinah North.",
    descriptionAr:
      "انطلقت الدار العائلية في العقر، شناص متخصصة في تفصيل الدشداشة العُمانية والفراخة اليدوية لخدمة أهالي شمال الباطنة.",
  },
  {
    year: "2001",
    titleEn: "Official Government Standard Mastery",
    titleAr: "إتقان المواصفات الرسمية الحكومية",
    descriptionEn:
      "Expanded tailoring standards to serve ministry officials, official ceremonies, and weddings across Al Batinah and neighboring regions.",
    descriptionAr:
      "توسعت معايير التفصيل لخدمة مسؤولي الوزارات والمناسبات الرسمية والأعراس في شمال الباطنة والمناطق المجاورة.",
  },
  {
    year: "2014",
    titleEn: "Japanese & Swiss Fabric Curation",
    titleAr: "استيراد الأقمشة اليابانية والسويسرية",
    descriptionEn:
      "Partnered directly with premier mills to stock genuine Toyobo, Swiss Poplin, Italian Merino Wool, and breathable summer linen.",
    descriptionAr:
      "شراكات مباشرة مع أعرق المصانع لتوفير أقمشة تويوبو والبوبلين السويسري والصوف الإيطالي والكتان.",
  },
  {
    year: "2026",
    titleEn: "Global Bespoke Studio Launch",
    titleAr: "إطلاق استوديو التفصيل العالمي",
    descriptionEn:
      "Honoring 38 years of Aqar, Shinas trust by taking Mobin Gents Tailor (خياط مبين) across the GCC, UK, and USA with structured online fabric, color & measurement ordering and live order tracking.",
    descriptionAr:
      "تتويجاً لـ ٣٨ عاماً من الثقة في العقر، شناص، ينطلق خياط مبين إلى الخليج والعالم عبر تجربة تفصيل إلكترونية متكاملة للأقمشة والألوان والمقاسات مع تتبع الطلبات.",
  },
];

export interface FaqItem {
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
}

export const GEO_FAQS: FaqItem[] = [
  {
    questionEn: "How much does a custom Dishdasha or Thobe cost at Mobin Gents Tailor?",
    questionAr: "كم يبلغ سعر تفصيل الدشداشة أو الثوب لدى خياط مبين؟",
    answerEn:
      "Everyday custom Dishdashas start around 8–9 OMR, most standard orders average 10–15 OMR, and luxury winter Italian Merino wool pieces reach around 18–20 OMR. Final pricing varies slightly based on chosen fabric mill and exact garment measurements.",
    answerAr:
      "تبدأ الدشاديش اليومية من حوالي ٨–٩ ر.ع.، ويتراوح متوسط أغلب الطلبات بين ١٠–١٥ ر.ع.، بينما تصل الأقمشة الإيطالية الشتوية الفاخرة إلى حوالي ١٨–٢٠ ر.ع. حسب نوع القماش والمقاسات.",
  },
  {
    questionEn:
      "What is the subtle difference between Abboodi/Bahraini, Kuwaiti Government, Saudi, Qatari, Emirati, and Omani cuts?",
    questionAr:
      "ما الفروق الدقيقة بين العبودي البحريني والكويتي الرسمي والسعودي والقطري والإماراتي والعُماني؟",
    answerEn:
      "In GCC tailoring, small details define the thobe name: Omani Dishdashas are collarless with Sanjaf neckline embroidery and a side Furakha tassel. Emirati Kanduras are collarless with a long central braided Tarboosh. Abboodi/Bahraini thobes are defined by an open gap in the center front of the stand collar—either V-shaped or a sharp square box opening—which can be paired with simple or cuffed sleeves. Kuwaiti government standard uses a structured shirt-style folded collar, while Kuwaiti classic/contrast uses a mandarin band (often identified by 1 collar button vs 2 vertical buttons on Saudi cuts). Qatari thobes feature a tall stiff folded collar with a pointed concealed placket.",
    answerAr:
      "التفاصيل الدقيقة تحدد اسم الثوب الخليجي: العُماني بدون ياقة مع تطريز سنجاف وفراخة جانبية. الإماراتي بدون ياقة مع طربوش مركزي طويل. العبودي البحريني يُعرف بالفتحة المفتوحة في منتصف الياقة (شكل V أو مربع حاد). الكويتي الرسمي يعتمد ياقة قميص متماسكة، بينما السعودي يُعرف بزرّين عموديين وأحزمة صدر. والقطري يتميز بياقة مطوية متماسكة ومرد مدبب.",
  },
  {
    questionEn: "Where is Mobin Gents Tailor (خياط مبين) located and do you ship internationally?",
    questionAr: "أين يقع خياط مبين وهل يتوفر الشحن الدولي؟",
    answerEn:
      "Our flagship showroom is currently located in Aqar, Shinas, Al Batinah North, Oman. We ship across Oman, UAE, Qatar, Saudi Arabia, Bahrain, Kuwait, and worldwide (USA, UK, Europe) via express courier.",
    answerAr:
      "معرضنا الرئيسي حالياً في العقر، شناص، شمال الباطنة، سلطنة عُمان، مع خدمة شحن سريع لكافة ولايات السلطنة ودول الخليج والعالم.",
  },
  {
    questionEn: "Can I edit or update my custom order after placing it online?",
    questionAr: "هل يمكنني تعديل طلبي بعد إرساله عبر الموقع؟",
    answerEn:
      "Yes. Logged-in customers can view their order history and edit details directly within 24 hours before stitching starts. Once a tailor begins stitching, you can submit an Update Request from your dashboard, which our tailor reviews and approves or rejects. You can also call our Aqar, Shinas shop directly anytime.",
    answerAr:
      "نعم. يمكنك تعديل تفاصيل الطلب مباشرة خلال ٢٤ ساعة قبل بدء الخياطة. وبعد بدء التفصيل، يمكنك إرسال طلب تعديل من لوحة حسابك ليقوم الخياط بالموافقة عليه أو رفضه، كما يمكنك الاتصال بنا مباشرة.",
  },
];

export const GCC_COMPARISON_ROWS = [
  {
    styleEn: "Omani (Classic / Official)",
    styleAr: "العُماني (كلاسيكي / رسمي)",
    collarEn: "Collarless round neck + Sanjaf",
    collarAr: "دائرية بدون ياقة مع سنجاف",
    placketEn: "Vertical embroidered placket",
    placketAr: "مرد عمودي مطرز",
    tasselEn: "Side Furakha tassel",
    tasselAr: "فراخة جانبية",
    cuffEn: "Embroidered narrow hem",
    cuffAr: "كم مطرز الأطراف",
  },
  {
    styleEn: "Emirati Kandura",
    styleAr: "الكندورة الإماراتية",
    collarEn: "Collarless minimal neck",
    collarAr: "دائرية ناعمة بدون ياقة",
    placketEn: "Minimal concealed stitching",
    placketAr: "خياطة مخفية ناعمة",
    tasselEn: "Long central Tarboosh",
    tasselAr: "طربوش مركزي طويل",
    cuffEn: "Straight wide open sleeve",
    cuffAr: "كم مستقيم مفتوح",
  },
  {
    styleEn: "Abboodi / Bahraini",
    styleAr: "العبودي / البحريني",
    collarEn: "Open center gap (V or Sharp Box)",
    collarAr: "فتحة أمامية بالياقة (V أو مربعة)",
    placketEn: "Chevron V-yoke + 3 tiny buttons",
    placketAr: "خياطة V صدرية + ٣ أزرار",
    tasselEn: "None",
    tasselAr: "بدون",
    cuffEn: "Simple open or tailored cuff",
    cuffAr: "مفتوح أو أسورة",
  },
  {
    styleEn: "Kuwaiti (Classic / Gov Shirt)",
    styleAr: "الكويتي (كلاسيكي / رسمي)",
    collarEn: "Mandarin OR Shirt-style (Gov)",
    collarAr: "صينية أو ياقة قميص (رسمي)",
    placketEn: "Wide concealed or exposed",
    placketAr: "مرد عريض أو أزرار ظاهرة",
    tasselEn: "None (optional bar-tack)",
    tasselAr: "بدون (خيار شريط سفلي)",
    cuffEn: "Open sleeve or shirt cuff",
    cuffAr: "مفتوح أو أسورة قميص",
  },
  {
    styleEn: "Saudi Royal Thobe",
    styleAr: "الثوب السعودي الملكي",
    collarEn: "Band collar, 2 vertical snaps",
    collarAr: "ياقة بكبسين عموديين",
    placketEn: "Dual horizontal chest straps",
    placketAr: "حزامان أفقيان بأزرار مربعة",
    tasselEn: "None",
    tasselAr: "بدون",
    cuffEn: "Buttoned barrel shirt cuff",
    cuffAr: "أساور قميص بأزرار",
  },
  {
    styleEn: "Qatari Executive Thobe",
    styleAr: "الثوب القطري الفاخر",
    collarEn: "Tall stiff folded collar (1 btn)",
    collarAr: "ياقة مطوية متماسكة (زر ١)",
    placketEn: "Long concealed pointed tip",
    placketAr: "مرد طويل مخفي بطرف مثلث",
    tasselEn: "None",
    tasselAr: "بدون",
    cuffEn: "Cufflink-ready tailored cuff",
    cuffAr: "أساور جاهزة لأزرار الكم",
  },
];

export const OFFICIAL_COLOR_PRESETS = [
  { nameEn: "Pure Official White", nameAr: "أبيض رسمي نقي", hex: "#FFFFFF" },
  { nameEn: "Royal Ivory", nameAr: "عاجي ملكي", hex: "#F7F4EC" },
  { nameEn: "Warm Desert Sand", nameAr: "رملي صحراوي", hex: "#D8C5A8" },
  { nameEn: "Batinah Stone", nameAr: "حجري الباطنة", hex: "#B8AA98" },
  { nameEn: "Slate Charcoal", nameAr: "رمادي فحمي", hex: "#3D4044" },
  { nameEn: "Midnight Navy", nameAr: "كحلي ليلي", hex: "#1F2937" },
  { nameEn: "Heritage Olive", nameAr: "زيتوني تراثي", hex: "#4D5543" },
  { nameEn: "Royal Burgundy", nameAr: "عنابي ملكي", hex: "#5C2B32" },
];

export const ACCENT_COLORS = [
  { nameEn: "Burgundy", nameAr: "عنابي", hex: "#6B1D2A" },
  { nameEn: "Omani Gold", nameAr: "ذهبي عُماني", hex: "#C5A059" },
  { nameEn: "Onyx Black", nameAr: "أسود فحمي", hex: "#1A1A1A" },
  { nameEn: "Tonal Ivory", nameAr: "عاجي متناسق", hex: "#DDD5C4" },
  { nameEn: "Royal Navy", nameAr: "كحلي ملكي", hex: "#1E2D45" },
  { nameEn: "Forest Sage", nameAr: "أخضر داكن", hex: "#35493E" },
  { nameEn: "Silver Slate", nameAr: "فضي رمادي", hex: "#8E949C" },
];
