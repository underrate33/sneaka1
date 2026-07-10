"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/useTranslation";

const SOCIAL_LINKS = ["Instagram", "Facebook", "Line OA"];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-ink text-paper mt-20 px-6 py-14">
      <div className="flex justify-between items-start w-full">
        <div>
          <p className="font-display text-xl mb-3">SNEAKA</p>
          <p className="text-sm text-white/60">{t("footerTagline")}</p>
        </div>
        <div>
          <p className="text-sm mb-3 text-white/50">{t("followUs")}</p>
          <ul className="space-y-2 text-sm">
            {SOCIAL_LINKS.map((l) => (
              <li key={l}>
                <Link href="#" className="hover:text-accent">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-white/30 mt-12">
        © {new Date().getFullYear()} SNEAKA. {t("rightsReserved")}
      </p>
    </footer>
  );
}
