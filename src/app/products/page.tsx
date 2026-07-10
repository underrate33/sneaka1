import ProductsView from "@/components/product/ProductsView";
import T from "@/components/T";
import { getMockProducts, getCategoryName } from "@/lib/mockData";

// รองรับ query string เช่น /products?brand=nike&category=footwear
export default function ProductsPage({
  searchParams,
}: {
  searchParams: { brand?: string; category?: string };
}) {
  const products = getMockProducts(searchParams);
  const categoryName = searchParams.category ? getCategoryName(searchParams.category) : undefined;

  return (
    <section className="px-6 py-10 max-w-7xl mx-auto">
      <h1 className="font-display text-3xl font-bold uppercase mb-8">
        {categoryName ?? <T k="allProducts" />}
      </h1>
      <ProductsView products={products} />
    </section>
  );
}
