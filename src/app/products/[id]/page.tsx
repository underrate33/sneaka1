import { notFound } from "next/navigation";
import { getMockProductBySlug } from "@/lib/mockData";
import ProductGallery from "@/components/product/ProductGallery";
import AddToCartForm from "@/components/product/AddToCartForm";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getMockProductBySlug(params.id);
  if (!product) notFound();

  return (
    <section className="px-6 py-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-14">
      <ProductGallery images={product.images} alt={product.name} />

      <div>
        <p className="text-sm text-muted uppercase">{product.brand.name}</p>
        <h1 className="font-display text-2xl font-bold mt-1">{product.name}</h1>
        <p className="text-lg mt-3">฿{product.price.toLocaleString()}</p>

        <AddToCartForm product={product} />
      </div>
    </section>
  );
}
