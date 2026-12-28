"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Shield,
  LogOut,
  TrendingUp,
  TrendingDown,
  Wallet,
  Check,
  X,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore, OrderStatus } from "@/store/usePortalStore";
import { formatExactPrice } from "@/lib/countries";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { lang, countryCode } = useStore();
  const {
    users,
    currentUserId,
    orders,
    ledger,
    logout,
    setTailorApproval,
    updateOrderStatus,
    addLedgerEntry,
    removeLedgerEntry,
  } = usePortalStore();

  const user = users.find((u) => u.id === currentUserId);
  const [tab, setTab] = useState<"report" | "tailors" | "orders">("report");

  const [entryType, setEntryType] = useState<"income" | "expense">("expense");
  const [entryCat, setEntryCat] = useState("Fabric Stock");
  const [entryDesc, setEntryDesc] = useState("");
  const [entryAmt, setEntryAmt] = useState("");

  if (!user || user.role !== "admin") {
    return (
      <div className="sand-surface flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <Shield className="mb-3 h-10 w-10 text-gold-dark" />
        <h1 className="font-display text-2xl font-medium text-charcoal">
          Admin Control Panel
        </h1>
        <p className="mt-1 text-xs text-muted">
          Authorized owner login only. No public admin registration.
        </p>
        <Link
          href="/login?role=admin"
          className="btn-luxury mt-5 rounded-full bg-charcoal px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
        >
          Admin Login
        </Link>
      </div>
    );
  }

  const tailors = users.filter((u) => u.role === "tailor");
  const pendingTailors = tailors.filter((t) => t.tailorStatus === "pending");

  const totalIncome = ledger
    .filter((l) => l.type === "income")
    .reduce((sum, l) => sum + l.amountOMR, 0);
  const totalExpense = ledger
    .filter((l) => l.type === "expense")
    .reduce((sum, l) => sum + l.amountOMR, 0);
  const netProfit = totalIncome - totalExpense;

  const handleAddLedger = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(entryAmt);
    if (!entryDesc.trim() || Number.isNaN(num) || num <= 0) return;
    addLedgerEntry({
      date: new Date().toISOString().slice(0, 10),
      type: entryType,
      category: entryCat,
      description: entryDesc.trim(),
      amountOMR: num,
    });
    setEntryDesc("");
    setEntryAmt("");
  };

  return (
    <div className="sand-surface min-h-[82vh] px-4 py-10 pb-24 md:px-8 lg:py-14">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand-dark pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              MOBIN GENTS TAILOR • OWNER ADMIN
            </p>
            <h1 className="font-display text-3xl font-medium text-charcoal">
              Admin Overview & Reports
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

        {/* Summary KPI Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-sand-dark bg-ivory p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Total Revenue (+)</span>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-emerald-700">
              +{formatExactPrice(totalIncome, countryCode, lang)}
            </p>
          </div>

          <div className="rounded-xl border border-sand-dark bg-ivory p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Total Expenses (-)</span>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-red-700">
              -{formatExactPrice(totalExpense, countryCode, lang)}
            </p>
          </div>

          <div className="rounded-xl border border-gold/40 bg-charcoal p-5 text-ivory">
            <div className="flex items-center justify-between text-xs text-sand/70">
              <span>Net Profit (+/-)</span>
              <Wallet className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-gold">
              {netProfit >= 0 ? "+" : ""}
              {formatExactPrice(netProfit, countryCode, lang)}
            </p>
          </div>

          <div className="rounded-xl border border-sand-dark bg-ivory p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Pending Tailors</span>
              <Users className="h-4 w-4 text-gold-dark" />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-charcoal">
              {pendingTailors.length} / {tailors.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("report")}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider ${
              tab === "report"
                ? "bg-charcoal text-gold"
                : "border border-sand-dark bg-ivory text-charcoal"
            }`}
          >
            Financial Ledger (+/-)
          </button>
          <button
            type="button"
            onClick={() => setTab("tailors")}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider ${
              tab === "tailors"
                ? "bg-charcoal text-gold"
                : "border border-sand-dark bg-ivory text-charcoal"
            }`}
          >
            Tailor Approvals ({pendingTailors.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider ${
              tab === "orders"
                ? "bg-charcoal text-gold"
                : "border border-sand-dark bg-ivory text-charcoal"
            }`}
          >
            All Orders ({orders.length})
          </button>
        </div>

        {/* TAB 1: FINANCIAL REPORT (+/-) */}
        {tab === "report" && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddLedger}
              className="grid gap-3 rounded-xl border border-sand-dark bg-ivory p-5 sm:grid-cols-5"
            >
              <select
                value={entryType}
                onChange={(e) => setEntryType(e.target.value as "income" | "expense")}
                className="rounded border border-sand-dark px-3 py-2 text-xs"
              >
                <option value="income">+ Income</option>
                <option value="expense">- Expense</option>
              </select>
              <input
                type="text"
                value={entryCat}
                onChange={(e) => setEntryCat(e.target.value)}
                placeholder="Category"
                className="rounded border border-sand-dark px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                value={entryDesc}
                onChange={(e) => setEntryDesc(e.target.value)}
                placeholder="Description (e.g. Fabric bolt)"
                className="rounded border border-sand-dark px-3 py-2 text-xs sm:col-span-1"
              />
              <input
                type="number"
                step="0.1"
                required
                value={entryAmt}
                onChange={(e) => setEntryAmt(e.target.value)}
                placeholder="Amount (OMR)"
                className="rounded border border-sand-dark px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded bg-charcoal px-4 py-2 text-xs font-semibold text-gold"
              >
                <Plus className="h-3.5 w-3.5" /> Add Entry
              </button>
            </form>

            <div className="overflow-x-auto rounded-xl border border-sand-dark bg-ivory">
              <table className="w-full min-w-[600px] border-collapse text-start text-xs">
                <thead className="bg-charcoal text-gold">
                  <tr>
                    <th className="p-3.5 text-start">Date</th>
                    <th className="p-3.5 text-start">Type</th>
                    <th className="p-3.5 text-start">Category</th>
                    <th className="p-3.5 text-start">Description</th>
                    <th className="p-3.5 text-end">Amount</th>
                    <th className="p-3.5 text-end" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand">
                  {ledger.map((l) => (
                    <tr key={l.id}>
                      <td className="p-3.5 tabular-nums text-muted">{l.date}</td>
                      <td className="p-3.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                            l.type === "income"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {l.type === "income" ? "+ Income" : "- Expense"}
                        </span>
                      </td>
                      <td className="p-3.5 font-medium text-charcoal">{l.category}</td>
                      <td className="p-3.5 text-ink">{l.description}</td>
                      <td
                        className={`p-3.5 text-end font-semibold tabular-nums ${
                          l.type === "income" ? "text-emerald-700" : "text-red-700"
                        }`}
                      >
                        {l.type === "income" ? "+" : "-"}
                        {formatExactPrice(l.amountOMR, countryCode, lang)}
                      </td>
                      <td className="p-3.5 text-end">
                        <button
                          type="button"
                          onClick={() => removeLedgerEntry(l.id)}
                          aria-label="Delete entry"
                          className="text-muted hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: TAILOR APPROVALS */}
        {tab === "tailors" && (
          <div className="space-y-3">
            {tailors.map((t) => (
              <div
                key={t.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sand-dark bg-ivory p-5"
              >
                <div>
                  <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.email} • {t.phone}
                  </p>
                  {t.specialty && (
                    <p className="mt-1 text-[11px] text-gold-dark">{t.specialty}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                      t.tailorStatus === "approved"
                        ? "bg-emerald-100 text-emerald-800"
                        : t.tailorStatus === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {t.tailorStatus}
                  </span>
                  {t.tailorStatus !== "approved" && (
                    <button
                      type="button"
                      onClick={() => setTailorApproval(t.id, "approved")}
                      className="inline-flex items-center gap-1 rounded bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Check className="h-3.5 w-3.5" /> Approve
                    </button>
                  )}
                  {t.tailorStatus !== "rejected" && (
                    <button
                      type="button"
                      onClick={() => setTailorApproval(t.id, "rejected")}
                      className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <X className="h-3.5 w-3.5" /> Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: ALL ORDERS */}
        {tab === "orders" && (
          <div className="space-y-3">
            {orders.map((o) => (
              <div
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sand-dark bg-ivory p-5"
              >
                <div>
                  <p className="text-xs font-bold text-gold-dark">#{o.orderNumber}</p>
                  <p className="text-sm font-semibold text-charcoal">
                    {o.customerName} ({o.items.length} item{o.items.length > 1 ? "s" : ""})
                  </p>
                  <p className="text-[11px] text-muted">{o.shippingAddress}</p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.id, e.target.value as OrderStatus)
                    }
                    className="rounded border border-sand-dark bg-sand/50 px-3 py-1.5 text-xs font-semibold"
                  >
                    {["Pending", "Confirmed", "In Stitching", "Ready", "Shipped", "Delivered"].map(
                      (st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      )
                    )}
                  </select>
                  <span className="font-display text-lg font-semibold tabular-nums text-charcoal">
                    {formatExactPrice(o.totalOMR, countryCode, lang)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
