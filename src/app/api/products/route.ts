import { NextRequest, NextResponse } from "next/server";
import { getMockProducts } from "@/lib/mockData";
// import { prisma } from "@/lib/prisma"; // สลับมาใช้ Prisma จริงตอนต่อฐานข้อมูลแล้ว

export async function GET(req: NextRequest) {
  const brand = req.nextUrl.searchParams.get("brand") ?? undefined;
  const category = req.nextUrl.searchParams.get("category") ?? undefined;

  // const products = await prisma.product.findMany({ where: {...}, include: {...} });
  const products = getMockProducts({ brand, category });

  return NextResponse.json(products);
}
