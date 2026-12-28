import {
  CollarButtonCount,
  CollarGapShape,
  CollarStyle,
  CuffStyle,
  PlacketStyle,
  RegionalCutId,
} from "@/lib/catalog";

export interface CutLockedRule {
  /** Exact defining feature(s) that MUST stay fixed so the thobe keeps its authentic name */
  lockedEn: string;
  lockedAr: string;
  whyEn: string;
  whyAr: string;
  /** Fixed collar style tied to this cut identity */
  fixedCollar: CollarStyle;
  /** Whether the customer may choose V-Notch vs Sharp Box gap (Abboodi / Bahraini only) */
  allowGapVariant?: boolean;
  /** Fixed collar button count when the cut name depends on it (null = selectable) */
  fixedCollarButtons?: CollarButtonCount | null;
  /** Which chest/placket styles make sense as mix-and-match options below the locked collar */
  mixMatchNoteEn: string;
  mixMatchNoteAr: string;
}

export const CUT_LOCKED_RULES: Record<RegionalCutId, CutLockedRule> = {
  "omani-classic": {
    lockedEn: "Collarless Round Neck + Sanjaf Embroidery + Side Furakha",
    lockedAr: "ياقة دائرية بدون قبة + تطريز سنجاف + فراخة جانبية",
    whyEn: "Removing the round Sanjaf & right-side Furakha changes it away from an Omani Dishdasha.",
    whyAr: "إزالة السنجاف الدائري أو الفراخة الجانبية يغيّر هوية الدشداشة العُمانية.",
    fixedCollar: "omani-round-embroidered",
    fixedCollarButtons: 0,
    mixMatchNoteEn: "Customize sleeve cuff, pocket, lower drape, embroidery color & fabric freely.",
    mixMatchNoteAr: "يمكنك تخصيص الأساور والجيوب وقصة الأسفل واللون والقماش بحرية.",
  },
  "omani-gov": {
    lockedEn: "Official White/Ivory Collarless + Regulation Tonal Sanjaf",
    lockedAr: "أبيض/عاجي رسمي بدون قبة + سنجاف هادئ معتمد",
    whyEn: "Oman ministry protocol fixes the clean tonal neckline and exact side Furakha position.",
    whyAr: "البروتوكول الرسمي العُماني يثبّت الياقة الهادئة وموضع الفراخة الدقيق.",
    fixedCollar: "omani-round-embroidered",
    fixedCollarButtons: 0,
    mixMatchNoteEn: "Approved tonal shades recommended. Customize cuff, pocket, fabric & measurements.",
    mixMatchNoteAr: "يُفضّل اختيار الدرجات الرسمية المعتمدة وتخصيص الأكمام والمقاسات.",
  },
  emirati: {
    lockedEn: "Collarless Round Neck + Long Center Tarboosh",
    lockedAr: "بدون ياقة + طربوش طويل في المنتصف",
    whyEn: "The long hanging central Tarboosh on a collarless neck defines the Emirati Kandura.",
    whyAr: "الطربوش الطويل المتدلي في منتصف الصدر بدون ياقة هو ما يميز الكندورة الإماراتية.",
    fixedCollar: "emirati-collarless",
    fixedCollarButtons: 0,
    mixMatchNoteEn: "Customize tassel color, cuff style, pocket, drape width & fabric freely.",
    mixMatchNoteAr: "يمكنك تغيير لون الطربوش والأكمام والجيوب والقماش بحرية.",
  },
  saudi: {
    lockedEn: "Mandarin Stand Collar + 2 Vertical Collar Buttons",
    lockedAr: "ياقة صينية قائمة + زرّين عموديين بالياقة",
    whyEn: "The 2 vertical collar buttons distinguish the Saudi cut from Kuwaiti 1-button cuts.",
    whyAr: "الزرّان العموديان في الياقة هما العلامة الفارقة للثوب السعودي عن الكويتي.",
    fixedCollar: "saudi-mandarin-double",
    fixedCollarButtons: 2,
    mixMatchNoteEn: "Mix chest design (dual straps or concealed), hand cuff, buttons & pocket below.",
    mixMatchNoteAr: "خصّص تصميم الصدر (حزامين أو مخفي) والأساور والأزرار والجيوب بالأسفل.",
  },
  qatari: {
    lockedEn: "Tall Stiff Folded Collar + Narrow Pointed Placket",
    lockedAr: "ياقة قميص مطوية متماسكة + مرد مدبب",
    whyEn: "The crisp tall folded collar and pointed placket define the authentic Qatari Thobe.",
    whyAr: "الياقة المطوية العالية والمرد المدبب هما هوية الثوب القطري الأصيل.",
    fixedCollar: "qatari-folded-shirt",
    fixedCollarButtons: 1,
    mixMatchNoteEn: "Customize hand cuff, pocket, buttons, lower drape & fabric freely.",
    mixMatchNoteAr: "يمكنك تخصيص الأساور والجيوب والأزرار والقماش بحرية.",
  },
  "kuwaiti-classic": {
    lockedEn: "Solid Mandarin Band Collar + 1 Collar Button (Closed)",
    lockedAr: "ياقة صينية مغلقة + زر واحد بالياقة",
    whyEn: "A closed mandarin band with 1 button identifies Kuwaiti Classic vs Saudi (2) or Abboodi (gap).",
    whyAr: "الياقة الصينية المغلقة بزر واحد تميز الكويتي الكلاسيكي عن السعودي والعبودي.",
    fixedCollar: "kuwaiti-mandarin",
    fixedCollarButtons: 1,
    mixMatchNoteEn: "Customize chest placket, sleeve cuff, pocket, buttons & lower drape below.",
    mixMatchNoteAr: "خصّص تصميم الصدر والأكمام والجيوب والقصة السفلية بالأسفل.",
  },
  "kuwaiti-gov": {
    lockedEn: "Structured Folded Shirt-Style Collar (Gov Standard)",
    lockedAr: "ياقة قميص رسمية مطوية (معيار حكومي كويتي)",
    whyEn: "Kuwaiti government standard specifically requires the crisp shirt-style folded collar.",
    whyAr: "المعيار الكويتي الرسمي يتطلب تحديداً ياقة قميص مطوية متماسكة.",
    fixedCollar: "kuwaiti-shirt-collar",
    fixedCollarButtons: null,
    mixMatchNoteEn: "Choose 1 or 2 collar buttons, chest placket, cuff, pocket & fabric below.",
    mixMatchNoteAr: "اختر زر أو زرّين بالياقة وخصّص الصدر والأكمام والقماش بالأسفل.",
  },
  "kuwaiti-contrast": {
    lockedEn: "Contrast-Piped Mandarin Collar + 1 Button + Bar-Tack",
    lockedAr: "ياقة محددة بلون متباين + زر واحد + شريط سفلي",
    whyEn: "Contrast piping along the collar edge and 1-button neck identify this Kuwaiti edition.",
    whyAr: "الإطار المتباين على الياقة وزر الياقة الواحد يميزان هذا التصميم الكويتي العصري.",
    fixedCollar: "kuwaiti-contrast-piped",
    fixedCollarButtons: 1,
    mixMatchNoteEn: "Customize contrast piping color, chest style, cuff, buttons & pocket below.",
    mixMatchNoteAr: "خصّص لون التباين وتصميم الصدر والأكمام والأزرار بالأسفل.",
  },
  "bahraini-abboodi": {
    lockedEn: "Open Center Collar Gap (V-Shape or Sharp Box)",
    lockedAr: "فتحة مفتوحة في منتصف الياقة (V أو مربعة حادة)",
    whyEn: "The front center gap is what makes it Abboodi / Bahraini — closing it turns it into Kuwaiti!",
    whyAr: "الفتحة الأمامية المفتوحة هي أصل اسم عبودي/بحريني — إغلاقها يحوّله إلى كويتي!",
    fixedCollar: "bahraini-notched",
    allowGapVariant: true,
    fixedCollarButtons: 0,
    mixMatchNoteEn:
      "Mix & match freely below: e.g. keep Abboodi V-cut collar + add Emirati Tarboosh chest or cuffed sleeves!",
    mixMatchNoteAr:
      "ادمج بحرية بالأسفل: مثلاً احتفظ بياقة عبودي المفتوحة وأضف صدر طربوش إماراتي أو أساور!",
  },
};

