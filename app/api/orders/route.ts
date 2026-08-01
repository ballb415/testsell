import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

// GET customer orders
export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "กรุณาเข้าสู่ระบบ" }, { status: 401 })
    }

    const userId = (session.user as any).id
    const userEmail = session.user.email

    let userObj = await prisma.user.findUnique({
      where: userEmail ? { email: userEmail } : { id: userId }
    })

    if (!userObj) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const orders = await prisma.order.findMany({
      where: { userId: userObj.id },
      orderBy: { createdAt: "desc" },
      include: { product: true },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error("GET orders error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST create tire order / checkout
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "กรุณาเข้าสู่ระบบก่อนทำการสั่งซื้อ" }, { status: 401 })
    }

    const userEmail = session.user.email
    const userObj = await prisma.user.findUnique({
      where: { email: userEmail! }
    })

    if (!userObj) {
      return NextResponse.json({ error: "ไม่พบบัญชีผู้ใช้" }, { status: 404 })
    }

    const body = await req.json()
    const { productId, quantity = 1, customerName, phone, address, slipImage } = body

    if (!productId || !customerName || !phone || !address) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลชื่อ เบอร์โทรศัพท์ และที่อยู่จัดส่งให้ครบถ้วน" }, { status: 400 })
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    })

    if (!product || !product.isActive) {
      return NextResponse.json({ error: "ไม่พบสินค้ายางรถยนต์ที่เลือก หรือสินค้าหมด" }, { status: 404 })
    }

    const itemPrice = product.discount && product.discount > 0 ? product.discount : product.price
    const totalPrice = itemPrice * quantity

    // Deduct stock if stock available
    if (product.stock < quantity) {
      return NextResponse.json({ error: `สินค้าในสต็อกไม่เพียงพอ (มีเหลือ ${product.stock} เส้น)` }, { status: 400 })
    }

    const order = await prisma.$transaction(async (tx) => {
      // Create order record
      const newOrder = await tx.order.create({
        data: {
          userId: userObj.id,
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          price: itemPrice,
          quantity: quantity,
          totalPrice: totalPrice,
          customerName,
          phone,
          address,
          slipImage: slipImage || null,
          status: slipImage ? "SUCCESS" : "PENDING",
        },
      })

      // Decrement product stock
      await tx.product.update({
        where: { id: product.id },
        data: { stock: { decrement: quantity } },
      })

      return newOrder
    })

    return NextResponse.json({ success: true, order }, { status: 201 })
  } catch (error) {
    console.error("Create order error:", error)
    return NextResponse.json({ error: "เกิดข้อผิดพลาดในการสร้างคำสั่งซื้อ" }, { status: 500 })
  }
}
