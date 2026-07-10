"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useTranslation } from "@/lib/useTranslation";

export default function CartPage() {
  const { lines, removeLine, updateQuantity, total } = useCartStore();
  const { t } = useTranslation();

  if (lines.length === 0) {
    return (
      <section className="px-6 py-20 text-center">
        <p className="text-muted mb-4">{t("emptyCart")}</p>
        <Link href="/products" className="underline">
          {t("continueShopping")}
        </Link>
      </section>
    );
  }

  return (
    <section className="px-6 py-10 max-w-4xl mx-auto">
      <h1 className="font-display text-2xl uppercase mb-8">{t("cartTitle")}</h1>

      <div className="space-y-6">
        {lines.map((line) => (
          <div key={line.variantId} className="flex gap-4 border-b border-black/10 pb-6">
            <div className="relative w-24 h-24 bg-white shrink-0">
              <Image src={line.image} alt={line.productName} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="text-sm">{line.productName}</p>
              <p className="text-xs text-muted mt-1">
                {t("size")} {line.size} · {line.color}
              </p>
              <div className="flex items-center gap-3 mt-3">
                <input
                  type="number"
                  min={1}
                  value={line.quantity}
                  onChange={(e) => updateQuantity(line.variantId, Number(e.target.value))}
                  className="w-16 border border-black/20 px-2 py-1 text-sm"
                />
                <button
                  onClick={() => removeLine(line.variantId)}
                  className="text-xs text-muted underline"
                >
                  {t("remove")}
                </button>
              </div>
            </div>
            <p className="text-sm">฿{(line.price * line.quantity).toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8">
        <p className="text-lg">
          {t("total")}: ฿{total().toLocaleString()}
        </p>
        <Link href="/checkout" className="bg-ink text-paper px-8 py-3 uppercase text-sm">
          {t("checkout")}
        </Link>
      </div>
    </section>
  );
}
