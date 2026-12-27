export type CountryCode = "OM" | "AE" | "QA" | "SA" | "BH" | "KW" | "US";

export interface CountryCurrency {
  code: CountryCode;
  currency: "OMR" | "AED" | "QAR" | "SAR" | "BHD" | "KWD" | "USD";
  symbolEn: string;
  symbolAr: string;
  decimals: number;
  /** Exchange rate relative to 1 OMR (base currency) */
  rateFromOMR: number;
  nameEn: string;
  nameAr: string;
  flag: string;
  freeShippingThresholdOMR: number;
  shippingDaysEn: string;
  shippingDaysAr: string;
}

export const COUNTRIES: CountryCurrency[] = [
  {
    code: "OM",
    currency: "OMR",
    symbolEn: "OMR",
    symbolAr: "ر.ع.",
    decimals: 3,
    rateFromOMR: 1,
    nameEn: "Oman",
    nameAr: "سلطنة عُمان",
    flag: "🇴🇲",
    freeShippingThresholdOMR: 35,
    shippingDaysEn: "1–2 Days (Sohar & Muscat)",
    shippingDaysAr: "١–٢ يوم (صحار ومسقط)",
  },
  {
    code: "AE",
    currency: "AED",
    symbolEn: "AED",
    symbolAr: "د.إ",
    decimals: 2,
    rateFromOMR: 9.54,
    nameEn: "United Arab Emirates",
    nameAr: "الإمارات العربية المتحدة",
    flag: "🇦🇪",
    freeShippingThresholdOMR: 45,
    shippingDaysEn: "2–3 Express Days",
    shippingDaysAr: "٢–٣ أيام شحن سريع",
  },
  {
    code: "QA",
    currency: "QAR",
    symbolEn: "QAR",
    symbolAr: "ر.ق",
    decimals: 2,
    rateFromOMR: 9.46,
    nameEn: "Qatar",
    nameAr: "قطر",
    flag: "🇶🇦",
    freeShippingThresholdOMR: 50,
    shippingDaysEn: "2–4 Express Days",
    shippingDaysAr: "٢–٤ أيام شحن سريع",
  },
  {
    code: "SA",
    currency: "SAR",
    symbolEn: "SAR",
    symbolAr: "ر.س",
    decimals: 2,
    rateFromOMR: 9.74,
    nameEn: "Saudi Arabia",
    nameAr: "المملكة العربية السعودية",
    flag: "🇸🇦",
    freeShippingThresholdOMR: 50,
    shippingDaysEn: "3–5 Express Days",
    shippingDaysAr: "٣–٥ أيام شحن سريع",
  },
  {
    code: "BH",
    currency: "BHD",
    symbolEn: "BHD",
    symbolAr: "د.ب",
    decimals: 3,
    rateFromOMR: 0.98,
    nameEn: "Bahrain",
    nameAr: "البحرين",
    flag: "🇧🇭",
    freeShippingThresholdOMR: 45,
    shippingDaysEn: "2–4 Express Days",
    shippingDaysAr: "٢–٤ أيام شحن سريع",
  },
  {
    code: "KW",
    currency: "KWD",
    symbolEn: "KWD",
    symbolAr: "د.ك",
    decimals: 3,
    rateFromOMR: 0.8,
    nameEn: "Kuwait",
    nameAr: "الكويت",
    flag: "🇰🇼",
    freeShippingThresholdOMR: 50,
    shippingDaysEn: "3–4 Express Days",
    shippingDaysAr: "٣–٤ أيام شحن سريع",
  },
  {
    code: "US",
    currency: "USD",
    symbolEn: "USD",
    symbolAr: "$",
    decimals: 2,
    rateFromOMR: 2.6,
    nameEn: "United States",
    nameAr: "الولايات المتحدة",
    flag: "🇺🇸",
    freeShippingThresholdOMR: 80,
    shippingDaysEn: "4–7 DHL Express",
    shippingDaysAr: "٤–٧ أيام عبر DHL السريع",
  },
];

export const DEFAULT_COUNTRY_CODE: CountryCode = "OM";

export function getCountry(code: CountryCode): CountryCurrency {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
}

export function convertFromOMR(amountOMR: number, code: CountryCode): number {
  const country = getCountry(code);
  return amountOMR * country.rateFromOMR;
}

export function formatPrice(
  amountOMR: number,
  code: CountryCode,
  lang: "en" | "ar" = "en"
): string {
  const country = getCountry(code);
  const converted = amountOMR * country.rateFromOMR;
  const formattedNumber = converted.toLocaleString("en-US", {
    minimumFractionDigits: country.decimals === 3 ? 2 : 0,
    maximumFractionDigits: country.decimals === 3 ? 2 : 0,
  });

  if (country.currency === "OMR" || country.currency === "BHD" || country.currency === "KWD") {
    const exact = converted.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 3,
    });
    return lang === "ar" ? `${exact} ${country.symbolAr}` : `${exact} ${country.symbolEn}`;
  }

  return lang === "ar"
    ? `${formattedNumber} ${country.symbolAr}`
    : `${country.symbolEn} ${formattedNumber}`;
}

export function formatExactPrice(
  amountOMR: number,
  code: CountryCode,
  lang: "en" | "ar" = "en"
): string {
  const country = getCountry(code);
  const converted = amountOMR * country.rateFromOMR;
  const formattedNumber = converted.toLocaleString("en-US", {
    minimumFractionDigits: country.decimals,
    maximumFractionDigits: country.decimals,
  });
  return lang === "ar"
    ? `${formattedNumber} ${country.symbolAr}`
    : `${formattedNumber} ${country.symbolEn}`;
}
