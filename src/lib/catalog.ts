export type RegionalCutId =
  | "omani-classic"
  | "omani-gov"
  | "emirati"
  | "saudi"
  | "qatari"
  | "kuwaiti-classic"
  | "kuwaiti-contrast"
  | "bahraini-abboodi";

export type CollarStyle =
  | "omani-round-embroidered"
  | "emirati-collarless"
  | "saudi-mandarin-double"
  | "qatari-folded-shirt"
  | "kuwaiti-mandarin"
  | "kuwaiti-contrast-piped"
  | "bahraini-notched";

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
  basePriceOMR: number;
  image: string;
  defaultCollar: CollarStyle;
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
    originEn: "Sohar & Muscat, Oman",
    originAr: "صحار ومسقط، عُمان",
    taglineEn: "Signature Furakha Tassel & Hand Embroidery",
    taglineAr: "الفراخة العُمانية والتطريز اليدوي الأصيل",
    descriptionEn:
      "Our house signature since 1988. Collarless round neckline bordered with fine geometric embroidery, vertical chest placket, embroidered cuff edges, and the unmistakable side-mounted Omani Furakha tassel.",
    descriptionAr:
      "توقيع دار خياط مبين منذ عام ١٩٨٨. ياقة دائرية بدون قبة محاطة بتطريز هندسي دقيق مع جيب صدري مطرز وفراخة عُمانية جانبية أنيقة.",
    specRulesEn: [
      "Collarless round neckline with geometric Sanjaf border",
      "Side-mounted braided Furakha tassel (right chest)",
      "Embroidered vertical placket & matching sleeve cuffs",
      "Two concealed side pockets + optional coin slot",
    ],
    specRulesAr: [
      "ياقة دائرية بدون قبة مع تطريز سنجاف هندسي",
      "فراخة عُمانية مجدولة على الجهة اليمنى للصدر",
      "تطريز عمودي للصدر وأطراف أكمام متناسقة",
      "جيبان جانبيان مخفيان مع خيار جيب صغير",
    ],
    basePriceOMR: 18,
    image: "/images/style-omani.jpg",
    defaultCollar: "omani-round-embroidered",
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
    shortNameEn: "Omani Official",
    shortNameAr: "عُماني رسمي",
    originEn: "Sultanate of Oman Protocol",
    originAr: "المواصفات الرسمية لسلطنة عُمان",
    taglineEn: "Ministry & Royal Court Dress-Code Compliant",
    taglineAr: "مطابقة لمعايير الوزارات والجهات الرسمية",
    descriptionEn:
      "Engineered to meet official Omani government, royal court, and executive workplace regulations. Strictly pure white or approved muted ivory with tonal white-on-white or hairline gold embroidery and traditional side Furakha.",
    descriptionAr:
      "مصممة بدقة لتطابق لوائح اللباس الرسمي في الوزارات والمؤسسات الحكومية العُمانية. ألوان بيضاء أو عاجية معتمدة وتطريز رسمي هادئ مطابق للمعايير.",
    specRulesEn: [
      "Strictly approved crisp white or ivory official shades",
      "Tonal white-on-white or restrained narrow border stitching",
      "Exact regulation Furakha tassel length & placement",
      "Relaxed executive drape suitable for Mussar & Khanjar",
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
    basePriceOMR: 20,
    image: "/images/hero-omani.jpg",
    defaultCollar: "omani-round-embroidered",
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
    basePriceOMR: 19,
    image: "/images/style-emirati.jpg",
    defaultCollar: "emirati-collarless",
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
    taglineEn: "Double-Snap Mandarin Collar & Chest Straps",
    taglineAr: "ياقة بكبسين عموديين وأحزمة صدرية معدنية",
    descriptionEn:
      "Crisp architectural tailoring recognized across the Kingdom: structured mandarin band collar with double vertical snap fasteners, clean placket accented by two horizontal chest strap tabs, and crisp buttoned shirt cuffs.",
    descriptionAr:
      "تصميم معماري أنيق بياقة صينية متماسكة بكبسين عموديين، ومرد أمامي مزين بحزامين أفقيين بأزرار مربعة فاخرة مع أساور قميص أنيقة.",
    specRulesEn: [
      "Structured band collar with double vertical snaps",
      "Two signature horizontal chest strap tabs with metal studs",
      "Crisp buttoned barrel shirt cuffs (cufflink compatible)",
      "Structured left chest pocket & clean side seams",
    ],
    specRulesAr: [
      "ياقة متماسكة بكبسين عموديين",
      "حزامان أفقيان على الصدر بأزرار معدنية مربعة",
      "أساور أكمام رسمية قابلة للأزرار المعدنية",
      "جيب صدري أيسر متقن وقصة جانبية مستقيمة",
    ],
    basePriceOMR: 21,
    image: "/images/style-saudi.jpg",
    defaultCollar: "saudi-mandarin-double",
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
      "Distinguished by its crisp, stiff folded pointed shirt collar and long concealed covered placket ending in a sharp triangular point. Favored by diplomats and executives for its unmistakable poised drape.",
    descriptionAr:
      "يتميز بياقة قميص مطوية متماسكة ومرد أمامي طويل مخفي ينتهي بطرف مثلث حاد. خيار الدبلوماسيين ورجال الأعمال لإطلالة رسمية مهيبة.",
    specRulesEn: [
      "Tall stiff folded pointed shirt collar",
      "Long concealed placket terminating in a crisp point",
      "Tailored square-corner shirt cuffs (cufflink ready)",
      "Precision pressed crisp drape & chest pocket",
    ],
    specRulesAr: [
      "ياقة قميص مطوية متماسكة وحادة الزوايا",
      "مرد طويل مخفي ينتهي بطرف مثلثي أنيق",
      "أساور مفصلة جاهزة لأزرار الكم الفاخرة",
      "انسيابية مكوية بدقة وجيب صدري أنيق",
    ],
    basePriceOMR: 21,
    image: "/images/style-qatari.jpg",
    defaultCollar: "qatari-folded-shirt",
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
      "Refined understated Gulf tailoring with a flat solid mandarin collar, wide concealed central placket, left chest pocket, and straight open sleeves cut for supreme daily elegance in warm and cool seasons.",
    descriptionAr:
      "أناقة خليجية هادئة بياقة صينية مسطحة ومرد أمامي عريض مخفي وأكمام مستقيمة مفتوحة، مثالية للاستخدام اليومي والمناسبات الرسمية.",
    specRulesEn: [
      "Flat solid mandarin band collar with single concealed button",
      "Wide clean concealed central placket",
      "Classic left chest pocket with rounded lower corners",
      "Wide straight open cuffless sleeves",
    ],
    specRulesAr: [
      "ياقة صينية مسطحة بزر علوي أنيق",
      "مرد أمامي عريض مخفي",
      "جيب صدري أيسر بزوايا سفلية دائرية",
      "أكمام مستقيمة واسعة بدون أساور",
    ],
    basePriceOMR: 19,
    image: "/images/style-kuwaiti.jpg",
    defaultCollar: "kuwaiti-mandarin",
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
    id: "kuwaiti-contrast",
    nameEn: "Kuwaiti Contrast Trim Edition",
    nameAr: "الدشداشة الكويتية بحواف متباينة",
    shortNameEn: "Kuwaiti Contrast",
    shortNameAr: "كويتي عصري",
    originEn: "Contemporary Kuwaiti Cut",
    originAr: "التصميم الكويتي العصري",
    taglineEn: "Signature Piped Collar, Exposed Buttons & Bar-Tack",
    taglineAr: "تحديد ياقة متباين وأزرار ظاهرة وشريط سفلي",
    descriptionEn:
      "A sharp modern interpretation featuring precision matte contrast piping along the collar top edge and shirt cuffs, exposed tonal/contrast center buttons (1 collar + 3 chest), and a signature horizontal bar-tack finishing the placket.",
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
    basePriceOMR: 22,
    image: "/images/style-kuwaiti-contrast.jpg",
    defaultCollar: "kuwaiti-contrast-piped",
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
    taglineEn: "Open V-Notch Collar & Subtle Chevron Chest Yoke",
    taglineAr: "ياقة بفتحة صغيرة وخياطة V ناعمة على الصدر",
    descriptionEn:
      "Beloved across Bahrain and Eastern GCC for its light, refined silhouette: narrow stand band collar with a delicate open V-notch at the throat, tonal stitched chevron V-yoke across the chest, and minimal small buttons.",
    descriptionAr:
      "يتميز ببساطة راقية وخفة فائقة؛ ياقة ضيقة بفتحة V صغيرة عند الرقبة مع خياطة صدرية على شكل حرف V وأزرار صغيرة ناعمة وأكمام مفتوحة.",
    specRulesEn: [
      "Narrow notched stand collar with open throat V-notch",
      "Subtle tonal chevron V-yoke stitching across upper chest",
      "Three minimal small buttons down slim concealed placket",
      "Simple wide open cuffless sleeves",
    ],
    specRulesAr: [
      "ياقة واقفة ضيقة مع فتحة V أمامية ناعمة",
      "تطريز أو خياطة صدرية ناعمة بشكل V",
      "٣ أزرار صغيرة أنيقة على مرد رفيع",
      "أكمام مستقيمة مفتوحة بدون أساور",
    ],
    basePriceOMR: 18.5,
    image: "/images/style-bahraini.jpg",
    defaultCollar: "bahraini-notched",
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
  swatches: { nameEn: string; nameAr: string; hex: string }[];
  badgeEn?: string;
  badgeAr?: string;
}

