import { Product } from "@/types";

// ข้อมูลสินค้าตัวอย่าง — ใช้รูปจาก picsum.photos ชั่วคราว
// ระบบจริงให้เปลี่ยนเป็น URL รูปสินค้าจาก S3/Cloudinary และดึงจาก Prisma แทน
const brands = {
  bape: { id: "b4", name: "BAPE", slug: "bape" },
  essentials: { id: "b5", name: "Essentials", slug: "essentials" },
  sdouble: { id: "b6", name: "SDOUBLE", slug: "sdouble" },
};

const categories = {
  tee: { id: "c-tee", name: "Tee", slug: "tee" },
  hoodie: { id: "c-hoodie", name: "Hoodie", slug: "hoodie" },
  sweater: { id: "c-sweater", name: "Sweater", slug: "sweater" },
  pants: { id: "c-pants", name: "Pants", slug: "pants" },
  shorts: { id: "c-shorts", name: "Shorts", slug: "shorts" },
  accessories: { id: "c-accessories", name: "Accessories", slug: "accessories" },
};

export const mockProducts: Product[] = [
  {
    id: "p5",
    name: "Shark Camo Shorts",
    slug: "bape-shark-camo-shorts",
    description: "กางเกงขาสั้นลาย ABC Camo ปักลายฉลามซิกเนเจอร์ ผ้าคอตตอนหนานุ่ม",
    price: 6900,
    brand: brands.bape,
    category: categories.shorts,
    images: ["/images/brand/bape.png"],
    isNewArrival: true,
    variants: [
      { id: "v9", size: "M", color: "Pink Camo", stock: 6, sku: "BAPE-SCS-M-PNK" },
      { id: "v10", size: "L", color: "Pink Camo", stock: 4, sku: "BAPE-SCS-L-PNK" },
      { id: "v11", size: "XL", color: "Pink Camo", stock: 2, sku: "BAPE-SCS-XL-PNK" },
    ],
  },
  {
    id: "p6",
    name: "Essentials Hoodie",
    slug: "essentials-fear-of-god-hoodie",
    description: "ฮู้ดดี้ทรงโอเวอร์ไซส์ผ้าฟรีซคุณภาพสูง ตัดเย็บเรียบง่ายสไตล์มินิมอล",
    price: 4200,
    brand: brands.essentials,
    category: categories.hoodie,
    images: ["/images/brand/essentials.png"],
    isNewArrival: true,
    variants: [
      { id: "v12", size: "S", color: "Heather Grey", stock: 5, sku: "ESS-HD-S-GRY" },
      { id: "v13", size: "M", color: "Heather Grey", stock: 9, sku: "ESS-HD-M-GRY" },
      { id: "v14", size: "L", color: "Heather Grey", stock: 6, sku: "ESS-HD-L-GRY" },
    ],
  },
  {
    id: "p7",
    name: "Goosebumps Hoodie",
    slug: "sdouble-goosebumps-hoodie",
    description: "ฮู้ดดี้พิมพ์ลาย SDOUBLE \"Gives Me Goose Bumps\" ทรงหลวมสไตล์สตรีท",
    price: 1590,
    brand: brands.sdouble,
    category: categories.hoodie,
    images: ["/images/brand/sdouble.png"],
    isNewArrival: true,
    variants: [
      { id: "v15", size: "M", color: "Grey", stock: 7, sku: "SDBL-GH-M-GRY" },
      { id: "v16", size: "L", color: "Grey", stock: 5, sku: "SDBL-GH-L-GRY" },
      { id: "v17", size: "XL", color: "Grey", stock: 3, sku: "SDBL-GH-XL-GRY" },
    ],
  },
];

export function getMockProducts(filter?: { brand?: string; category?: string }) {
  return mockProducts.filter((p) => {
    if (filter?.brand && p.brand.slug !== filter.brand) return false;
    if (filter?.category && p.category.slug !== filter.category) return false;
    return true;
  });
}

export function getMockProductBySlug(slug: string) {
  return mockProducts.find((p) => p.slug === slug);
}

export function getCategoryName(slug: string) {
  return Object.values(categories).find((c) => c.slug === slug)?.name;
}
