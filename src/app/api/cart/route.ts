import { NextRequest, NextResponse } from "next/server";

// POST /api/cart — เพิ่มสินค้าลงตะกร้า (ฝั่ง server สำหรับ sync กับ session/DB)
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { variantId, quantity } = body;

  if (!variantId || !quantity) {
    return NextResponse.json({ error: "ข้อมูลไม่ครบ" }, { status: 400 });
  }

  // ตรวจสอบสต็อกคงเหลือ แล้วบันทึกลง cart ของ session/user
  // const variant = await prisma.productVariant.findUnique({ where: { id: variantId } });
  // if (!variant || variant.stock < quantity) {
  //   return NextResponse.json({ error: "สินค้าไม่พอ" }, { status: 409 });
  // }

  return NextResponse.json({ success: true });
}
