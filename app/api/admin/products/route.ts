import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

// GET products for admin
export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 })
    }

    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        _count: { 
          select: { orders: true } 
        },
      },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error("Admin products GET error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST create new tire product
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 })
    }

    const body = await req.json()

    if (!body.name || !body.categoryId || !body.price) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน" }, { status: 400 })
    }

    const product = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description || "",
        brand: body.brand || "Michelin",
        width: body.width ? parseInt(body.width) : 205,
        aspectRatio: body.aspectRatio ? parseInt(body.aspectRatio) : 55,
        rimSize: body.rimSize ? parseInt(body.rimSize) : 16,
        speedRating: body.speedRating || "91V",
        vehicleType: body.vehicleType || "รถเก๋ง",
        dotYear: body.dotYear || "2025",
        price: parseFloat(body.price),
        discount: body.discount ? parseFloat(body.discount) : 0,
        stock: body.stock !== undefined ? parseInt(body.stock) : 20,
        warranty: body.warranty || "รับประกันคุณภาพ 4 ปี",
        highlights: body.highlights || "นุ่มเงียบ รีดน้ำดีเยี่ยม",
        image: body.image || "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80",
        categoryId: body.categoryId,
        isHot: Boolean(body.isHot),
        badge: body.badge || null,
        isActive: body.isActive !== false,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Create product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
