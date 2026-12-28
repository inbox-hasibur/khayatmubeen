"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CountryCode, DEFAULT_COUNTRY_CODE } from "@/lib/countries";
import {
  ButtonMaterial,
  CollarButtonCount,
  CollarGapShape,
  CollarStyle,
  CuffStyle,
  LowerDrapeStyle,
  PlacketStyle,
  PocketStyle,
  REGIONAL_CUTS,
  RegionalCutId,
} from "@/lib/catalog";
import { Lang } from "@/lib/i18n";

export interface Measurements {
  length: string;
  chest: string;
  waist: string;
  shoulder: string;
  sleeve: string;
  neck: string;
  cuff: string;
  bottomWidth: string;
}

export interface CustomBuildConfig {
  cutId: RegionalCutId;
  fabricId: string;
  colorHex: string;
  collarStyle: CollarStyle;
  collarGapShape: CollarGapShape;
  collarButtonCount: CollarButtonCount;
  lowerDrapeStyle: LowerDrapeStyle;
  placketStyle: PlacketStyle;
  buttonMaterial: ButtonMaterial;
  cuffStyle: CuffStyle;
  pocketStyle: PocketStyle;
  tasselColor: string;
  trimColor: string;
  embroideryColor: string;
  sizeMode: "standard" | "custom";
  standardSize: "S" | "M" | "L" | "XL" | "2XL" | "3XL";
  unit: "cm" | "in";
  measurements: Measurements;
  homeAppointment: boolean;
  appointmentCity: "Shinas";
  customerNote: string;
}

export interface CartItem {
  id: string;
  type: "ready-made" | "custom-3d";
  nameEn: string;
  nameAr: string;
  image: string;
  unitPriceOMR: number;
  quantity: number;
  sizeLabel: string;
  colorHex?: string;
  customConfig?: CustomBuildConfig;
  detailsSummary?: string[];
}

export const DEFAULT_CONFIG: CustomBuildConfig = {
  cutId: "omani-classic",
  fabricId: "toyobo-super-white",
  colorHex: "#FAF9F6",
  collarStyle: "omani-round-embroidered",
  collarGapShape: "none",
  collarButtonCount: 0,
  lowerDrapeStyle: "classic-straight",
  placketStyle: "omani-embroidered",
  buttonMaterial: "pearl",
  cuffStyle: "omani-embroidered",
  pocketStyle: "side-only",
  tasselColor: "#6B1D2A",
  trimColor: "#6B1D2A",
  embroideryColor: "#6B1D2A",
  sizeMode: "standard",
  standardSize: "L",
  unit: "in",
  measurements: {
    length: "58",
    chest: "24",
    waist: "23",
    shoulder: "18.5",
    sleeve: "25",
    neck: "16",
    cuff: "9",
    bottomWidth: "28",
  },
  homeAppointment: false,
  appointmentCity: "Shinas",
  customerNote: "",
};

function convertMeasurementValue(value: string, from: "in" | "cm", to: "in" | "cm"): string {
  const num = parseFloat(value);
  if (Number.isNaN(num) || from === to) return value;
  const converted = from === "in" ? num * 2.54 : num / 2.54;
  return (Math.round(converted * 2) / 2).toString();
}

interface ImageViewerState {
  src: string;
  alt: string;
}