export const FABRICS: FabricOption[] = [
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
      "The gold standard of Gulf summers. Featherlight cool-touch drape, exceptional opacity, crisp crease recovery, and effortless breathable comfort in 45°C Sohar heat.",
    descriptionAr:
      "المعيار الذهبي لصيف الخليج. خفة فائقة وبرودة عند اللمس مع مقاومة عالية للتجعد وثبات في القصة.",
    priceDeltaOMR: 6,
    roughness: 0.56,
    metalness: 0.04,
    sheen: 0.42,
    bumpScale: 0.018,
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
      "Woven from ultra-fine two-ply yarns for a luminous crisp surface favored for weddings, Eid prayers, and formal royal occasions across Oman and the GCC.",
    descriptionAr:
      "منسوج بخيوط مزدوجة فائقة النعومة بلمسة مشرقة مخصصة للأعياد والمناسبات الرسمية والأعراس.",
    priceDeltaOMR: 9,
    roughness: 0.48,
    metalness: 0.05,
    sheen: 0.55,
    bumpScale: 0.022,
    badgeEn: "Luxury Pick",
    badgeAr: "اختيار الفخامة",
    swatches: [
      { nameEn: "Optical Ivory", nameAr: "أبيض عاجي", hex: "#FAF9F5" },
      { nameEn: "Desert Sand", nameAr: "رملي صحراوي", hex: "#D8C5A8" },
      { nameEn: "Alabaster Mist", nameAr: "ضبابي فاتح", hex: "#EAE6E0" },
      { nameEn: "Slate Sky", nameAr: "رمادي سماوي", hex: "#8B95A1" },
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
      "Rich architectural weight for crisp desert evenings and winter gatherings. Deep matte wool handfeel with subtle diagonal twill elegance and natural warmth.",
    descriptionAr:
      "وزن غني متماسك لأمسيات الشتاء والمجالس الفاخرة. ملمس صوفي ناعم ودافئ بخياطة مائلة أنيقة.",
    priceDeltaOMR: 15,
    roughness: 0.86,
    metalness: 0.02,
    sheen: 0.18,
    bumpScale: 0.045,
    badgeEn: "Winter Edition",
    badgeAr: "إصدار الشتاء",
    swatches: [
      { nameEn: "Royal Charcoal", nameAr: "فحمي ملكي", hex: "#2D3033" },
      { nameEn: "Espresso Taupe", nameAr: "ترابي داكن", hex: "#5C5047" },
      { nameEn: "Olive Heritage", nameAr: "زيتوني تراثي", hex: "#4D5543" },
      { nameEn: "Midnight Navy", nameAr: "كحلي ليلي", hex: "#1F2937" },
      { nameEn: "Warm Stone", nameAr: "حجري دافئ", hex: "#B8AA98" },
    ],
  },
  {
    id: "omani-summer-linen",
    nameEn: "Batinah Breathable Summer Linen",
    nameAr: "كتان الباطنة الصيفي المسامي",
    originEn: "Curated for Sohar, Oman",
    originAr: "مختار خصيصاً لصحار، عُمان",
    originKey: "Oman",
    season: "summer",
    gsm: 155,
    compositionEn: "65% Belgian Linen, 35% Fine Cotton",
    compositionAr: "٦٥٪ كتان بلجيكي، ٣٥٪ قطن ناعم",
    weave: "linen",
    descriptionEn:
      "Organic slub weave engineered for coastal humidity in Sohar and Muscat. Softens beautifully after every wash while maintaining a refined tailored drape.",
    descriptionAr:
      "نسيج طبيعي مسامي مصمم لرطوبة السواحل في صحار ومسقط، يزداد نعومة وأناقة مع كل استخدام.",
    priceDeltaOMR: 7.5,
    roughness: 0.88,
    metalness: 0.0,
    sheen: 0.12,
    bumpScale: 0.052,
    swatches: [
      { nameEn: "Omani Dune", nameAr: "كثبان عُمانية", hex: "#CBB89D" },
      { nameEn: "Raw Flax", nameAr: "كتان طبيعي", hex: "#E5DEC9" },
      { nameEn: "Deep Sage", nameAr: "أخضر هادئ", hex: "#6F786B" },
      { nameEn: "Burgundy Clay", nameAr: "عنابي طيني", hex: "#5C2B32" },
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
      "Distinctive micro-herringbone texture visible under close inspection. Combines crisp English suiting structure with fluid traditional GCC silhouette movement.",
    descriptionAr:
      "نقشة هيرنغ بون دقيقة تبرز عند الفحص القريب، تجمع بين متانة البدلات البريطانية وانسيابية الثوب الخليجي.",
    priceDeltaOMR: 12.5,
    roughness: 0.74,
    metalness: 0.03,
    sheen: 0.25,
    bumpScale: 0.038,
    swatches: [
      { nameEn: "Warm Taupe", nameAr: "رمادي دافئ", hex: "#9E9386" },
      { nameEn: "Graphite", nameAr: "غرافيت", hex: "#3D4044" },
      { nameEn: "Deep Camel", nameAr: "جملي داكن", hex: "#8B6F4E" },
      { nameEn: "Storm Blue", nameAr: "أزرق عاصف", hex: "#334155" },
    ],
  },
  {
    id: "japanese-zenith-twill",
    nameEn: "Japanese Zenith Matte Twill",
    nameAr: "زينيث الياباني المات (للاستخدام اليومي)",
    originEn: "Tokyo, Japan",
    originAr: "طوكيو، اليابان",
    originKey: "Japan",
    season: "all-season",
    gsm: 165,
    compositionEn: "100% Anti-Static Micro Twill",
    compositionAr: "١٠٠٪ تويل دقيق مضاد للكهرباء الساكنة",
    weave: "twill",
    descriptionEn:
      "Zero static cling, wrinkle-resistant matte sheen, and balanced all-year weight. Designed for daily office wear and frequent GCC business travel.",
    descriptionAr:
      "ثبات مثالي بدون كهرباء ساكنة ومقاومة للتجعد مع وزن متوازن طوال العام للعمل والسفر.",
    priceDeltaOMR: 4,
    roughness: 0.64,
    metalness: 0.02,
    sheen: 0.28,
    bumpScale: 0.028,
    swatches: [
      { nameEn: "Crisp Snow", nameAr: "أبيض ثلجي", hex: "#F9F9F9" },
      { nameEn: "Desert Linen", nameAr: "بيج صحراوي", hex: "#D6C9B4" },
      { nameEn: "Pearl Grey", nameAr: "رمادي لؤلؤي", hex: "#C2C6C9" },
      { nameEn: "Mocha Shadow", nameAr: "موكا داكن", hex: "#544A42" },
    ],
  },
];

export interface ProductItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: "dishdasha" | "ready-to-wear" | "traditional" | "kids";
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
  {
    id: "prod-omani-royal-white",
    nameEn: "Sohar Signature Omani Dishdasha",
    nameAr: "دشداشة صحار العُمانية الفاخرة",
    category: "dishdasha",
    cutId: "omani-classic",
    fabricId: "toyobo-super-white",
    priceOMR: 24,
    compareAtOMR: 28,
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/style-omani.jpg",
    secondaryImage: "/images/hero-omani.jpg",
    badgeEn: "Heritage Icon",
    badgeAr: "أيقونة التراث",
    descriptionEn:
      "Hand-embroidered neckline and vertical placket with burgundy Furakha tassel. Tailored from breathable Japanese Toyobo silk-touch fabric.",
    descriptionAr:
      "ياقة مطرزة يدوياً مع فراخة عُمانية عنابية وقماش تويوبو الياباني المريح لصيف عُمان.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Ivory & Burgundy",
    colorNameAr: "عاجي مع عنابي",
    colorHex: "#FAF9F6",
  },
  {
    id: "prod-emirati-dune",
    nameEn: "Desert Sand Emirati Kandura",
    nameAr: "كندورة إماراتية رملية فاخرة",
    category: "dishdasha",
    cutId: "emirati",
    fabricId: "swiss-alumo-poplin",
    priceOMR: 26,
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
    id: "prod-saudi-executive",
    nameEn: "Riyadh Double-Snap Saudi Thobe",
    nameAr: "ثوب سعودي رسمي بكبسين",
    category: "ready-to-wear",
    cutId: "saudi",
    fabricId: "toyobo-super-white",
    priceOMR: 27,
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
    id: "prod-qatari-diplomat",
    nameEn: "Doha Stiff-Collar Qatari Thobe",
    nameAr: "ثوب قطري بياقة مطوية رسمية",
    category: "dishdasha",
    cutId: "qatari",
    fabricId: "swiss-alumo-poplin",
    priceOMR: 28,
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
    id: "prod-kuwaiti-winter-taupe",
    nameEn: "Winter Luxe Kuwaiti Thobe — Taupe",
    nameAr: "دشداشة كويتية شتوية — ترابي",
    category: "ready-to-wear",
    cutId: "kuwaiti-classic",
    fabricId: "italian-super-wool",
    priceOMR: 34,
    compareAtOMR: 39,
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
    category: "ready-to-wear",
    cutId: "kuwaiti-contrast",
    fabricId: "japanese-zenith-twill",
    priceOMR: 26,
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
    id: "prod-bahraini-abboodi",
    nameEn: "Abboodi Heritage Bahraini Thobe",
    nameAr: "ثوب عبودي بحريني تراثي",
    category: "traditional",
    cutId: "bahraini-abboodi",
    fabricId: "omani-summer-linen",
    priceOMR: 23,
    rating: 4.8,
    reviewsCount: 41,
    image: "/images/style-bahraini.jpg",
    descriptionEn:
      "Signature open V-notch stand collar, tonal stitched chevron V-yoke across the chest, and airy breathable linen blend.",
    descriptionAr:
      "ياقة بفتحة V صغيرة وخياطة صدرية ناعمة من الكتان الصيفي المسامي.",
    sizes: ["54", "56", "58", "60", "62", "Custom"],
    colorNameEn: "Soft Ivory",
    colorNameAr: "عاجي ناعم",
    colorHex: "#F6F2E8",
  },
  {
    id: "prod-kids-duo-set",
    nameEn: "Heritage Kids Dishdasha Duo",
    nameAr: "دشداشة الأطفال التراثية (طقم)",
    category: "kids",
    cutId: "omani-classic",
    fabricId: "omani-summer-linen",
    priceOMR: 14,
    rating: 5.0,
    reviewsCount: 67,
    image: "/images/kids-dishdasha.jpg",
    badgeEn: "Kids Edition",
    badgeAr: "مجموعة الأطفال",
    descriptionEn:
      "Crafted with the same Sohar precision for the next generation. Available in Omani sand tassel and Bahraini midnight navy.",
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
    locationEn: "Sohar, Oman",
    locationAr: "صحار، عُمان",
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
    locationEn: "Muscat, Oman",
    locationAr: "مسقط، عُمان",
    roleEn: "Corporate Executive",
    roleAr: "مسؤول تنفيذي",
    quoteEn:
      "I ordered three custom Japanese Toyobo Dishdashas through the online studio for my wedding week in Muscat. The collar embroidery tension and exact shoulder fall rival boutique houses in Dubai.",
    quoteAr:
      "طلبت ثلاث دشاديش تويوبو ياباني عبر الاستوديو الرقمي لأسبوع زفافي في مسقط. دقة التطريز وقياس الكتف تنافس أفخم دور الخياطة في دبي.",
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
      "The 3D studio let me inspect the Italian wool weave up close and customize the Saudi double-snap collar before ordering. True heritage craftsmanship brought into the modern era.",
    quoteAr:
      "أتاح لي الاستوديو ثلاثي الأبعاد معاينة نسيج الصوف الإيطالي وتخصيص الياقة السعودية بكبسين قبل الطلب. حرفية تراثية بروح عصرية.",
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
    titleEn: "Founded in the Heart of Sohar",
    titleAr: "التأسيس في قلب صحار",
    descriptionEn:
      "Established as a family bespoke house dedicated to hand-stitched Omani Dishdashas and traditional Furakha tassels, serving Al Batinah North.",
    descriptionAr:
      "انطلقت الدار العائلية في صحار متخصصة في تفصيل الدشداشة العُمانية والفراخة اليدوية لخدمة أهالي شمال الباطنة.",
  },
  {
    year: "2001",
    titleEn: "Official Government Standard Mastery",
    titleAr: "إتقان المواصفات الرسمية الحكومية",
    descriptionEn:
      "Expanded tailoring standards to serve ministry officials, royal ceremonies, and weddings from Sohar across to Muscat.",
    descriptionAr:
      "توسعت معايير التفصيل لخدمة مسؤولي الوزارات والمناسبات الرسمية والأعراس من صحار إلى مسقط.",
  },
  {
    year: "2014",
    titleEn: "Japanese & Swiss Fabric Curation",
    titleAr: "استيراد الأقمشة اليابانية والسويسرية",
    descriptionEn:
      "Partnered directly with premier mills to stock genuine Toyobo, Swiss Poplin, Italian Merino Wool, and breathable linen.",
    descriptionAr:
      "شراكات مباشرة مع أعرق المصانع لتوفير أقمشة تويوبو والبوبلين السويسري والصوف الإيطالي والكتان.",
  },
  {
    year: "2026",
    titleEn: "Global 3D Bespoke Studio Launch",
    titleAr: "إطلاق استوديو التفصيل ثلاثي الأبعاد",
    descriptionEn:
      "Honoring 38 years of local trust by taking Khayat Mobin (خياط مبين) across Muscat, the GCC, UK, and USA with interactive 3D tailoring.",
    descriptionAr:
      "تتويجاً لـ ٣٨ عاماً من الثقة، ينطلق خياط مبين إلى الخليج والعالم عبر تجربة تفصيل تفاعلية ثلاثية الأبعاد.",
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
    questionEn:
      "What is the difference between an Omani Dishdasha, Emirati Kandura, Qatari Thobe, and Saudi Thobe?",
    questionAr:
      "ما الفرق بين الدشداشة العُمانية والكندورة الإماراتية والثوب القطري والثوب السعودي؟",
    answerEn:
      "The Omani Dishdasha is collarless with subtle geometric embroidery along the neckline and a signature short Furakha tassel attached to the right side. The Emirati Kandura is also collarless with wide cuffless sleeves and a long braided Tarboosh tassel hanging down the center chest. The Qatari Thobe features a tall stiff folded shirt collar and a long concealed placket ending in a crisp point. The Saudi Thobe uses a structured mandarin band collar with double vertical snaps, horizontal chest strap tabs, and buttoned barrel cuffs. Mobin Gents Tailor (خياط مبين) masters all regional cuts plus Kuwaiti Classic, Kuwaiti Contrast Trim, and Bahraini Abboodi.",
    answerAr:
      "الدشداشة العُمانية بدون ياقة وتتميز بتطريز هندسي ناعم وفراخة جانبية على اليمين. الكندورة الإماراتية بدون ياقة مع طربوش مركزي طويل وأكمام مستقيمة مفتوحة. الثوب القطري يتميز بياقة قميص مطوية متماسكة ومرد طويل مدبب. أما الثوب السعودي فيأتي بياقة واقفة بكبسين عموديين وحزامي صدر وأساور رسمية. يتقن خياط مبين جميع هذه القصات إضافة إلى الكويتي والبحريني (عبودي).",
  },
  {
    questionEn: "How do I order a custom government-standard Omani Dishdasha from Mobin Gents Tailor?",
    questionAr: "كيف أطلب دشداشة عُمانية رسمية مطابقة لمواصفات الجهات الحكومية؟",
    answerEn:
      "Open our interactive 3D Bespoke Studio, select 'Omani Government Standard', choose an approved pure white or soft ivory Japanese Toyobo or Swiss Cotton fabric, and enter your exact measurements in centimeters or inches. Every official piece obeys strict collar width, tonal embroidery, and Furakha tassel length regulations.",
    answerAr:
      "افتح استوديو التفصيل ثلاثي الأبعاد، واختر «الدشداشة العُمانية الرسمية»، ثم حدد قماش تويوبو الياباني أو القطن السويسري الأبيض/العاجي وأدخل مقاساتك الدقيقة بالسنتيمتر أو الإنش.",
  },
  {
    questionEn: "Does Mobin Gents Tailor (خياط مبين) ship internationally from Sohar, Oman?",
    questionAr: "هل يوفر خياط مبين الشحن الدولي من صحار إلى دول الخليج والعالم؟",
    answerEn:
      "Yes. Established in Sohar, Oman in 1988, we offer express doorstep delivery across Oman (Sohar & Muscat in 1–2 days), UAE, Qatar, Saudi Arabia, Bahrain, Kuwait, and worldwide shipping to the USA, UK, and Europe via DHL Express. Prices automatically convert in our currency switcher to OMR, AED, QAR, SAR, BHD, KWD, and USD.",
    answerAr:
      "نعم. نقدم شحناً سريعاً من صحار إلى مسقط وكافة ولايات السلطنة، وإلى الإمارات وقطر والسعودية والبحرين والكويت والولايات المتحدة والعالم عبر DHL مع تحويل تلقائي للعملات.",
  },
  {
    questionEn: "Can I book an in-person or home measurement in Sohar or Muscat?",
    questionAr: "هل يمكنني حجز موعد لأخذ المقاسات في صحار أو مسقط؟",
    answerEn:
      "Yes. Inside the Measurements step of our 3D Studio, select 'Book Showroom / Home Measurement (Sohar & Muscat)'. Our master tailors will confirm your preferred appointment directly via WhatsApp, with complimentary alterations anywhere in Oman.",
    answerAr:
      "نعم. ضمن خطوة المقاسات في الاستوديو ثلاثي الأبعاد، يمكنك اختيار حجز موعد في المعرض أو المنزل في صحار أو مسقط مع تعديلات مجانية داخل سلطنة عُمان.",
  },
  {
    questionEn: "Which fabrics are best for hot Gulf summers versus winter gatherings?",
    questionAr: "ما أفضل الأقمشة لصيف الخليج الحار مقارنة بمناسبات الشتاء؟",
    answerEn:
      "For summer heat in Oman, UAE, Qatar, and Saudi Arabia, we recommend lightweight Japanese Toyobo Silk-Touch (135 GSM), Batinah Summer Linen (155 GSM), or crisp Swiss Cotton Poplin (145 GSM). For winter gatherings, choose our Italian Winter Merino Twill (265 GSM) or British Executive Herringbone (240 GSM).",
    answerAr:
      "لأجواء الصيف نوصي بتويوبو الياباني (١٣٥ جرام) وكتان الباطنة الصيفي (١٥٥ جرام) والقطن السويسري (١٤٥ جرام). ولأجواء الشتاء نوصي بصوف الميرينو الإيطالي (٢٦٥ جرام) والهيرنغ بون البريطاني (٢٤٠ جرام).",
  },
];

