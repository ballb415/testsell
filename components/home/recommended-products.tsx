"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Disc, Sparkles } from "lucide-react"
import { ProductCard } from "@/components/product-card"

export function RecommendedProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRim, setSelectedRim] = useState<string>("ALL")

  useEffect(() => {
    let url = "/api/products?limit=8"
    if (selectedRim !== "ALL") {
      url += `&rimSize=${selectedRim}`
    }

    setLoading(true)
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [selectedRim])

  return (
    <section className="mb-14">
      {/* Section Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 font-bold border border-indigo-100 shadow-2xs">
            <Disc className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">รายการยางรถยนต์แนะนำ</h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-100">FEATURED</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">ค้นหาตามขนาดขอบล้อ R15 - R18 สบายตา อ่านง่าย</p>
          </div>
        </div>

        {/* Minimal Rim Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { label: "ทั้งหมด", value: "ALL" },
            { label: "ขอบ R15", value: "15" },
            { label: "ขอบ R16", value: "16" },
            { label: "ขอบ R17", value: "17" },
            { label: "ขอบ R18", value: "18" },
          ].map(tab => (
            <button
              key={tab.value}
              onClick={() => setSelectedRim(tab.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedRim === tab.value
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}

          <Link
            href="/tires"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-white hover:bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs transition-all ml-2"
          >
            ดูทั้งหมด <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-80 animate-pulse rounded-3xl bg-white border border-slate-200/80" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-400">
          ไม่พบรายการยางรถยนต์ที่ตรงกับเงื่อนไข
        </div>
      ) : (
        /* Products Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Mobile View All */}
      <div className="mt-6 text-center sm:hidden">
        <Link
          href="/tires"
          className="inline-flex items-center justify-center gap-2 text-xs font-bold px-6 py-3 rounded-2xl w-full bg-indigo-600 text-white shadow-xs"
        >
          <Disc className="h-4 w-4" />
          ดูรายการยางรถยนต์ทั้งหมด
        </Link>
      </div>
    </section>
  )
}
