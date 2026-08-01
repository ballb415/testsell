"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard, TireProduct } from "@/components/product-card"
import { Search, Disc, Filter, RotateCcw, ChevronDown, ChevronUp } from "lucide-react"

function TiresContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [products, setProducts] = useState<TireProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Filters state
  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [width, setWidth] = useState(searchParams.get("width") || "ALL")
  const [aspectRatio, setAspectRatio] = useState(searchParams.get("aspectRatio") || "ALL")
  const [rimSize, setRimSize] = useState(searchParams.get("rimSize") || "ALL")
  const [brand, setBrand] = useState(searchParams.get("brand") || "ALL")
  const [vehicleType, setVehicleType] = useState(searchParams.get("vehicleType") || "ALL")

  const fetchTires = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (search) params.append("search", search)
    if (width !== "ALL") params.append("width", width)
    if (aspectRatio !== "ALL") params.append("aspectRatio", aspectRatio)
    if (rimSize !== "ALL") params.append("rimSize", rimSize)
    if (brand !== "ALL") params.append("brand", brand)
    if (vehicleType !== "ALL") params.append("vehicleType", vehicleType)

    fetch(`/api/products?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProducts(data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchTires()
  }, [searchParams])

  const handleApplyFilter = (e: React.FormEvent) => {
    e.preventDefault()
    setMobileFilterOpen(false)
    const params = new URLSearchParams()
    if (search) params.append("search", search)
    if (width !== "ALL") params.append("width", width)
    if (aspectRatio !== "ALL") params.append("aspectRatio", aspectRatio)
    if (rimSize !== "ALL") params.append("rimSize", rimSize)
    if (brand !== "ALL") params.append("brand", brand)
    if (vehicleType !== "ALL") params.append("vehicleType", vehicleType)

    router.push(`/tires?${params.toString()}`)
  }

  const handleReset = () => {
    setSearch("")
    setWidth("ALL")
    setAspectRatio("ALL")
    setRimSize("ALL")
    setBrand("ALL")
    setVehicleType("ALL")
    router.push("/tires")
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 text-slate-900">
      {/* Header */}
      <div className="mb-6 sm:mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2 text-slate-900">
            <Disc className="h-6 w-6 text-indigo-600 animate-spin-slow" />
            ค้นหายางรถยนต์ (Tire Catalog)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            เลือกค้นหาและกรองยางตามขนาดขนาดยาง หน้ายาง/ซีรีส์/ขอบล้อ หรือแบรนด์ที่คุณต้องการ สบายตา
          </p>
        </div>
        
        <div className="flex items-center justify-between md:justify-end gap-3">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-600 px-3.5 py-2 rounded-2xl text-xs font-bold shadow-2xs"
          >
            <Filter className="h-4 w-4" />
            {mobileFilterOpen ? "ซ่อนตัวกรอง" : "ตัวกรองค้นหา"}
            {mobileFilterOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          <span className="bg-indigo-50 text-indigo-600 text-xs font-bold px-3.5 py-1.5 rounded-full border border-indigo-100 shadow-2xs">
            พบสินค้ายาง {products.length} รายการ
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Filters */}
        <div className={`lg:col-span-3 ${mobileFilterOpen ? "block" : "hidden lg:block"}`}>
          <form onSubmit={handleApplyFilter} className="rounded-3xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
                <Filter className="h-4 w-4 text-indigo-600" />
                ตัวกรองค้นหา
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] text-slate-400 hover:text-slate-700 flex items-center gap-1 font-medium"
              >
                <RotateCcw className="h-3 w-3" /> ล้างตัวกรอง
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">ค้นหาตามชื่อ/รุ่น</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="เช่น Primacy 4, Turanza..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 pl-8 font-medium"
                />
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-3" />
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">แบรนด์ (Brand)</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">ทุกแบรนด์</option>
                <option value="Michelin">Michelin</option>
                <option value="Bridgestone">Bridgestone</option>
                <option value="Yokohama">Yokohama</option>
                <option value="Goodyear">Goodyear</option>
                <option value="Dunlop">Dunlop</option>
                <option value="Maxxis">Maxxis</option>
              </select>
            </div>

            {/* Rim Size */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">ขนาดขอบล้อ (Rim Size)</label>
              <select
                value={rimSize}
                onChange={(e) => setRimSize(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-indigo-600 focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">ทุกขนาดขอบล้อ</option>
                <option value="15">R15 (ขอบ 15 นิ้ว)</option>
                <option value="16">R16 (ขอบ 16 นิ้ว)</option>
                <option value="17">R17 (ขอบ 17 นิ้ว)</option>
                <option value="18">R18 (ขอบ 18 นิ้ว)</option>
                <option value="19">R19 (ขอบ 19 นิ้ว)</option>
                <option value="20">R20 (ขอบ 20 นิ้ว)</option>
              </select>
            </div>

            {/* Width */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">หน้ายาง (Width)</label>
              <select
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">ทุกความกว้าง</option>
                <option value="185">185</option>
                <option value="195">195</option>
                <option value="205">205</option>
                <option value="215">215</option>
                <option value="225">225</option>
                <option value="235">235</option>
                <option value="265">265</option>
              </select>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">ซีรีส์ (Aspect Ratio)</label>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">ทุกซีรีส์</option>
                <option value="45">45</option>
                <option value="50">50</option>
                <option value="55">55</option>
                <option value="60">60</option>
                <option value="65">65</option>
                <option value="70">70</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition-all shadow-xs mt-2"
            >
              ค้นหายางตามตัวกรอง
            </button>
          </form>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-80 animate-pulse rounded-3xl bg-white border border-slate-200" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-400">
              <Disc className="h-10 w-10 text-slate-300 mx-auto mb-3 animate-spin-slow" />
              <h3 className="text-base font-bold text-slate-800 mb-1">ไม่พบสินค้ายางรถยนต์ที่คุณต้องการ</h3>
              <p className="text-xs">ลองปรับเปลี่ยนขนาดขอบล้อ หน้ายาง หรือแบรนด์ในตัวกรองค้นหาอีกครั้ง</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {products.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default function TiresPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="p-8 text-center text-slate-500">กำลังโหลดข้อมูล...</div>}>
          <TiresContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
