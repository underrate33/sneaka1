"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { useTranslation } from "@/lib/useTranslation";

export default function AddToCartForm({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const addLine = useCartStore((s) => s.addLine);
  const { t } = useTranslation();
  const sizes = Array.from(new Set(product.variants.map((v) => v.size)));

  function handleAddToCart() {
    const variant = product.variants.find((v) => v.size === size);
    if (!variant) return;
    addLine({
      variantId: variant.id,
      productName: product.name,
      productSlug: product.slug,
      image: product.images[0],
      size: variant.size,
      color: variant.color,
      price: product.price,
      quantity: 1,
    });
  }

  return (
    <div className="mt-8">
      <p className="text-xs font-semibold uppercase tracking-wide mb-3">{t("sizeFilter")}</p>
      <div className="flex gap-2 flex-wrap">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`w-11 h-11 flex items-center justify-center border text-sm ${
              size === s ? "border-ink bg-ink text-paper" : "border-black/20 hover:border-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <button
        onClick={handleAddToCart}
        disabled={!size}
        className="mt-6 w-full bg-ink text-paper py-3.5 uppercase text-sm tracking-wide disabled:opacity-40"
      >
        {size ? t("addToCart") : t("selectSize")}
      </button>

      <div className="mt-10 border-t border-black/10">
        <button
          onClick={() => setDetailsOpen((v) => !v)}
          className="w-full flex items-center justify-between py-4 text-sm font-semibold uppercase tracking-wide"
        >
          {t("details")}
          {detailsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {detailsOpen && <p className="text-sm text-muted leading-relaxed pb-4">{product.description}</p>}
        <div className="border-t border-black/10" />
      </div>
    </div>
  );
}
