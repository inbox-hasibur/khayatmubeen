"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CountryCode, DEFAULT_COUNTRY_CODE } from "@/lib/countries";
import {
  ButtonMaterial,
  CollarStyle,
  CuffStyle,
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
}

export interface CustomBuildConfig {
  cutId: RegionalCutId;
  fabricId: string;
  colorHex: string;
  collarStyle: CollarStyle;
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
  appointmentCity: "Sohar" | "Muscat";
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
  },
  homeAppointment: false,
  appointmentCity: "Sohar",
  customerNote: "",
};

interface AppState {
  lang: Lang;
  countryCode: CountryCode;
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  quickViewProductId: string | null;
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

  setCut: (cutId: RegionalCutId) => void;
  updateConfig: (patch: Partial<CustomBuildConfig>) => void;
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

      setCut: (cutId) =>
        set((s) => {
          const cut = REGIONAL_CUTS.find((c) => c.id === cutId);
          if (!cut) return s;
          return {
            config: {
              ...s.config,
              cutId,
              collarStyle: cut.defaultCollar,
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
      name: "mobin-gents-tailor-store-v1",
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