export const GCC_COMPARISON_ROWS = [
  {
    styleEn: "Omani Dishdasha (Classic / Official)",
    styleAr: "الدشداشة العُمانية (كلاسيكي / رسمي)",
    collarEn: "Collarless round neck + Sanjaf border",
    collarAr: "دائرية بدون ياقة مع تطريز سنجاف",
    placketEn: "Vertical embroidered placket",
    placketAr: "مرد عمودي مطرز",
    tasselEn: "Short side Furakha (right chest)",
    tasselAr: "فراخة جانبية قصيرة",
    cuffEn: "Embroidered narrow hem",
    cuffAr: "أكمام مطرزة الأطراف",
  },
  {
    styleEn: "Emirati Kandura",
    styleAr: "الكندورة الإماراتية",
    collarEn: "Collarless round minimal neck",
    collarAr: "دائرية ناعمة بدون ياقة",
    placketEn: "Minimal concealed stitching",
    placketAr: "خياطة مخفية ناعمة",
    tasselEn: "Long central braided Tarboosh",
    tasselAr: "طربوش مركزي طويل",
    cuffEn: "Straight wide open sleeve",
    cuffAr: "كم مستقيم مفتوح",
  },
  {
    styleEn: "Saudi Royal Thobe",
    styleAr: "الثوب السعودي الملكي",
    collarEn: "Band collar, double vertical snaps",
    collarAr: "ياقة واقفة بكبسين عموديين",
    placketEn: "Dual horizontal chest strap tabs",
    placketAr: "حزامان أفقيان بأزرار مربعة",
    tasselEn: "None",
    tasselAr: "بدون",
    cuffEn: "Buttoned barrel shirt cuff",
    cuffAr: "أساور قميص بأزرار",
  },
  {
    styleEn: "Qatari Executive Thobe",
    styleAr: "الثوب القطري الفاخر",
    collarEn: "Tall stiff folded pointed collar",
    collarAr: "ياقة مطوية حادة ومتماسكة",
    placketEn: "Long concealed, pointed tip",
    placketAr: "مرد طويل مخفي بطرف مثلث",
    tasselEn: "None",
    tasselAr: "بدون",
    cuffEn: "Tailored cufflink-ready cuff",
    cuffAr: "أساور جاهزة لأزرار الكم",
  },
  {
    styleEn: "Kuwaiti (Classic & Contrast)",
    styleAr: "الدشداشة الكويتية (كلاسيكي وعصري)",
    collarEn: "Mandarin collar (optional piping)",
    collarAr: "ياقة صينية (مع خيار إطار متباين)",
    placketEn: "Wide concealed or exposed buttons",
    placketAr: "مرد عريض أو أزرار ظاهرة",
    tasselEn: "None (optional contrast bar-tack)",
    tasselAr: "بدون (خيار شريط سفلي)",
    cuffEn: "Open sleeve or piped cuff",
    cuffAr: "مفتوح أو أسورة بإطار متباين",
  },
  {
    styleEn: "Abboodi / Bahraini Thobe",
    styleAr: "الثوب البحريني (عبودي)",
    collarEn: "Narrow stand collar, open V-notch",
    collarAr: "ياقة واقفة ضيقة بفتحة V",
    placketEn: "Chevron V-yoke + 3 tiny buttons",
    placketAr: "خياطة V صدرية + ٣ أزرار ناعمة",
    tasselEn: "None",
    tasselAr: "بدون",
    cuffEn: "Simple open cuffless sleeve",
    cuffAr: "كم مستقيم مفتوح بدون أسورة",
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
