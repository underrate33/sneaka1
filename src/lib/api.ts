// ชั้นกลางเรียก API ทั้งหมด — ฝั่ง client เรียกผ่านไฟล์นี้ที่เดียว
// เปลี่ยน BASE_URL ไปเป็น backend จริงได้โดยไม่ต้องแก้โค้ดหน้าอื่น
import { Product } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
  return res.json();
}

export const api = {
  getProducts: (params?: { brand?: string; category?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return request<Product[]>(`/products${qs ? `?${qs}` : ""}`);
  },
  getProduct: (slug: string) => request<Product>(`/products/${slug}`),
  addToCart: (variantId: string, quantity: number) =>
    request(`/cart`, { method: "POST", body: JSON.stringify({ variantId, quantity }) }),
};
