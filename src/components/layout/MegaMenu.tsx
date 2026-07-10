"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";
import { TranslationKey } from "@/lib/translations";

// โครงสร้างเมนูแบบ Mega Menu — แต่ละหัวข้อหลักมีคอลัมน์ย่อยได้หลายกลุ่ม
// ปรับ MENU_ITEMS นี้จาก CMS/DB ในระบบจริงได้ (เช่นดึงจาก categories table)
const BRANDS = [
  { name: "BAPE", href: "/shop-by-brand/bape" },
  { name: "Essentials", href: "/shop-by-brand/essentials" },
  { name: "SDOUBLE", href: "/shop-by-brand/sdouble" },
];

const CATEGORIES = [
  { name: "All", href: "/products" },
  { name: "Tee", href: "/products?category=tee" },
  { name: "Hoodie", href: "/products?category=hoodie" },
  { name: "Sweater", href: "/products?category=sweater" },
  { name: "Pants", href: "/products?category=pants" },
  { name: "Shorts", href: "/products?category=shorts" },
  { name: "Accessories", href: "/products?category=accessories" },
];

const MENU_ITEMS: {
  labelKey: TranslationKey;
  href?: string;
  columns?: { titleKey: TranslationKey; links: { name: string; href: string }[] }[];
}[] = [
  {
    labelKey: "allProducts",
    href: "/products",
    columns: [{ titleKey: "category", links: CATEGORIES }],
  },
  {
    labelKey: "shopByBrand",
    columns: [{ titleKey: "featured", links: BRANDS }],
  },
  { labelKey: "sale", href: "/products?sale=1" },
];

export default function MegaMenu() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useTranslation();

  return (
    <nav className="relative hidden lg:flex items-center gap-5 font-display text-[12px] font-bold tracking-wide">
      {MENU_ITEMS.map((item, i) => (
        <div
          key={item.labelKey}
          className="relative"
          onMouseEnter={() => setOpenIndex(i)}
          onMouseLeave={() => setOpenIndex(null)}
        >
          <Link href={item.href ?? "#"} className="py-3 inline-flex items-center gap-1 uppercase hover:opacity-60 transition-opacity">
            {t(item.labelKey)}
            {item.columns && <ChevronDown size={13} />}
          </Link>

          {item.columns && openIndex === i && (
            <div className="absolute left-0 top-full w-64 bg-paper border border-black/10 p-6 z-50">
              {item.columns.map((col) => (
                <div key={col.titleKey}>
                  <p className="text-xs text-muted mb-3 tracking-wide">{t(col.titleKey)}</p>
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="font-normal normal-case hover:opacity-60">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
