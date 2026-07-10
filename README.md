# SNEAKA — Multi-brand Streetwear & Sneaker Store

โครงสร้างโปรเจกต์ Next.js (App Router) + Prisma แนวเดียวกับ carnivalbkk.com
(มัลติแบรนด์, Mega Menu, Membership, Shop by Brand)

## เริ่มต้นใช้งาน

```bash
npm install
cp .env.example .env      # ใส่ DATABASE_URL จริง
npx prisma db push        # สร้างตารางตาม prisma/schema.prisma
npm run dev
```

เปิด http://localhost:3000

## โครงสร้างโฟลเดอร์

```
src/
├── app/                        # Next.js App Router (ทุกหน้าเว็บ)
│   ├── layout.tsx              # Layout หลัก (Header + Footer ครอบทุกหน้า)
│   ├── page.tsx                # หน้าแรก
│   ├── globals.css
│   ├── products/
│   │   ├── page.tsx            # รายการสินค้า + filter query string
│   │   └── [id]/page.tsx       # รายละเอียดสินค้า
│   ├── shop-by-brand/[brand]/  # หน้าสินค้าตามแบรนด์ (เช่น /shop-by-brand/nike)
│   ├── cart/page.tsx           # ตะกร้าสินค้า
│   ├── checkout/                # (ยังไม่ implement — ใส่ฟอร์มที่อยู่/ชำระเงินตรงนี้)
│   └── api/                    # Route Handlers (REST API ในตัว Next.js)
│       ├── products/route.ts
│       ├── products/[slug]/route.ts
│       └── cart/route.ts
├── components/
│   ├── layout/                 # Header, MegaMenu, Footer
│   ├── product/                # ProductCard, ProductGrid, AddToCartForm
│   └── home/                   # HeroSlider
├── store/cartStore.ts          # Zustand store จัดการตะกร้า (client-side state)
├── lib/api.ts                  # ชั้นกลางเรียก API ทั้งหมด
└── types/index.ts              # TypeScript types ที่ใช้ร่วมกันทั้งโปรเจกต์

prisma/schema.prisma            # โครงสร้างฐานข้อมูล (Brand, Product, Order ฯลฯ)
```

## จุดที่ต้องต่อยอดสำหรับใช้งานจริง

1. **เชื่อม Prisma client จริง** — ใน `app/api/*/route.ts` มี query ตัวอย่าง comment ไว้แล้ว
   ให้ uncomment และสร้าง `src/lib/prisma.ts` (PrismaClient singleton)
2. **ระบบ Authentication** — แนะนำ NextAuth.js หรือเขียน JWT เอง (มี field `passwordHash` ใน schema แล้ว)
3. **ระบบชำระเงิน** — เชื่อม Omise/2C2P/PromptPay API ใน `app/checkout/`
4. **ProductFilter component** — สำหรับกรองสินค้าตามไซส์/สี/ราคาในหน้า `/products`
5. **Admin panel** — แนะนำแยกเป็น route group `app/(admin)/admin/...` พร้อม middleware ตรวจสิทธิ์
6. **รูปภาพสินค้า** — ตอนนี้ mock path `/images/...` ให้เปลี่ยนเป็น URL จริงจาก S3/Cloudinary

## เทคโนโลยีที่ใช้

- Next.js 14 (App Router, Server Components)
- Prisma ORM + PostgreSQL
- Zustand (state management ฝั่ง client)
- Tailwind CSS
- TypeScript
