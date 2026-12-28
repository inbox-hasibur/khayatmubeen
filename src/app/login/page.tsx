"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { ArrowLeft, User, Scissors, Shield, LogIn, UserPlus, CheckCircle2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore, UserRole } from "@/store/usePortalStore";

function LoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, countryCode, cart, clearCart } = useStore();
  const { login, googleSignIn, registerCustomer, registerTailor, createOrder } =
    usePortalStore();

  const initialRole = (searchParams.get("role") as UserRole) || "customer";
  const checkoutAfter = searchParams.get("checkout") === "1";

  const [roleTab, setRoleTab] = useState<UserRole>(initialRole);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");

  useEffect(() => {
    const r = searchParams.get("role") as UserRole | null;
    if (r === "customer" || r === "tailor" || r === "admin") {
      setRoleTab(r);
      if (r === "admin") setMode("login");
    }
  }, [searchParams]);

  const finishAuthRedirect = (userRole: UserRole, approved: boolean) => {
    if (checkoutAfter && cart.length > 0 && userRole === "customer") {
      const subtotal = cart.reduce((s, i) => s + i.unitPriceOMR * i.quantity, 0);
      createOrder({
        items: cart,
        totalOMR: subtotal,
        countryCode,
        shippingAddress: "Aqar, Shinas, Oman",
        phone: phone || "",
      });
      clearCart();
      router.push("/dashboard?placed=1");
      return;
    }
    if (userRole === "admin") router.push("/admin");
    else if (userRole === "tailor") {
      if (!approved) {
        setInfo(
          lang === "ar"
            ? "تم استلام طلب تسجيلك كخياط. يرجى انتظار موافقة الإدارة."
            : "Tailor account created! Waiting for Admin approval."
        );
      }
      router.push("/tailor");
    } else router.push("/dashboard");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (mode === "login") {
      const res = login(email, password);
      if (!res.ok || !res.user) {
        setError(res.error || "Login failed.");
        return;
      }
      finishAuthRedirect(res.user.role, res.user.approved);
      return;
    }

    if (roleTab === "customer") {
      const res = registerCustomer({ name, email, password, phone });
      if (!res.ok || !res.user) {
        setError(res.error || "Registration failed.");
        return;
      }
      finishAuthRedirect("customer", true);
    } else if (roleTab === "tailor") {
      const res = registerTailor({ name, email, password, phone, specialty });
      if (!res.ok || !res.user) {
        setError(res.error || "Registration failed.");
        return;
      }
      finishAuthRedirect("tailor", false);
    }
  };

  const handleGoogle = () => {
    const user = googleSignIn();
    finishAuthRedirect(user.role, user.approved);
  };

  const fillDemo = (role: UserRole) => {
    setRoleTab(role);
    setMode("login");
    setError("");
    if (role === "admin") {
      setEmail("admin@mobintailor.om");
      setPassword("admin123");
    } else if (role === "tailor") {
      setEmail("tailor@mobintailor.om");
      setPassword("tailor123");
    } else {
      setEmail("customer@mobintailor.om");
      setPassword("customer123");
    }
  };

  return (
    <div className="sand-surface flex min-h-[82vh] items-center justify-center px-4 py-12 pb-24 lg:py-16">
      <div className="w-full max-w-lg rounded-xl border border-sand-dark bg-ivory p-6 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{lang === "ar" ? "العودة للرئيسية" : "Back to Store"}</span>
          </Link>
          <span className="font-arabicDisplay text-lg font-bold text-charcoal">
            خياط مبين
          </span>
        </div>

        <h1 className="font-display text-2xl font-medium text-charcoal sm:text-3xl">
          {mode === "login"
            ? lang === "ar"
              ? "تسجيل الدخول"
              : "Sign In to Portal"
            : roleTab === "tailor"
            ? lang === "ar"
              ? "طلب حساب خياط"
              : "Apply for Tailor Account"
            : lang === "ar"
            ? "إنشاء حساب عميل"
            : "Create Customer Account"}
        </h1>
        <p className="mt-1.5 text-xs text-muted">
          {roleTab === "admin"
            ? lang === "ar"
              ? "دخول الإدارة فقط (لا يوجد تسجيل عام)."
              : "Admin access only — public registration is disabled."
            : roleTab === "tailor"
            ? lang === "ar"
              ? "يتطلب حساب الخياط موافقة الإدارة قبل البدء في إدارة الطلبات."
              : "Tailor registrations remain pending until approved by Admin."
            : lang === "ar"
            ? "تسجيل فوري للعملاء بدون موافقة لتتبع الطلبات وإدارة المقاسات."
            : "Instant customer signup — no approval required to order & track builds."}
        </p>

        {/* Role Selector Tabs */}
        <div className="mt-6 grid grid-cols-3 gap-2 rounded-lg bg-sand p-1">
          {(
            [
              { id: "customer", icon: User, en: "Customer", ar: "عميل" },
              { id: "tailor", icon: Scissors, en: "Tailor", ar: "خياط" },
              { id: "admin", icon: Shield, en: "Admin", ar: "إدارة" },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = roleTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setRoleTab(tab.id);
                  if (tab.id === "admin") setMode("login");
                  setError("");
                }}
                className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-charcoal text-gold shadow-sm"
                    : "text-charcoal/70 hover:text-charcoal"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? tab.ar : tab.en}</span>
              </button>
            );
          })}
        </div>

        {/* Login / Register Toggle (Hidden for Admin) */}
        {roleTab !== "admin" && (
          <div className="mt-4 flex gap-4 border-b border-sand-dark text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`border-b-2 pb-2 transition ${
                mode === "login"
                  ? "border-gold text-charcoal"
                  : "border-transparent text-muted"
              }`}
            >
              {lang === "ar" ? "تسجيل الدخول" : "Login"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`border-b-2 pb-2 transition ${
                mode === "register"
                  ? "border-gold text-charcoal"
                  : "border-transparent text-muted"
              }`}
            >
              {roleTab === "tailor"
                ? lang === "ar"
                  ? "تسجيل خياط جديد"
                  : "Apply as Tailor"
                : lang === "ar"
                ? "حساب جديد"
                : "Register"}
            </button>
          </div>
        )}

        {checkoutAfter && cart.length > 0 && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-xs text-charcoal">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" />
            <span>
              {lang === "ar"
                ? "سجّل الدخول لإتمام طلبك المحفوظ في الحقيبة مباشرة."
                : "Sign in or create an account to confirm your pending bag order."}
            </span>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}
        {info && (
          <div className="mt-4 rounded-lg border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-xs text-charcoal">
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {mode === "register" && (
            <>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                  {lang === "ar" ? "الاسم الكامل" : "Full Name"}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-sand-dark px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                  {lang === "ar" ? "رقم الهاتف / واتساب" : "Phone / WhatsApp Number"}
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+968 9XXX XXXX"
                  className="w-full rounded border border-sand-dark px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              {roleTab === "tailor" && (
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                    {lang === "ar" ? "التخصص (مثال: عُماني رسمي، عبودي، كويتي)" : "Specialty"}
                  </label>
                  <input
                    required
                    type="text"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    placeholder="Omani Official, Abboodi Bahraini, Kuwaiti..."
                    className="w-full rounded border border-sand-dark px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              )}
            </>
          )}

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              {lang === "ar" ? "البريد الإلكتروني" : "Email Address"}
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-sand-dark px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              {lang === "ar" ? "كلمة المرور" : "Password"}
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded border border-sand-dark px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="btn-luxury flex w-full items-center justify-center gap-2 bg-charcoal py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:bg-obsidian"
          >
            {mode === "login" ? (
              <>
                <LogIn className="h-4 w-4" />
                <span>{lang === "ar" ? "دخول" : "Sign In"}</span>
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                <span>
                  {roleTab === "tailor"
                    ? lang === "ar"
                      ? "إرسال طلب الاعتماد"
                      : "Submit Tailor Application"
                    : lang === "ar"
                    ? "إنشاء الحساب"
                    : "Create Account"}
                </span>
              </>
            )}
          </button>
        </form>

        {/* Google Auth (Customer default) */}
        {roleTab === "customer" && (
          <div className="mt-4">
            <div className="my-3 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted">
              <span className="h-[1px] flex-1 bg-sand-dark" />
              <span>{lang === "ar" ? "أو" : "OR"}</span>
              <span className="h-[1px] flex-1 bg-sand-dark" />
            </div>
            <button
              type="button"
              onClick={handleGoogle}
              className="flex w-full items-center justify-center gap-2 rounded border border-sand-dark bg-ivory py-2.5 text-xs font-semibold text-charcoal transition hover:border-gold hover:bg-sand/50"
            >
              <span>G</span>
              <span>
                {lang === "ar" ? "المتابعة باستخدام Google" : "Continue with Google"}
              </span>
            </button>
          </div>
        )}

        {/* Quick Demo Access Hint */}
        <div className="mt-6 rounded-lg border border-sand-dark bg-sand/60 p-3.5 text-[11px]">
          <p className="mb-2 font-semibold uppercase tracking-wider text-muted">
            Demo Preview Accounts (Click to Fill)
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fillDemo("customer")}
              className="rounded border border-sand-dark bg-ivory px-2.5 py-1 font-medium text-charcoal hover:border-gold"
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => fillDemo("tailor")}
              className="rounded border border-sand-dark bg-ivory px-2.5 py-1 font-medium text-charcoal hover:border-gold"
            >
              Tailor (Approved)
            </button>
            <button
              type="button"
              onClick={() => fillDemo("admin")}
              className="rounded bg-charcoal px-2.5 py-1 font-medium text-gold"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading portal…</div>}>
      <LoginInner />
    </Suspense>
  );
}
