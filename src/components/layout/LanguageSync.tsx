"use client";

import { useEffect } from "react";
import { useStore } from "@/store/useStore";

export default function LanguageSync() {
  const lang = useStore((s) => s.lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return null;
}