export const MIX_MATCH_PLACKETS: {
  id: PlacketStyle;
  en: string;
  ar: string;
  hintEn: string;
}[] = [
  { id: "bahraini-slim-buttons", en: "Abboodi 3-Btn", ar: "عبودي ٣ أزرار", hintEn: "Slim concealed" },
  { id: "emirati-minimal", en: "Emirati Chest", ar: "صدر إماراتي", hintEn: "Long tarboosh" },
  { id: "omani-embroidered", en: "Omani Sanjaf", ar: "صدر عُماني", hintEn: "Embroidered + furakha" },
  { id: "saudi-strapped", en: "Saudi Straps", ar: "حزامان سعودي", hintEn: "Dual snap tabs" },
  { id: "qatari-pointed", en: "Qatari Pointed", ar: "مرد قطري مدبب", hintEn: "Concealed tip" },
  { id: "kuwaiti-concealed", en: "Wide Concealed", ar: "مخفي عريض", hintEn: "Clean minimal" },
  { id: "kuwaiti-exposed-buttons", en: "Exposed + Bar", ar: "أزرار ظاهرة", hintEn: "3 visible buttons" },
];

export const MIX_MATCH_CUFFS: {
  id: CuffStyle;
  en: string;
  ar: string;
}[] = [
  { id: "open-straight", en: "Simple Open", ar: "مفتوح بسيط" },
  { id: "saudi-barrel", en: "Button Cuff", ar: "أسورة بأزرار" },
  { id: "qatari-tailored", en: "Tailored Cuff", ar: "أسورة مفصلة" },
  { id: "omani-embroidered", en: "Embroidered", ar: "طرف مطرز" },
  { id: "contrast-piped", en: "Contrast Piped", ar: "حافة متباينة" },
];

export const GAP_VARIANTS: { id: CollarGapShape; en: string; ar: string }[] = [
  { id: "v-notch", en: "V-Shape Cut", ar: "فتحة V" },
  { id: "sharp-box", en: "Sharp Box Cut", ar: "مربعة حادة" },
];

export const TAILOR_MEASUREMENTS = [
  { key: "length" as const, en: "Height / Length", local: "Height", ar: "الطول" },
  { key: "shoulder" as const, en: "Shoulder", local: "Kadh", ar: "الكتف" },
  { key: "neck" as const, en: "Neck / Collar", local: "Gola", ar: "الرقبة" },
  { key: "sleeve" as const, en: "Sleeve / Arm", local: "Hata", ar: "الكم" },
  { key: "chest" as const, en: "Chest", local: "Chest", ar: "الصدر" },
  { key: "waist" as const, en: "Waist", local: "Maja", ar: "الخصر" },
  { key: "cuff" as const, en: "Cuff / Wrist", local: "Cuff", ar: "المعصم" },
  { key: "bottomWidth" as const, en: "Hem / Bottom", local: "Bottom", ar: "الأسفل" },
];
