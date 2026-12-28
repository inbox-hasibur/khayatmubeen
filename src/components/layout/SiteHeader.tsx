"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Globe,
  ChevronDown,
  Scissors,
  Phone,
  User,
  Shield,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore } from "@/store/usePortalStore";
import { COUNTRIES, getCountry } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";
import { SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL } from "@/lib/seo";

export default function SiteHeader() {
  const pathname = usePathname();
  const {
    lang,
    toggleLang,
    countryCode,
    setCountry,
    cart,
    wishlist,
    setCartOpen,
    setSearchOpen,
  } = useStore();
  const currentUserId = usePortalStore((s) => s.currentUserId);
  const users = usePortalStore((s) => s.users);
  const currentUser = users.find((u) => u.id === currentUserId);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const country = getCountry(countryCode);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const portalHref =
    currentUser?.role === "admin"
      ? "/admin"
      : currentUser?.role === "tailor"
      ? "/tailor"
      : currentUser
      ? "/dashboard"
      : "/login";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/collections?category=omani", label: lang === "ar" ? "عُماني" : "Omani" },
    { href: "/collections?category=emirati", label: lang === "ar" ? "إماراتي" : "Emirati" },
    { href: "/collections?category=saudi", label: lang === "ar" ? "سعودي" : "Saudi" },
    { href: "/collections?category=qatari", label: lang === "ar" ? "قطري" : "Qatari" },
    { href: "/collections?category=kuwaiti", label: lang === "ar" ? "كويتي" : "Kuwaiti" },
    { href: "/collections?category=bahraini", label: lang === "ar" ? "بحريني" : "Bahraini" },
    { href: "/fabrics", label: UI_TEXT.nav.fabrics[lang] },
    { href: "/blog", label: lang === "ar" ? "المدونة" : "Blog" },
    { href: "/heritage", label: lang === "ar" ? "إرثنا" : "Heritage" },
  ];

  const announcementItems = [
    {
      en: "38 Years in Aqar, Shinas, Oman • Avg 10–15 OMR • Worldwide Express",
      ar: "٣٨ عاماً في العقر، شناص، عُمان • متوسط ١٠–١٥ ر.ع. • شحن دولي سريع",
    },
    {
      en: `Direct Tailor Line: ${SHOP_PHONE_DISPLAY} • Always Here to Help`,
      ar: `الخط المباشر للخياط: ${SHOP_PHONE_DISPLAY}`,
    },
    {
      en: "Abboodi V/Box Collar • Kuwaiti Shirt Collar • Official Omani Cut",
      ar: "عبودي بفتحة V أو مربعة • كويتي ياقة قميص • عُماني رسمي معتمد",
    },
    {
      en: "38 Years in Aqar, Shinas, Oman • Avg 10–15 OMR • Worldwide Express",
      ar: "٣٨ عاماً في العقر، شناص، عُمان • متوسط ١٠–١٥ ر.ع. • شحن دولي سريع",
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-md shadow-black/5" : ""
      }`}
    >
      {/* Top Rotating Announcement Bar */}
      <div className="overflow-hidden bg-charcoal py-1.5 text-[10px] font-medium tracking-[0.14em] text-sand sm:py-2 sm:text-[11px]">
        <div
          className={`marquee-track flex w-max items-center gap-12 whitespace-nowrap uppercase ${
            lang === "ar" ? "animate-marquee-rtl" : "animate-marquee"
          }`}
        >
          {announcementItems.map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-gold" />
              {item[lang]}
            </span>
          ))}
        </div>
      </div>

      {/* Main Header Surface */}
      <div className="border-b border-sand-dark bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-3 py-2.5 sm:px-4 md:px-8 md:py-3">
          {/* Left Controls */}
          <div className="flex items-center gap-2.5 md:gap-4">
            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen(true)}
              className="p-1 text-charcoal hover:text-gold lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              id="header-lang-toggle"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wider text-charcoal transition hover:text-gold sm:text-xs"
            >
              <Globe className="h-3.5 w-3.5 text-gold" />
              <span>{lang === "en" ? "العربية" : "EN"}</span>
            </button>

            {/* Currency Switcher */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                id="header-country-btn"
                onClick={() => setCountryMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-sand-dark px-2.5 py-1 text-xs font-medium text-charcoal transition hover:border-gold"
              >
                <span>{country.flag}</span>
                <span className="tabular-nums">
                  {lang === "ar"
                    ? `${country.currency} (${country.symbolAr})`
                    : country.currency}
                </span>
                <ChevronDown className="h-3 w-3 text-muted" />
              </button>

              {countryMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setCountryMenuOpen(false)}
                  />
                  <div className="absolute start-0 top-full z-40 mt-2 w-60 rounded-lg border border-sand-dark bg-ivory p-1.5 shadow-xl">
                    {COUNTRIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCountry(c.code);
                          setCountryMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-start text-xs transition ${
                          c.code === countryCode
                            ? "bg-sand font-semibold text-charcoal"
                            : "text-ink hover:bg-sand/60"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{c.flag}</span>
                          <span>{lang === "ar" ? c.nameAr : c.nameEn}</span>
                        </span>
                        <span className="tabular-nums text-gold-dark">{c.currency}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Direct Call Button (desktop) */}
            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              className="hidden items-center gap-1.5 text-xs font-medium text-charcoal transition hover:text-gold-dark xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold-dark" />
              <span className="tabular-nums">{SHOP_PHONE_DISPLAY}</span>
            </a>
          </div>

          {/* Prominent Bilingual Center Logo (Arabic + English BOTH visible!) */}
          <Link
            href="/"
            id="brand-logo"
            className="flex flex-col items-center text-center leading-none"
          >
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="font-arabicDisplay text-xl font-bold leading-none text-charcoal sm:text-2xl">
                خياط مبين
              </span>
              <span className="hidden h-4 w-[1px] bg-gold/60 sm:inline-block" />
              <span className="hidden font-display text-lg font-semibold tracking-[0.22em] text-charcoal sm:inline-block sm:text-xl">
                MOBIN
              </span>
            </div>
            <span className="mt-1 text-[8px] font-medium tracking-[0.26em] text-gold-dark sm:text-[9px]">
              MOBIN GENTS TAILOR • SHINAS • EST. 1988
            </span>
          </Link>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              aria-label="Call Shop"
              className="p-1 text-charcoal transition hover:text-gold sm:hidden"
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>

            <button
              type="button"
              id="header-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-1 text-charcoal transition hover:text-gold"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href={portalHref}
              id="header-account-btn"
              aria-label="Account Portal"
              className="hidden items-center gap-1.5 text-xs font-medium text-charcoal transition hover:text-gold sm:inline-flex"
            >
              <User className="h-[18px] w-[18px]" />
              <span className="hidden md:inline">
                {currentUser
                  ? currentUser.name.split(" ")[0]
                  : lang === "ar"
                  ? "دخول"
                  : "Account"}
              </span>
            </Link>

            <Link
              href="/collections"
              id="header-wishlist-btn"
              aria-label="Wishlist"
              className="relative hidden text-charcoal transition hover:text-gold md:inline-flex"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -end-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-charcoal">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              id="header-cart-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative inline-flex items-center p-1 text-charcoal transition hover:text-gold"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {totalItems > 0 && (
                <span className="absolute -end-1.5 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-charcoal px-1 text-[10px] font-semibold text-gold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Primary Navigation Row */}
        <nav aria-label="Primary Navigation" className="hidden border-t border-sand/80 lg:block">
          <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-6 px-8 py-2.5">
            <Link
              href="/customize"
              id="nav-3d-studio-cta"
              className={`btn-luxury inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                pathname === "/customize"
                  ? "bg-gold text-charcoal"
                  : "bg-charcoal text-gold hover:bg-obsidian"
              }`}
            >
              <Scissors className="h-3.5 w-3.5" />
              <span>{UI_TEXT.nav.studio[lang]}</span>
            </Link>

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition hover:text-gold-dark"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Mobile Slider Menu Drawer (includes Customer + Tailor + Admin Login option!) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[90] flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex w-80 max-w-[85vw] flex-col overflow-y-auto bg-ivory p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-sand-dark pb-4">
              <div>
                <p className="font-arabicDisplay text-xl font-bold text-charcoal">
                  خياط مبين
                </p>
                <p className="text-[10px] tracking-[0.2em] text-gold-dark">
                  MOBIN • SHINAS • EST. 1988
                </p>
              </div>
              <button
                type="button"
                aria-label="Close Menu"
                onClick={() => setMobileOpen(false)}
                className="text-charcoal hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/customize"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
              >
                <Scissors className="h-4 w-4" />
                {UI_TEXT.nav.studio[lang]}
              </Link>

              <a
                href={`tel:${SHOP_PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-sand/60 px-4 py-2.5 text-xs font-semibold text-charcoal"
              >
                <Phone className="h-3.5 w-3.5 text-gold-dark" />
                <span className="tabular-nums">{SHOP_PHONE_DISPLAY}</span>
              </a>

              <div className="mt-2 divide-y divide-sand">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 text-sm font-medium text-charcoal hover:text-gold-dark"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Account / Tailor / Admin Portal Links inside Slider Drawer */}
              <div className="mt-3 space-y-2 rounded-lg border border-sand-dark bg-sand/50 p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {lang === "ar" ? "بوابة الحسابات" : "Account & Staff Portals"}
                </p>
                <Link
                  href="/login?role=customer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded bg-ivory px-3 py-2 text-xs font-medium text-charcoal hover:text-gold-dark"
                >
                  <User className="h-3.5 w-3.5 text-gold-dark" />
                  <span>{lang === "ar" ? "حساب العميل والطلبات" : "Customer Login / Orders"}</span>
                </Link>
                <Link
                  href="/login?role=tailor"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded bg-ivory px-3 py-2 text-xs font-medium text-charcoal hover:text-gold-dark"
                >
                  <Scissors className="h-3.5 w-3.5 text-gold-dark" />
                  <span>{lang === "ar" ? "دخول / تسجيل الخياط" : "Tailor Portal (Approval Req.)"}</span>
                </Link>
                <Link
                  href="/login?role=admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded bg-charcoal px-3 py-2 text-xs font-semibold text-gold"
                >
                  <Shield className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "دخول الإدارة (Admin)" : "Admin Login"}</span>
                </Link>
              </div>
            </div>

            <div className="mt-6 border-t border-sand-dark pt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {UI_TEXT.footer.countryLabel[lang]}
              </p>
              <select
                value={countryCode}
                onChange={(e) => setCountry(e.target.value as typeof countryCode)}
                className="w-full rounded-md border border-sand-dark bg-sand/50 px-3 py-2 text-xs text-charcoal"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {lang === "ar" ? c.nameAr : c.nameEn} ({c.currency})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
