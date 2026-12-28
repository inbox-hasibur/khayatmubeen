"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import {
  LogOut,
  Phone,
  MessageCircle,
  Edit3,
  Clock,
  CheckCircle2,
  Package,
  Scissors,
  User,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore } from "@/store/usePortalStore";
import { formatExactPrice } from "@/lib/countries";
import { buildWhatsAppUrl, SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL } from "@/lib/seo";

function CustomerDashboardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justPlaced = searchParams.get("placed") === "1";

  const { lang, countryCode } = useStore();
  const {
    users,
    currentUserId,
    orders,
    logout,
    updateProfile,
    editOrderDirectly,
    submitUpdateRequest,
  } = usePortalStore();

  const user = users.find((u) => u.id === currentUserId);

  const [tab, setTab] = useState<"orders" | "profile">("orders");
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState(user?.address ?? "");
  const [savedNotice, setSavedNotice] = useState(false);

  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [reqMsg, setReqMsg] = useState("");
  const [editNotes, setEditNotes] = useState("");

  if (!user) {
    return (
      <div className="sand-surface flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <User className="mb-3 h-10 w-10 text-gold-dark" />
        <h1 className="font-display text-2xl font-medium text-charcoal">
          {lang === "ar" ? "سجّل الدخول لعرض طلباتك" : "Sign In to Access Your Dashboard"}
        </h1>
        <Link
          href="/login?role=customer"
          className="btn-luxury mt-5 rounded-full bg-charcoal px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
        >
          {lang === "ar" ? "تسجيل الدخول" : "Go to Login"}
        </Link>
      </div>
    );
  }

  const myOrders = orders.filter(
    (o) => o.customerId === user.id || o.customerEmail === user.email
  );

  const canDirectEdit = (createdAt: string, status: string) => {
    const ageHours = (Date.now() - new Date(createdAt).getTime()) / 3600000;
    return ageHours < 24 && (status === "Pending" || status === "Confirmed");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, address });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div className="sand-surface min-h-[82vh] px-4 py-10 pb-24 md:px-8 lg:py-14">
      <div className="mx-auto max-w-5xl">
        {/* Top Greeting Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand-dark pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              {lang === "ar" ? "بوابة العميل" : "CUSTOMER PORTAL"}
            </p>
            <h1 className="font-display text-3xl font-medium text-charcoal">
              {lang === "ar" ? `أهلاً، ${user.name}` : `Welcome, ${user.name}`}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-ivory px-4 py-2 text-xs font-semibold text-charcoal"
            >
              <Phone className="h-3.5 w-3.5 text-gold-dark" />
              <span className="tabular-nums">{SHOP_PHONE_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-sand-dark bg-ivory px-4 py-2 text-xs font-medium text-muted hover:text-charcoal"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{lang === "ar" ? "خروج" : "Logout"}</span>
            </button>
          </div>
        </div>

        {justPlaced && (
          <div className="mb-6 flex items-center gap-2.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>
              {lang === "ar"
                ? "تم استلام طلبك بنجاح! يمكنك تعديله خلال ٢٤ ساعة قبل بدء الخياطة أو الاتصال بالخياط."
                : "Order placed successfully! You can edit it directly within 24 hours before stitching begins."}
            </span>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6 flex gap-3">
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] ${
              tab === "orders"
                ? "bg-charcoal text-gold"
                : "border border-sand-dark bg-ivory text-charcoal"
            }`}
          >
            {lang === "ar" ? `طلباتي (${myOrders.length})` : `My Orders (${myOrders.length})`}
          </button>
          <button
            type="button"
            onClick={() => {
              setName(user.name);
              setPhone(user.phone);
              setAddress(user.address);
              setTab("profile");
            }}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] ${
              tab === "profile"
                ? "bg-charcoal text-gold"
                : "border border-sand-dark bg-ivory text-charcoal"
            }`}
          >
            {lang === "ar" ? "تعديل الملف الشخصي" : "Editable Profile"}
          </button>
          <Link
            href="/customize"
            className="ms-auto inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
          >
            <Scissors className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "طلب تفصيل جديد" : "New Custom Order"}</span>
          </Link>
        </div>

        {/* ORDERS TAB */}
        {tab === "orders" && (
          <div className="space-y-4">
            {myOrders.length === 0 ? (
              <div className="rounded-xl border border-sand-dark bg-ivory p-10 text-center">
                <Package className="mx-auto mb-3 h-8 w-8 text-gold-dark" />
                <p className="text-sm text-muted">
                  {lang === "ar" ? "لا توجد طلبات بعد." : "No orders yet. Build your first bespoke thobe!"}
                </p>
              </div>
            ) : (
              myOrders.map((order) => {
                const editable = canDirectEdit(order.createdAt, order.status);
                const expanded = activeOrderId === order.id;

                return (
                  <div
                    key={order.id}
                    className="rounded-xl border border-sand-dark bg-ivory p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sand pb-3">
                      <div>
                        <p className="text-xs font-bold tracking-wider text-gold-dark">
                          #{order.orderNumber}
                        </p>
                        <p className="text-[11px] text-muted">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-charcoal px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
                          {order.status}
                        </span>
                        <span className="font-display text-lg font-semibold tabular-nums text-charcoal">
                          {formatExactPrice(order.totalOMR, countryCode, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.nameEn}
                            className="h-14 w-12 rounded object-cover"
                          />
                          <div>
                            <p className="text-xs font-semibold text-charcoal">
                              {lang === "ar" ? item.nameAr : item.nameEn} ×{item.quantity}
                            </p>
                            <p className="text-[11px] text-muted">
                              {item.sizeLabel}
                              {item.detailsSummary?.length
                                ? ` • ${item.detailsSummary.join(" | ")}`
                                : ""}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <p className="mt-3 rounded bg-sand/70 px-3 py-2 text-xs text-ink">
                        <strong>Note:</strong> {order.notes}
                      </p>
                    )}

                    {/* Update Requests History */}
                    {order.updateRequests.length > 0 && (
                      <div className="mt-3 space-y-1.5">
                        {order.updateRequests.map((req) => (
                          <div
                            key={req.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded border border-gold/30 bg-gold/5 px-3 py-2 text-xs"
                          >
                            <span>
                              <strong>Update Request:</strong> {req.message}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                                req.status === "approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : req.status === "rejected"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {req.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-sand pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveOrderId(expanded ? null : order.id);
                          setEditNotes(order.notes ?? "");
                          setReqMsg("");
                        }}
                        className="inline-flex items-center gap-1.5 rounded border border-sand-dark px-3 py-1.5 text-xs font-medium text-charcoal hover:border-gold"
                      >
                        <Edit3 className="h-3.5 w-3.5 text-gold-dark" />
                        <span>
                          {editable
                            ? lang === "ar"
                              ? "تعديل مباشر (خلال ٢٤ ساعة)"
                              : "Edit Order (24h Window)"
                            : lang === "ar"
                            ? "إرسال طلب تعديل للخياط"
                            : "Request Tailor Update"}
                        </span>
                      </button>

                      <a
                        href={`tel:${SHOP_PHONE_TEL}`}
                        className="inline-flex items-center gap-1.5 rounded border border-sand-dark px-3 py-1.5 text-xs text-muted hover:text-charcoal"
                      >
                        <Phone className="h-3.5 w-3.5 text-gold-dark" />
                        <span>Call Shop</span>
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello Mobin Gents Tailor, question about Order #${order.orderNumber}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border border-sand-dark px-3 py-1.5 text-xs text-muted hover:text-charcoal"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-gold-dark" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    {expanded && (
                      <div className="mt-4 rounded-lg bg-sand/60 p-4">
                        {editable ? (
                          <div className="space-y-2.5">
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-gold-dark">
                              <Clock className="h-3.5 w-3.5" />
                              Direct edit unlocked (within 24h before stitching starts)
                            </p>
                            <textarea
                              rows={2}
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              placeholder="Update collar, sleeve, or delivery notes..."
                              className="w-full rounded border border-sand-dark bg-ivory p-2.5 text-xs focus:border-gold focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                editOrderDirectly(order.id, { notes: editNotes });
                                setActiveOrderId(null);
                              }}
                              className="rounded bg-charcoal px-4 py-2 text-xs font-semibold text-gold"
                            >
                              Save Changes
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            <p className="text-[11px] font-semibold text-charcoal">
                              Stitching has already started — send an update request to your tailor for approval:
                            </p>
                            <textarea
                              rows={2}
                              value={reqMsg}
                              onChange={(e) => setReqMsg(e.target.value)}
                              placeholder="e.g., Please widen sleeve cuff by 0.5 inch..."
                              className="w-full rounded border border-sand-dark bg-ivory p-2.5 text-xs focus:border-gold focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!reqMsg.trim()) return;
                                submitUpdateRequest(order.id, reqMsg);
                                setReqMsg("");
                                setActiveOrderId(null);
                              }}
                              className="rounded bg-charcoal px-4 py-2 text-xs font-semibold text-gold"
                            >
                              Send Update Request
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* EDITABLE PROFILE TAB */}
        {tab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-xl space-y-4 rounded-xl border border-sand-dark bg-ivory p-6 shadow-sm"
          >
            <h2 className="font-display text-xl font-medium text-charcoal">
              {lang === "ar" ? "بيانات الحساب والتوصيل" : "Customer Profile Details"}
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded border border-sand-dark px-3 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Phone / WhatsApp</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded border border-sand-dark px-3 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Shipping Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded border border-sand-dark px-3 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="btn-luxury rounded bg-charcoal px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold"
            >
              {lang === "ar" ? "حفظ البيانات" : "Save Profile"}
            </button>
            {savedNotice && (
              <p className="text-xs font-medium text-emerald-700">Profile updated!</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading dashboard…</div>}>
      <CustomerDashboardInner />
    </Suspense>
  );
}
