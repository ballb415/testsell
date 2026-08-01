import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const categoryId = searchParams.get("categoryId")
    const brand = searchParams.get("brand")
    const width = searchParams.get("width") ? parseInt(searchParams.get("width")!) : undefined
    const aspectRatio = searchParams.get("aspectRatio") ? parseInt(searchParams.get("aspectRatio")!) : undefined
    const rimSize = searchParams.get("rimSize") ? parseInt(searchParams.get("rimSize")!) : undefined
    const vehicleType = searchParams.get("vehicleType")
    const search = searchParams.get("search")
    const isHot = searchParams.get("isHot") === "true"
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : undefined

    const where: any = {
      isActive: true,
      ...(categoryId && { categoryId }),
      ...(brand && brand !== "ALL" && { brand: { equals: brand, mode: 'insensitive' } }),
      ...(width && { width }),
      ...(aspectRatio && { aspectRatio }),
      ...(rimSize && { rimSize }),
      ...(vehicleType && vehicleType !== "ALL" && { vehicleType }),
      ...(isHot && { isHot: true }),
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { highlights: { contains: search, mode: 'insensitive' } },
      ]
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error("Products API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
