"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, ShoppingBag, Menu } from "lucide-react";
import MegaMenu from "./MegaMenu";
import { useCartStore } from "@/store/cartStore";
import { useTranslation } from "@/lib/useTranslation";

export default function Header() {
  const itemCount = useCartStore((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const { t, locale, setLocale } = useTranslation();
  const isHome = usePathname() === "/";

  return (
    <header
      className={`z-30 transition-colors duration-300 ${
        isHome
          ? "absolute inset-x-0 top-0 bg-transparent text-paper hover:bg-paper hover:text-ink"
          : "sticky top-0 bg-paper text-ink"
      }`}
    >
      <div
        className={`grid grid-cols-3 items-center px-6 py-3 border-b transition-colors duration-300 ${
          isHome ? "border-transparent hover:border-black/10" : "border-black/10"
        }`}
      >
        <div className="flex items-center gap-5">
          <button className="lg:hidden" aria-label={t("openMenu")}>
            <Menu size={18} />
          </button>
          <MegaMenu />
        </div>

        <Link href="/" className="justify-self-center font-display text-lg font-bold tracking-[0.15em]">
          SNEAKA
        </Link>

        <div className="flex items-center justify-end gap-4">
          <button aria-label={t("search")}>
            <Search size={16} />
          </button>
          <Link href="/profile" aria-label={t("account")}>
            <User size={16} />
          </Link>
          <div className="hidden md:flex items-center gap-2 text-xs tracking-wide">
            <button
              onClick={() => setLocale("th")}
              className={locale === "th" ? "font-semibold" : "opacity-60 hover:opacity-100"}
            >
              TH
            </button>
            <span className="opacity-50">/</span>
            <button
              onClick={() => setLocale("en")}
              className={locale === "en" ? "font-semibold" : "opacity-60 hover:opacity-100"}
            >
              EN
            </button>
          </div>
          <Link href="/cart" className="relative" aria-label={t("cartAria")}>
            <ShoppingBag size={16} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-ink text-paper text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
