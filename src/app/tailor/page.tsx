"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Scissors, LogOut, Clock, Check, X, Phone, MessageCircle } from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore, OrderStatus } from "@/store/usePortalStore";
import { formatExactPrice } from "@/lib/countries";
import { buildWhatsAppUrl } from "@/lib/seo";

const STATUS_OPTIONS: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "In Stitching",
  "Ready",
  "Shipped",
  "Delivered",
];

export default function TailorDashboardPage() {
  const router = useRouter();
  const { lang, countryCode } = useStore();
  const {
    users,
    currentUserId,
    orders,
    logout,
    updateOrderStatus,
    resolveUpdateRequest,
  } = usePortalStore();

  const user = users.find((u) => u.id === currentUserId);

  if (!user || (user.role !== "tailor" && user.role !== "admin")) {
    return (
      <div className="sand-surface flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <Scissors className="mb-3 h-10 w-10 text-gold-dark" />
        <h1 className="font-display text-2xl font-medium text-charcoal">
          Tailor Staff Portal
        </h1>
        <Link
          href="/login?role=tailor"
          className="btn-luxury mt-5 rounded-full bg-charcoal px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
        >
          Tailor Login / Apply
        </Link>
      </div>
    );
  }

  // Block unapproved tailors until Admin approves!
  if (user.role === "tailor" && !user.approved) {
    return (
      <div className="sand-surface flex min-h-[75vh] items-center justify-center px-4">
        <div className="max-w-md rounded-xl border border-gold/40 bg-ivory p-8 text-center shadow-lg">
          <Clock className="mx-auto mb-3 h-10 w-10 text-gold-dark" />
          <h1 className="font-display text-2xl font-medium text-charcoal">
            Awaiting Admin Approval
          </h1>
          <p className="mt-2 text-sm text-muted">
            Hello <strong>{user.name}</strong>, your tailor account is currently{" "}
            <span className="font-semibold text-amber-700">{user.tailorStatus}</span>.
            Once the Admin approves your profile in the Admin Panel, you can manage orders and customer update requests.
          </p>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="mt-6 rounded-full border border-sand-dark px-6 py-2 text-xs font-semibold text-charcoal"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sand-surface min-h-[82vh] px-4 py-10 pb-24 md:px-8 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand-dark pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              AQAR, SHINAS MASTER TAILOR WORKSPACE
            </p>
            <h1 className="font-display text-3xl font-medium text-charcoal">
              {user.name}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-sand-dark bg-ivory px-4 py-2 text-xs font-medium text-muted hover:text-charcoal"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Logout</span>
          </button>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-sand-dark bg-ivory p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand pb-3">
                <div>
                  <p className="text-xs font-bold text-gold-dark">#{order.orderNumber}</p>
                  <p className="text-sm font-semibold text-charcoal">
                    {order.customerName}
                  </p>
                  <p className="text-[11px] text-muted">{order.shippingAddress}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="rounded border border-sand-dark bg-sand/50 px-3 py-1.5 text-xs font-semibold text-charcoal focus:border-gold focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <span className="font-display text-lg font-semibold tabular-nums text-charcoal">
                    {formatExactPrice(order.totalOMR, countryCode, lang)}
                  </span>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="text-xs text-ink">
                    <strong>{item.nameEn}</strong> ×{item.quantity} ({item.sizeLabel})
                    {item.detailsSummary?.length ? (
                      <span className="text-muted">
                        {" "}
                        — {item.detailsSummary.join(" | ")}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>

              {order.notes && (
                <p className="mt-2 rounded bg-sand/60 px-3 py-1.5 text-xs text-ink">
                  <strong>Note:</strong> {order.notes}
                </p>
              )}

              {/* Pending Update Requests Approve / Reject */}
              {order.updateRequests.length > 0 && (
                <div className="mt-4 space-y-2">
                  {order.updateRequests.map((req) => (
                    <div
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gold/40 bg-gold/5 p-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-charcoal">
                          Customer Update Request:
                        </p>
                        <p className="text-ink">{req.message}</p>
                      </div>
                      {req.status === "pending" ? (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              resolveUpdateRequest(order.id, req.id, "approved")
                            }
                            className="inline-flex items-center gap-1 rounded bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              resolveUpdateRequest(order.id, req.id, "rejected")
                            }
                            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-red-700"
                          >
                            <X className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="rounded-full bg-charcoal px-2.5 py-0.5 text-[10px] font-semibold uppercase text-gold">
                          {req.status}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Direct Call & WhatsApp to Customer */}
              {order.customerPhone && (
                <div className="mt-3 flex gap-2 border-t border-sand pt-3">
                  <a
                    href={`tel:${order.customerPhone}`}
                    className="inline-flex items-center gap-1.5 rounded border border-sand-dark px-3 py-1 text-[11px] font-medium text-charcoal hover:border-gold"
                  >
                    <Phone className="h-3 w-3 text-gold-dark" />
                    Call {order.customerPhone}
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${order.customerName}, update on your Mobin Gents Tailor order #${order.orderNumber} (${order.status}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-sand-dark px-3 py-1 text-[11px] font-medium text-charcoal hover:border-gold"
                  >
                    <MessageCircle className="h-3 w-3 text-gold-dark" />
                    WhatsApp
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
