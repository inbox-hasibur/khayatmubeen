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
  Box,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { COUNTRIES, getCountry } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";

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

  const [mobileOpen, setMobileOpen] = useState(false);
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const country = getCountry(countryCode);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/collections?category=dishdasha", label: UI_TEXT.nav.dishdasha[lang] },
    { href: "/fabrics", label: UI_TEXT.nav.fabrics[lang] },
    { href: "/collections?category=traditional", label: UI_TEXT.nav.traditional[lang] },
    { href: "/collections?category=ready-to-wear", label: UI_TEXT.nav.readyToWear[lang] },
    { href: "/heritage", label: UI_TEXT.nav.heritage[lang] },
  ];

  const announcementItems = [...UI_TEXT.announcements, ...UI_TEXT.announcements];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-md shadow-black/5" : ""
      }`}
    >
      {/* Al Telal-style Rotating Top Announcement Bar */}
      <div className="overflow-hidden bg-charcoal py-2 text-[11px] font-medium tracking-[0.14em] text-sand">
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
        {/* Top Utility Strip (Language, Country/Currency, Search, Wishlist, Cart) */}
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 md:px-8">
          {/* Left Controls: Mobile menu + Language + Country */}
          <div className="flex items-center gap-3 md:gap-5">
            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen(true)}
              className="text-charcoal hover:text-gold lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Language Switcher */}
            <button
              type="button"
              id="header-lang-toggle"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-charcoal transition hover:text-gold"
            >
              <Globe className="h-3.5 w-3.5 text-gold" />
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </button>

            {/* Utility Country & Currency Switcher */}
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
                        <span className="tabular-nums text-gold-dark">
                          {c.currency}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Center Luxury Wordmark */}
          <Link
            href="/"
            id="brand-logo"
            className="flex flex-col items-center text-center leading-none"
          >
            <span className="font-display text-xl font-semibold tracking-[0.22em] text-charcoal sm:text-2xl">
              {lang === "ar" ? "خياط مبين" : "MOBIN"}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.3em] text-gold-dark sm:text-[10px]">
              {lang === "ar" ? "صحار • منذ ١٩٨٨" : "خياط مبين • EST. 1988"}
            </span>
          </Link>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            <button
              type="button"
              id="header-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="text-charcoal transition hover:text-gold"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/collections"
              id="header-wishlist-btn"
              aria-label="Wishlist"
              className="relative hidden text-charcoal transition hover:text-gold sm:inline-flex"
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
              className="relative inline-flex items-center gap-1.5 text-charcoal transition hover:text-gold"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {totalItems > 0 && (
                <span className="absolute -end-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-charcoal px-1 text-[10px] font-semibold text-gold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Main Navigation Row (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden border-t border-sand/80 lg:block"
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-8 px-8 py-2.5">
            {/* Highlighted 3D Bespoke Studio CTA */}
            <Link
              href="/customize"
              id="nav-3d-studio-cta"
              className={`btn-luxury inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                pathname === "/customize"
                  ? "bg-gold text-charcoal"
                  : "bg-charcoal text-gold hover:bg-obsidian"
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>{UI_TEXT.nav.studio[lang]}</span>
            </Link>

            {navItems.map((item) => {
              const isActive = pathname === item.href.split("?")[0] && item.href !== "/";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`editorial-link text-xs font-medium uppercase tracking-[0.12em] transition ${
                    isActive ? "text-gold-dark" : "text-charcoal hover:text-gold-dark"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex w-80 max-w-[85vw] flex-col bg-ivory p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-sand-dark pb-4">
              <div>
                <p className="font-display text-lg font-semibold tracking-[0.18em] text-charcoal">
                  {lang === "ar" ? "خياط مبين" : "MOBIN"}
                </p>
                <p className="text-[10px] tracking-[0.22em] text-gold-dark">
                  {UI_TEXT.brandSub[lang]}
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

            <div className="mt-6 flex flex-col gap-4">
              <Link
                href="/customize"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
              >
                <Box className="h-4 w-4" />
                {UI_TEXT.nav.studio[lang]}
              </Link>

              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-sand py-2.5 text-sm font-medium text-charcoal hover:text-gold-dark"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto border-t border-sand-dark pt-5">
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