interface AppState {
  lang: Lang;
  countryCode: CountryCode;
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  quickViewProductId: string | null;
  imageViewer: ImageViewerState | null;
  config: CustomBuildConfig;

  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  setCountry: (code: CountryCode) => void;

  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQty: (id: string, delta: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProductId: (id: string | null) => void;
  openImageViewer: (src: string, alt: string) => void;
  closeImageViewer: () => void;

  setCut: (cutId: RegionalCutId) => void;
  updateConfig: (patch: Partial<CustomBuildConfig>) => void;
  switchUnit: (nextUnit: "cm" | "in") => void;
  updateMeasurement: (key: keyof Measurements, value: string) => void;
  resetConfig: () => void;
  hydrateConfig: (partial: Partial<CustomBuildConfig>) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      lang: "en",
      countryCode: DEFAULT_COUNTRY_CODE,
      cart: [],
      wishlist: [],
      cartOpen: false,
      searchOpen: false,
      quickViewProductId: null,
      imageViewer: null,
      config: DEFAULT_CONFIG,

      setLang: (lang) => set({ lang }),
      toggleLang: () => set((s) => ({ lang: s.lang === "en" ? "ar" : "en" })),
      setCountry: (countryCode) => set({ countryCode }),

      addToCart: (item) =>
        set((s) => {
          const existing = s.cart.find((c) => c.id === item.id);
          if (existing) {
            return {
              cart: s.cart.map((c) =>
                c.id === item.id ? { ...c, quantity: c.quantity + item.quantity } : c
              ),
              cartOpen: true,
            };
          }
          return { cart: [...s.cart, item], cartOpen: true };
        }),

      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),

      updateCartQty: (id, delta) =>
        set((s) => ({
          cart: s.cart
            .map((c) =>
              c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
            )
            .filter((c) => c.quantity > 0),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) =>
        set((s) => ({
          wishlist: s.wishlist.includes(productId)
            ? s.wishlist.filter((id) => id !== productId)
            : [...s.wishlist, productId],
        })),

      setCartOpen: (cartOpen) => set({ cartOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      setQuickViewProductId: (quickViewProductId) => set({ quickViewProductId }),
      openImageViewer: (src, alt) => set({ imageViewer: { src, alt } }),
      closeImageViewer: () => set({ imageViewer: null }),

      setCut: (cutId) =>
        set((s) => {
          const cut = REGIONAL_CUTS.find((c) => c.id === cutId);
          if (!cut) return s;
          return {
            config: {
              ...s.config,
              cutId,
              collarStyle: cut.defaultCollar,
              collarGapShape: cut.defaultGapShape,
              collarButtonCount: cut.defaultCollarButtons,
              lowerDrapeStyle: cut.defaultLowerDrape,
              placketStyle: cut.defaultPlacket,
              buttonMaterial: cut.defaultButton,
              cuffStyle: cut.defaultCuff,
              pocketStyle: cut.defaultPocket,
              colorHex: cut.defaultColor,
              tasselColor: cut.defaultTasselColor,
              trimColor: cut.defaultTrimColor,
              embroideryColor: cut.defaultEmbroideryColor,
            },
          };
        }),

      updateConfig: (patch) =>
        set((s) => ({ config: { ...s.config, ...patch } })),

      switchUnit: (nextUnit) =>
        set((s) => {
          if (s.config.unit === nextUnit) return s;
          const from = s.config.unit;
          const m = s.config.measurements;
          return {
            config: {
              ...s.config,
              unit: nextUnit,
              measurements: {
                length: convertMeasurementValue(m.length, from, nextUnit),
                chest: convertMeasurementValue(m.chest, from, nextUnit),
                waist: convertMeasurementValue(m.waist, from, nextUnit),
                shoulder: convertMeasurementValue(m.shoulder, from, nextUnit),
                sleeve: convertMeasurementValue(m.sleeve, from, nextUnit),
                neck: convertMeasurementValue(m.neck, from, nextUnit),
                cuff: convertMeasurementValue(m.cuff, from, nextUnit),
                bottomWidth: convertMeasurementValue(m.bottomWidth, from, nextUnit),
              },
            },
          };
        }),

      updateMeasurement: (key, value) =>
        set((s) => ({
          config: {
            ...s.config,
            measurements: { ...s.config.measurements, [key]: value },
          },
        })),

      resetConfig: () => set({ config: DEFAULT_CONFIG }),

      hydrateConfig: (partial) =>
        set((s) => ({ config: { ...s.config, ...partial } })),
    }),
    {
      name: "mobin-gents-tailor-store-v2",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        lang: state.lang,
        countryCode: state.countryCode,
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
);
