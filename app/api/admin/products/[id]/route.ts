import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

// GET single product
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const product = await prisma.product.findUnique({ 
      where: { id },
      include: {
        category: true,
        _count: {
          select: { orders: true }
        }
      }
    })
    
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PUT update tire product
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } })
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 })
    }

    const { id } = await params
    const body = await req.json()

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.brand !== undefined && { brand: body.brand }),
        ...(body.width !== undefined && { width: parseInt(body.width) }),
        ...(body.aspectRatio !== undefined && { aspectRatio: parseInt(body.aspectRatio) }),
        ...(body.rimSize !== undefined && { rimSize: parseInt(body.rimSize) }),
        ...(body.speedRating !== undefined && { speedRating: body.speedRating }),
        ...(body.vehicleType !== undefined && { vehicleType: body.vehicleType }),
        ...(body.dotYear !== undefined && { dotYear: body.dotYear }),
        ...(body.price !== undefined && { price: parseFloat(body.price) }),
        ...(body.discount !== undefined && { discount: parseFloat(body.discount) }),
        ...(body.stock !== undefined && { stock: parseInt(body.stock) }),
        ...(body.warranty !== undefined && { warranty: body.warranty }),
        ...(body.highlights !== undefined && { highlights: body.highlights }),
        ...(body.image !== undefined && { image: body.image || null }),
        ...(body.categoryId !== undefined && { categoryId: body.categoryId }),
        ...(body.isHot !== undefined && { isHot: Boolean(body.isHot) }),
        ...(body.badge !== undefined && { badge: body.badge || null }),
        ...(body.isActive !== undefined && { isActive: Boolean(body.isActive) }),
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error("Update product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// DELETE product
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } })
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 })
    }

    const { id } = await params
    await prisma.product.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
