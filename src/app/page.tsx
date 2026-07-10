import HeroSlider from "@/components/home/HeroSlider";
import ProductGrid from "@/components/product/ProductGrid";
import T from "@/components/T";
import { getMockProducts } from "@/lib/mockData";

export default function HomePage() {
  const allProducts = getMockProducts();
  const newArrivals = allProducts.filter((p) => p.isNewArrival);

  return (
    <>
      <HeroSlider />

      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl uppercase">
            <T k="newArrivalsTitle" />
          </h2>
          <a href="/products?sort=new" className="text-sm underline">
            <T k="viewAll" />
          </a>
        </div>
        <ProductGrid products={newArrivals} />
      </section>
    </>
  );
}
