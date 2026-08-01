"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Flame, Disc, ShieldCheck, ShoppingBag } from "lucide-react"

export interface TireProduct {
  id: string
  name: string
  description?: string
  brand: string
  width?: number | null
  aspectRatio?: number | null
  rimSize?: number | null
  speedRating?: string | null
  vehicleType?: string | null
  dotYear?: string | null
  price: number
  discount?: number | null
  stock: number
  warranty?: string | null
  highlights?: string | null
  image?: string | null
  isHot?: boolean
  badge?: string | null
  category?: { id: string; name: string }
}

interface ProductCardProps {
  product: TireProduct
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  const hasDiscount = product.discount && product.discount > 0 && product.discount < product.price
  const salePrice = hasDiscount ? product.discount! : product.price

  const sizeText = product.width && product.aspectRatio && product.rimSize
    ? `${product.width}/${product.aspectRatio} R${product.rimSize}`
    : null

  const isOutOfStock = product.stock <= 0

  return (
    <Link
      href={`/tires/${product.id}`}
      className={cn(
        "group shimmer-card relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-slate-900 shadow-2xs transition-all duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1.5",
        isOutOfStock && "opacity-75 grayscale-[20%]",
        className
      )}
    >
      {/* Hot / Badge */}
      {product.isHot && (
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
          <Flame className="h-3 w-3" />
          {product.badge || "แนะนำ"}
        </div>
      )}

      {/* DOT Year Badge */}
      {product.dotYear && (
        <div className="absolute left-3 top-3 z-20 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 shadow-2xs">
          ยางปี {product.dotYear}
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-50 p-3 flex items-center justify-center">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-slate-100" />
        )}
        <img
          src={product.image || "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80"}
          alt={product.name}
          className={cn(
            "h-full w-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105",
            imageLoaded ? "opacity-100" : "opacity-0"
          )}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs">
            <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white shadow-xs">
              สินค้าหมดชั่วคราว
            </span>
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Brand & Specs Badges */}
        <div className="flex items-center gap-1.5 mb-2 flex-wrap">
          <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded-md border border-indigo-100">
            {product.brand}
          </span>
          {sizeText && (
            <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200 flex items-center gap-1">
              <Disc className="h-3 w-3 text-indigo-500" />
              {sizeText}
            </span>
          )}
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {product.name}
        </h3>

        {/* Highlights */}
        <p className="text-xs text-slate-400 line-clamp-2 mt-1 min-h-[32px] font-normal">
          {product.highlights || product.description || "ยางประสิทธิภาพสูง นุ่มเงียบ ยึดเกาะถนนดีเยี่ยม"}
        </p>

        {/* Stock & Warranty */}
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
          <div className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span className="truncate max-w-[120px]">{product.warranty || "รับประกันคุณภาพ"}</span>
          </div>
          <span className={cn("font-bold", isOutOfStock ? "text-red-500" : "text-emerald-600")}>
            {isOutOfStock ? "สินค้าหมด" : `มีสินค้า (${product.stock} เส้น)`}
          </span>
        </div>

        {/* Price & Action Row */}
        <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-[10px] text-slate-400 line-through">
                ฿{product.price.toLocaleString()}
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-xs font-bold text-indigo-600">฿</span>
              <span className="text-base font-black text-slate-900">
                {Math.floor(salePrice).toLocaleString()}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">/ เส้น</span>
            </div>
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-2xs">
            <ShoppingBag className="h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  )
}
