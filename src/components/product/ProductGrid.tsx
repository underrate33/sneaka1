import { Product } from "@/types";
import ProductCard from "./ProductCard";
import T from "@/components/T";
import Reveal from "@/components/Reveal";

export default function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="text-center text-muted py-20">
        <T k="noProductsFound" />
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 80}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
