"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, Phone, MessageCircle, Check, Globe, ChevronDown, ArrowRight, Shield } from "lucide-react";
import { useStore } from "@/store/useStore";
import { COUNTRIES, getCountry, CountryCode } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";
import { buildWhatsAppUrl, SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL } from "@/lib/seo";

export default function SiteFooter() {
  const { lang, setLang, countryCode, setCountry } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const country = getCountry(countryCode);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal pb-20 text-sand lg:pb-0">
      {/* Newsletter Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-14 md:grid-cols-2 md:items-center md:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              {UI_TEXT.brandSub[lang]}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ivory md:text-4xl">
              {UI_TEXT.footer.newsletterTitle[lang]}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-sand/75">
              {UI_TEXT.footer.newsletterSub[lang]}
            </p>
          </div>

          <div>
            {subscribed ? (
              <div className="flex items-center gap-3 rounded-lg border border-gold/40 bg-gold/10 px-5 py-4 text-sm text-gold-light">
                <Check className="h-5 w-5 shrink-0" />
                <span>{UI_TEXT.footer.newsletterSuccess[lang]}</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={UI_TEXT.footer.newsletterPlaceholder[lang]}
                  className="flex-1 rounded-none border border-white/20 bg-white/5 px-4 py-3.5 text-sm text-ivory placeholder:text-sand/45 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-luxury inline-flex items-center justify-center gap-2 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:bg-gold-light"
                >
                  <span>{UI_TEXT.footer.newsletterCta[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Multi-Column Links */}
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
        {/* Brand Column */}
        <div className="space-y-4">
          <div>
            <p className="font-arabicDisplay text-2xl font-bold text-ivory">
              خياط مبين
            </p>
            <p className="mt-0.5 text-xs tracking-[0.22em] text-gold">
              MOBIN GENTS TAILOR
            </p>
          </div>
          <p className="text-xs leading-relaxed text-sand/70">
            {lang === "ar"
              ? "دار خياطة عُمانية عريقة تأسست عام ١٩٨٨ في العقر، شناص. نقدم تفصيل الدشداشة العُمانية وكافة القصات الخليجية بمتوسط ١٠–١٥ ر.ع. (يتغير حسب القماش والمقاس)."
              : "A heritage Omani gents tailoring house established in Aqar, Shinas in 1988. Average bespoke pricing 10–15 OMR (varies by fabric & measurements)."}
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-ivory transition hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span className="tabular-nums">{SHOP_PHONE_DISPLAY}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hello Mobin Gents Tailor (خياط مبين), I would like to inquire about custom tailoring."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-gold transition hover:text-gold-light"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{lang === "ar" ? "واتساب الاستشارة المباشرة" : "WhatsApp Master Tailor"}</span>
            </a>
          </div>
        </div>

        {/* Regional Categories Column */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {lang === "ar" ? "التصاميم الخليجية" : "Regional Styles"}
          </h3>
          <ul className="space-y-2.5 text-xs text-sand/75">
            <li><Link href="/customize?cut=omani-classic" className="hover:text-gold">{lang === "ar" ? "الدشداشة العُمانية" : "Omani Dishdasha"}</Link></li>
            <li><Link href="/customize?cut=emirati" className="hover:text-gold">{lang === "ar" ? "الكندورة الإماراتية" : "Emirati Kandura"}</Link></li>
            <li><Link href="/customize?cut=saudi" className="hover:text-gold">{lang === "ar" ? "الثوب السعودي" : "Saudi Royal Thobe"}</Link></li>
            <li><Link href="/customize?cut=qatari" className="hover:text-gold">{lang === "ar" ? "الثوب القطري" : "Qatari Executive Thobe"}</Link></li>
            <li><Link href="/customize?cut=kuwaiti-gov" className="hover:text-gold">{lang === "ar" ? "الكويتي الرسمي (ياقة قميص)" : "Kuwaiti Gov Shirt Collar"}</Link></li>
            <li><Link href="/customize?cut=bahraini-abboodi" className="hover:text-gold">{lang === "ar" ? "عبودي / بحريني" : "Abboodi / Bahraini"}</Link></li>
          </ul>
        </div>

        {/* House & Portal Links */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {lang === "ar" ? "الدار وبوابة الحسابات" : "House & Portals"}
          </h3>
          <ul className="space-y-2.5 text-xs text-sand/75">
            <li><Link href="/customize" className="hover:text-gold">{UI_TEXT.nav.studio[lang]}</Link></li>
            <li><Link href="/fabrics" className="hover:text-gold">{UI_TEXT.nav.fabrics[lang]}</Link></li>
            <li><Link href="/blog" className="hover:text-gold">{lang === "ar" ? "المدونة ودليل الثياب" : "Thobe Guide & Blog"}</Link></li>
            <li><Link href="/heritage" className="hover:text-gold">{UI_TEXT.nav.heritage[lang]}</Link></li>
            <li><Link href="/login?role=customer" className="hover:text-gold">{lang === "ar" ? "حساب العميل والطلبات" : "Customer Portal & Orders"}</Link></li>
            <li><Link href="/login?role=tailor" className="hover:text-gold">{lang === "ar" ? "بوابة الخياطين" : "Tailor Portal"}</Link></li>
            <li>
              <Link href="/login?role=admin" className="inline-flex items-center gap-1.5 text-gold hover:text-gold-light">
                <Shield className="h-3 w-3" />
                <span>{lang === "ar" ? "دخول الإدارة" : "Admin Login"}</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Aqar, Shinas Flagship ONLY (no opening hours) */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {lang === "ar" ? "موقعنا الرئيسي" : "Flagship Location"}
          </h3>
          <ul className="space-y-3 text-xs leading-relaxed text-sand/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {lang === "ar"
                  ? "العقر، شناص، شمال الباطنة، سلطنة عُمان (فرع العقر، شناص فقط حالياً مع شحن دولي)"
                  : "Aqar, Shinas, Al Batinah North, Sultanate of Oman (Aqar, Shinas flagship only — worldwide shipping)"}
              </span>
            </li>
            <li className="text-[11px] text-sand/60">
              {lang === "ar"
                ? "للاستفسار أو تأكيد المقاس، اتصل بنا مباشرة أو تواصل عبر واتساب في أي وقت."
                : "Call or WhatsApp our Aqar, Shinas tailors directly anytime for custom orders, urgent fittings, or measurements."}
            </li>
          </ul>

          {/* Payment Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[country.currency, "VISA", "MASTERCARD", "APPLE PAY", "DHL"].map((badge) => (
              <span
                key={badge}
                className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-sand/85"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar — Al Telal-Style Country & Currency Selector */}
      <div className="border-t border-white/10 bg-obsidian">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row md:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="relative flex items-center">
              <Globe className="pointer-events-none absolute start-3 h-3.5 w-3.5 text-gold" />
              <select
                id="footer-country-selector"
                aria-label="Select shipping country and currency"
                value={countryCode}
                onChange={(e) => setCountry(e.target.value as CountryCode)}
                className="appearance-none rounded-md border border-white/20 bg-charcoal py-2 pe-9 ps-9 text-xs font-medium text-ivory transition hover:border-gold focus:border-gold focus:outline-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {lang === "ar" ? c.nameAr : c.nameEn} (
                    {lang === "ar" ? `${c.currency} ${c.symbolAr}` : c.currency})
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute end-3 h-3.5 w-3.5 text-sand/60" />
            </div>

            <div className="relative flex items-center">
              <select
                id="footer-lang-selector"
                aria-label="Select language"
                value={lang}
                onChange={(e) => setLang(e.target.value as "en" | "ar")}
                className="appearance-none rounded-md border border-white/20 bg-charcoal py-2 pe-8 ps-3 text-xs font-medium text-ivory transition hover:border-gold focus:border-gold focus:outline-none"
              >
                <option value="en">English</option>
                <option value="ar">العربية (RTL)</option>
              </select>
              <ChevronDown className="pointer-events-none absolute end-2.5 h-3.5 w-3.5 text-sand/60" />
            </div>

            <span className="text-[11px] text-sand/55">
              {lang === "ar" ? country.shippingDaysAr : country.shippingDaysEn}
            </span>
          </div>

          <p className="text-center text-[11px] text-sand/55">
            {UI_TEXT.footer.rights[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
