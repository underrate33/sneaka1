"use client";

import { useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Product } from "@/types";
import ProductGrid from "./ProductGrid";
import { useTranslation } from "@/lib/useTranslation";
import { TranslationKey } from "@/lib/translations";

type SortOption = "popular" | "priceAsc" | "priceDesc" | "newest";

const SORT_OPTIONS: { value: SortOption; labelKey: TranslationKey }[] = [
  { value: "popular", labelKey: "sortPopular" },
  { value: "priceAsc", labelKey: "sortPriceAsc" },
  { value: "priceDesc", labelKey: "sortPriceDesc" },
  { value: "newest", labelKey: "sortNewest" },
];

const FILTER_GROUPS: TranslationKey[] = ["category", "brand", "colour", "sizeFilter"];

function sortProducts(products: Product[], sort: SortOption) {
  const sorted = [...products];
  if (sort === "priceAsc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") sorted.sort((a, b) => b.price - a.price);
  if (sort === "newest") sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
  return sorted;
}

export default function ProductsView({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<SortOption>("popular");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { t } = useTranslation();

  const sorted = useMemo(() => sortProducts(products, sort), [products, sort]);

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          className="flex items-center gap-2 border border-black/20 px-4 py-2 text-xs uppercase tracking-wide hover:border-ink"
        >
          <SlidersHorizontal size={14} />
          {t("filter")}
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_260px] gap-10">
        <ProductGrid products={sorted} />

        {sidebarOpen && (
          <aside className="order-first lg:order-last">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-wide mb-3">{t("sortBy")}</p>
              <div className="space-y-1">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSort(opt.value)}
                    className={`block w-full text-left px-3 py-2 text-sm border ${
                      sort === opt.value ? "border-ink bg-ink text-paper" : "border-black/10 hover:border-ink"
                    }`}
                  >
                    {t(opt.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              {FILTER_GROUPS.map((groupKey) => (
                <div key={groupKey} className="flex items-center justify-between border-b border-black/10 py-3 text-sm uppercase tracking-wide">
                  <span>{t(groupKey)}</span>
                  <ChevronDown size={14} />
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
