import { NextRequest, NextResponse } from "next/server";
import { getMockProductBySlug } from "@/lib/mockData";

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const product = getMockProductBySlug(params.slug);
  if (!product) return NextResponse.json({ error: "ไม่พบสินค้า" }, { status: 404 });
  return NextResponse.json(product);
}
