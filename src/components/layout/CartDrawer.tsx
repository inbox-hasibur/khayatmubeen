"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Truck,
  ShoppingBag,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore } from "@/store/usePortalStore";
import { formatExactPrice, getCountry } from "@/lib/countries";
import { UI_TEXT } from "@/lib/i18n";
import { buildWhatsAppUrl, SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL } from "@/lib/seo";

export default function CartDrawer() {
  const router = useRouter();
  const {
    lang,
    countryCode,
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();
  const { currentUserId, users, createOrder } = usePortalStore();
  const currentUser = users.find((u) => u.id === currentUserId);

  if (!cartOpen) return null;

  const country = getCountry(countryCode);
  const subtotalOMR = cart.reduce(
    (sum, item) => sum + item.unitPriceOMR * item.quantity,
    0
  );
  const thresholdOMR = country.freeShippingThresholdOMR;
  const remainingOMR = Math.max(0, thresholdOMR - subtotalOMR);
  const progressPct = Math.min(100, (subtotalOMR / thresholdOMR) * 100);

  const handlePlaceOnlineOrder = () => {
    setCartOpen(false);
    if (!currentUser) {
      router.push("/login?next=/dashboard&checkout=1");
      return;
    }
    createOrder({
      items: cart,
      totalOMR: subtotalOMR,
      countryCode,
      shippingAddress: currentUser.address || "Sohar, Oman",
      phone: currentUser.phone || "",
    });
    clearCart();
    router.push("/dashboard?placed=1");
  };

  const handleWhatsAppCheckout = () => {
    const lines = [
      `Hello Mobin Gents Tailor (خياط مبين)!`,
      `I would like to confirm my order (${country.nameEn} • ${country.currency}):`,
      ``,
      ...cart.map((item, idx) => {
        const specs = item.detailsSummary?.length
          ? `\n   Specs: ${item.detailsSummary.join(" | ")}`
          : "";
        return `${idx + 1}. ${item.nameEn} (${item.sizeLabel}) x${item.quantity} — ${formatExactPrice(
          item.unitPriceOMR * item.quantity,
          countryCode,
          "en"
        )}${specs}`;
      }),
      ``,
      `Estimated Subtotal: ${formatExactPrice(subtotalOMR, countryCode, "en")} (approx., varies by fabric/measurements)`,
      `Delivery Estimate: ${country.shippingDaysEn}`,
    ];
    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sand-dark px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-gold-dark" />
            <h2 className="font-display text-lg font-semibold text-charcoal">
              {UI_TEXT.cart.title[lang]} ({cart.reduce((a, i) => a + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close Cart"
            onClick={() => setCartOpen(false)}
            className="text-muted transition hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="border-b border-sand bg-sand/60 px-6 py-3">
          <div className="mb-1.5 flex items-center gap-2 text-xs text-charcoal">
            <Truck className="h-3.5 w-3.5 text-gold-dark" />
            {remainingOMR === 0 ? (
              <span className="font-semibold text-gold-dark">
                {UI_TEXT.cart.freeShippingUnlocked[lang]}
              </span>
            ) : (
              <span>
                {lang === "ar" ? "أضف " : "Spend "}
                <strong className="tabular-nums">
                  {formatExactPrice(remainingOMR, countryCode, lang)}
                </strong>
                {lang === "ar"
                  ? " إضافية للشحن السريع المجاني"
                  : " more for Free Express Shipping"}
              </span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand-dark">
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sand">
                <ShoppingBag className="h-7 w-7 text-gold-dark" />
              </div>
              <p className="text-sm text-muted">{UI_TEXT.cart.empty[lang]}</p>
              <Link
                href="/customize"
                onClick={() => setCartOpen(false)}
                className="btn-luxury mt-5 rounded-full bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
              >
                {UI_TEXT.cart.emptyCta[lang]}
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 border-b border-sand pb-4 last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={lang === "ar" ? item.nameAr : item.nameEn}
                    className="h-24 w-20 shrink-0 rounded object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-charcoal">
                          {lang === "ar" ? item.nameAr : item.nameEn}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {item.type === "custom-3d"
                            ? lang === "ar"
                              ? "تفصيل ثلاثي الأبعاد"
                              : "3D Bespoke Build"
                            : lang === "ar"
                            ? "جاهز للارتداء"
                            : "Ready-to-Wear"}{" "}
                          • {item.sizeLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="text-muted transition hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {item.detailsSummary && item.detailsSummary.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.detailsSummary.slice(0, 4).map((d, i) => (
                          <span
                            key={i}
                            className="rounded bg-sand px-1.5 py-0.5 text-[10px] text-ink"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-sand-dark">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          className="p-1.5 text-charcoal hover:bg-sand"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[28px] text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, 1)}
                          className="p-1.5 text-charcoal hover:bg-sand"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums text-charcoal">
                        {formatExactPrice(
                          item.unitPriceOMR * item.quantity,
                          countryCode,
                          lang
                        )}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals: Place Order Online + WhatsApp + Call */}
        {cart.length > 0 && (
          <div className="border-t border-sand-dark bg-sand/40 px-6 py-5">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted">{UI_TEXT.cart.subtotal[lang]}</span>
              <span className="font-display text-xl font-semibold tabular-nums text-charcoal">
                {formatExactPrice(subtotalOMR, countryCode, lang)}
              </span>
            </div>
            <p className="mb-3 text-[11px] text-muted">
              {country.flag} {lang === "ar" ? country.shippingDaysAr : country.shippingDaysEn}
            </p>

            <div className="space-y-2">
              <button
                type="button"
                id="cart-place-online-order"
                onClick={handlePlaceOnlineOrder}
                className="btn-luxury flex w-full items-center justify-center gap-2 bg-charcoal py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:bg-obsidian"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {currentUser
                    ? lang === "ar"
                      ? "إتمام الطلب الآن"
                      : "Place Online Order"
                    : lang === "ar"
                    ? "تسجيل الدخول وإتمام الطلب"
                    : "Login & Place Online Order"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppCheckout}
                className="flex w-full items-center justify-center gap-2 border border-charcoal/25 bg-ivory py-3 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal transition hover:border-gold hover:bg-sand/60"
              >
                <MessageCircle className="h-4 w-4 text-gold-dark" />
                <span>{UI_TEXT.cart.whatsappCheckout[lang]}</span>
              </button>

              <a
                href={`tel:${SHOP_PHONE_TEL}`}
                className="flex w-full items-center justify-center gap-1.5 pt-1 text-[11px] font-medium text-muted hover:text-gold-dark"
              >
                <Phone className="h-3.5 w-3.5 text-gold-dark" />
                <span className="tabular-nums">{SHOP_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
