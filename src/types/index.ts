export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  children?: Category[];
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  brand: Brand;
  category: Category;
  images: string[];
  isNewArrival: boolean;
  variants: ProductVariant[];
}

export interface CartLine {
  variantId: string;
  productName: string;
  productSlug: string;
  image: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
}
