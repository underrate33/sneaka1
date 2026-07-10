import ProductsView from "@/components/product/ProductsView";
import { getMockProducts } from "@/lib/mockData";

export default function ShopByBrandPage({ params }: { params: { brand: string } }) {
  const products = getMockProducts({ brand: params.brand });

  return (
    <section className="px-6 py-10 max-w-7xl mx-auto">
      <h1 className="font-display text-3xl font-bold uppercase mb-8">{params.brand.replace(/-/g, " ")}</h1>
      <ProductsView products={products} />
    </section>
  );
}
