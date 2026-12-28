"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid, Scissors, Ruler, Layers, User } from "lucide-react";
import { useStore } from "@/store/useStore";
import { usePortalStore } from "@/store/usePortalStore";

export default function BottomNav() {
  const pathname = usePathname();
  const lang = useStore((s) => s.lang);
  const currentUserId = usePortalStore((s) => s.currentUserId);
  const users = usePortalStore((s) => s.users);
  const currentUser = users.find((u) => u.id === currentUserId);

  const accountHref =
    currentUser?.role === "admin"
      ? "/admin"
      : currentUser?.role === "tailor"
      ? "/tailor"
      : "/dashboard";

  // Hide inside full-screen studio to keep 3D viewport unobstructed
  if (pathname === "/customize") return null;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-dark bg-ivory/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-end px-2 pb-1.5">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition ${
            isActive("/") ? "text-gold-dark" : "text-muted hover:text-charcoal"
          }`}
        >
          <Home className="h-[18px] w-[18px]" />
          <span>{lang === "ar" ? "الرئيسية" : "Home"}</span>
        </Link>

        <Link
          href="/collections"
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition ${
            isActive("/collections")
              ? "text-gold-dark"
              : "text-muted hover:text-charcoal"
          }`}
        >
          <Grid className="h-[18px] w-[18px]" />
          <span>{lang === "ar" ? "المجموعات" : "Styles"}</span>
        </Link>

        {/* Center Elevated Customize Thobe Icon (Scissors + Ruler) */}
        <Link
          href="/customize"
          id="bottom-nav-customize"
          className="group -mt-6 flex flex-col items-center justify-center gap-1"
        >
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-ivory bg-charcoal text-gold shadow-lg shadow-black/25 transition group-active:scale-95">
            <Scissors className="h-5 w-5 -translate-x-1 -rotate-12" />
            <Ruler className="absolute h-4 w-4 translate-x-1.5 translate-y-1.5 rotate-45 text-gold-light" />
          </div>
          <span className="text-[10px] font-bold tracking-wide text-charcoal">
            {lang === "ar" ? "تفصيل 3D" : "Customize"}
          </span>
        </Link>

        <Link
          href="/fabrics"
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition ${
            isActive("/fabrics")
              ? "text-gold-dark"
              : "text-muted hover:text-charcoal"
          }`}
        >
          <Layers className="h-[18px] w-[18px]" />
          <span>{lang === "ar" ? "الأقمشة" : "Fabrics"}</span>
        </Link>

        <Link
          href={accountHref}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition ${
            isActive("/dashboard") || isActive("/tailor") || isActive("/admin")
              ? "text-gold-dark"
              : "text-muted hover:text-charcoal"
          }`}
        >
          <User className="h-[18px] w-[18px]" />
          <span>
            {currentUser
              ? lang === "ar"
                ? "حسابي"
                : "Portal"
              : lang === "ar"
              ? "الدخول"
              : "Account"}
          </span>
        </Link>
      </div>
    </nav>
  );
}
