import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import T from "@/components/T";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-square bg-white overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-ink text-paper text-[10px] px-2 py-1 uppercase tracking-wide">
            <T k="newBadge" />
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-xs text-muted uppercase">{product.brand.name}</p>
        <p className="text-sm mt-1">{product.name}</p>
        <p className="text-sm font-medium mt-1">฿{product.price.toLocaleString()}</p>
      </div>
    </Link>
  );
}
