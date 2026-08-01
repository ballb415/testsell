import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

// GET all orders for admin
export async function GET() {
  try {
    const session = await auth()
    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { username: true, name: true, email: true } },
        product: true,
      },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Admin orders GET error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PUT update order status / tracking number
export async function PUT(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { orderId, status, trackingNumber } = body

    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 })
    }

    const order = await prisma.order.update({
      where: { id: parseInt(orderId) },
      data: {
        ...(status && { status }),
        ...(trackingNumber !== undefined && { trackingNumber }),
      },
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error("Admin order update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
