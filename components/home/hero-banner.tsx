"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Disc, Search, ShieldCheck, Truck, Clock, Sparkles, ChevronRight, Check } from "lucide-react"

export function HeroBanner() {
  const router = useRouter()
  const [searchMode, setSearchMode] = useState<"size" | "brand" | "preset">("size")

  // Filter state
  const [width, setWidth] = useState<string>("205")
  const [aspectRatio, setAspectRatio] = useState<string>("55")
  const [rimSize, setRimSize] = useState<string>("16")
  const [brand, setBrand] = useState<string>("ALL")

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    const params = new URLSearchParams()
    if (width !== "ALL") params.append("width", width)
    if (aspectRatio !== "ALL") params.append("aspectRatio", aspectRatio)
    if (rimSize !== "ALL") params.append("rimSize", rimSize)
    if (brand !== "ALL") params.append("brand", brand)

    router.push(`/tires?${params.toString()}`)
  }

  const handlePresetSelect = (presetWidth: string, presetAspect: string, presetRim: string) => {
    setWidth(presetWidth)
    setAspectRatio(presetAspect)
    setRimSize(presetRim)
    router.push(`/tires?width=${presetWidth}&aspectRatio=${presetAspect}&rimSize=${presetRim}`)
  }

  const handleBrandSelect = (brandName: string) => {
    setBrand(brandName)
    router.push(`/tires?brand=${brandName}`)
  }

  return (
    <section className="relative mb-12 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-xs text-slate-900">
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Headline & Value Proposition */}
        <div className="lg:col-span-6 space-y-5 text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-bold text-indigo-600 border border-indigo-100 shadow-2xs animate-float-gentle">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span>ค้นหาสเปกยางง่ายที่สุดใน 1 คลิก</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            ค้นหายางรถยนต์ <br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 bg-clip-text text-transparent">
              ใส่ง่าย ตรงขนาด 100%
            </span>
          </h1>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
            ระบบค้นหายางอัจฉริยะ เลือกระบุขนาดยาง หน้ายาง ซีรีส์ หรือกดเลือกขนาดยอดนิยมได้ทันที พร้อมรับประกันศูนย์สูงสุด 6 ปี
          </p>

          <div className="grid grid-cols-3 gap-2.5 pt-1 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-2 bg-white p-2.5 rounded-2xl border border-slate-200/70 shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span className="text-[11px]">ประกันศูนย์ 6 ปี</span>
            </div>
            <div className="flex items-center gap-2 bg-white p-2.5 rounded-2xl border border-slate-200/70 shadow-2xs">
              <Truck className="h-4 w-4 text-indigo-500 shrink-0" />
              <span className="text-[11px]">ส่งด่วนทั่วไทย</span>
            </div>
            <div className="flex items-center gap-2 bg-white p-2.5 rounded-2xl border border-slate-200/70 shadow-2xs">
              <Clock className="h-4 w-4 text-indigo-500 shrink-0" />
              <span className="text-[11px]">ยางปีใหม่ 2025</span>
            </div>
          </div>
        </div>

        {/* Right Column: Super-Easy Tire Search Menu */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-xl shadow-indigo-500/5 space-y-4">
            
            {/* Mode Switch Tabs */}
            <div className="flex items-center justify-between p-1 bg-slate-100 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setSearchMode("size")}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  searchMode === "size"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                ระบุตามขนาด
              </button>
              <button
                type="button"
                onClick={() => setSearchMode("brand")}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  searchMode === "brand"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                เลือกตามแบรนด์
              </button>
              <button
                type="button"
                onClick={() => setSearchMode("preset")}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  searchMode === "preset"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                ขนาดยอดนิยม
              </button>
            </div>

            {/* TAB 1: Search by Size */}
            {searchMode === "size" && (
              <form onSubmit={handleSearch} className="space-y-4">
                
                {/* Visual Quick Rim Buttons */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
                    1. เลือกขนาดขอบล้อ (Rim Size)
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {["15", "16", "17", "18", "19", "20"].map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRimSize(r)}
                        className={`py-2 rounded-xl text-xs font-black transition-all ${
                          rimSize === r
                            ? "bg-indigo-600 text-white shadow-xs scale-105"
                            : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        R{r}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dropdowns for Width & Aspect Ratio */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      2. หน้ายาง (ความกว้าง)
                    </label>
                    <select
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="ALL">เลือกความกว้าง</option>
                      <option value="185">185 mm</option>
                      <option value="195">195 mm</option>
                      <option value="205">205 mm</option>
                      <option value="215">215 mm</option>
                      <option value="225">225 mm</option>
                      <option value="235">235 mm</option>
                      <option value="265">265 mm</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      3. ซีรีส์ (แก้มยาง)
                    </label>
                    <select
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="ALL">เลือกซีรีส์</option>
                      <option value="45">45 %</option>
                      <option value="50">50 %</option>
                      <option value="55">55 %</option>
                      <option value="60">60 %</option>
                      <option value="65">65 %</option>
                      <option value="70">70 %</option>
                    </select>
                  </div>
                </div>

                {/* Live Spec Badge Preview */}
                <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between text-xs font-bold text-indigo-700">
                  <span className="text-slate-500 font-medium">ขนาดยางที่เลือก:</span>
                  <span className="bg-white px-3 py-1 rounded-full border border-indigo-200 shadow-2xs font-black">
                    {width !== "ALL" ? width : "---"} / {aspectRatio !== "ALL" ? aspectRatio : "---"} R{rimSize !== "ALL" ? rimSize : "---"}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 shadow-md transition-all active:scale-98 text-xs"
                >
                  <Search className="h-4 w-4" />
                  ค้นหายางขนาดยอดนิยมนี้
                  <ChevronRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {/* TAB 2: Search by Brand */}
            {searchMode === "brand" && (
              <div className="space-y-3">
                <label className="block text-[11px] font-bold text-slate-500">
                  กดเลือกยี่ห้อยางที่ต้องการค้นหา:
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { name: "Michelin", desc: "มิชลิน นุ่มเงียบยอดนิยม" },
                    { name: "Bridgestone", desc: "บริดจสโตน ทนทานพรีเมียม" },
                    { name: "Yokohama", desc: "โยโกฮามา สมรรถนะสูง" },
                    { name: "Goodyear", desc: "กู๊ดเยียร์ คุ้มค่า ปลอดภัย" },
                    { name: "Dunlop", desc: "ดันลอป เกาะถนนยอดเยี่ยม" },
                    { name: "Maxxis", desc: "แม็กซิส ราคาประหยัด" },
                  ].map(b => (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => handleBrandSelect(b.name)}
                      className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-left transition-all group"
                    >
                      <div className="font-black text-slate-900 text-xs group-hover:text-indigo-600">
                        {b.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">
                        {b.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: Popular Presets */}
            {searchMode === "preset" && (
              <div className="space-y-3">
                <label className="block text-[11px] font-bold text-slate-500">
                  คลิกเลือกเบอร์ขนาดยอดนิยม (คลิกเดียวค้นหาทันที):
                </label>
                <div className="space-y-2">
                  {[
                    { w: "195", a: "65", r: "15", label: "195/65 R15", vehicle: "สำหรับรถเก๋งเล็ก / Eco Car (Vios, Yaris, City)" },
                    { w: "205", a: "55", r: "16", label: "205/55 R16", vehicle: "สำหรับรถเก๋งกลาง (Altis, Civic, Mazda3)" },
                    { w: "215", a: "55", r: "17", label: "215/55 R17", vehicle: "สำหรับรถเก๋งใหญ่ / C-Segment (Camry, Accord)" },
                    { w: "225", a: "45", r: "18", label: "225/45 R18", vehicle: "สำหรับรถเก๋งสปอร์ต / ล้อขอบ 18 นิ้ว" },
                    { w: "265", a: "65", r: "17", label: "265/65 R17", vehicle: "สำหรับรถกระบะ / รถ SUV 4WD (Fortuner, D-Max)" },
                  ].map(p => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => handlePresetSelect(p.w, p.a, p.r)}
                      className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 flex items-center justify-between text-left transition-all group"
                    >
                      <div>
                        <span className="font-black text-indigo-600 text-xs block group-hover:underline">
                          {p.label}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          {p.vehicle}
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  )
}
