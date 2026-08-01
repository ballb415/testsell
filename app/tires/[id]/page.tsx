"use client"

import { useEffect, useState, use } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Disc, ShieldCheck, CheckCircle2, ShoppingBag, Truck, Calendar, ArrowLeft, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TireDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { data: session } = useSession()

  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(4) // default set of 4 tires
  const [ordering, setOrdering] = useState(false)

  // Order modal & checkout state
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [slipImage, setSlipImage] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  useEffect(() => {
    fetch(`/api/admin/products/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setProduct(data)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-3">
            <Disc className="h-8 w-8 text-indigo-600 animate-spin mx-auto" />
            <p className="text-xs font-bold text-slate-500">กำลังโหลดข้อมูลยางรถยนต์...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-4">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto" />
            <h2 className="text-lg font-bold text-slate-800">ไม่พบสินค้ายางรถยนต์รายการนี้</h2>
            <Button onClick={() => router.push("/tires")} className="bg-indigo-600 text-white font-bold text-xs rounded-xl">
              กลับสู่แคตตาล็อกยาง
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const unitPrice = product.discount && product.discount > 0 && product.discount < product.price
    ? product.discount
    : product.price

  const totalPrice = unitPrice * quantity

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) {
      router.push("/login")
      return
    }

    if (!customerName || !phone || !address) {
      setErrorMsg("กรุณากรอกชื่อ เบอร์โทร และที่อยู่จัดส่งให้ครบถ้วน")
      return
    }

    setOrdering(true)
    setErrorMsg("")
    setSuccessMsg("")

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          quantity,
          customerName,
          phone,
          address,
          slipImage,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "เกิดข้อผิดพลาดในการสั่งซื้อ")
      }

      setSuccessMsg("สร้างคำสั่งซื้อยางรถยนต์สำเร็จแล้ว! ระบบกำลังนำคุณไปหน้าติดตามสถานะ")
      setTimeout(() => {
        router.push("/orders")
      }, 1500)
    } catch (err: any) {
      setErrorMsg(err.message)
    } finally {
      setOrdering(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl px-4 py-8 w-full">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> กลับสู่หน้าก่อนหน้า
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Image & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-4/3 rounded-3xl bg-white border border-slate-200 p-6 flex items-center justify-center overflow-hidden shadow-xs">
              {product.dotYear && (
                <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-2xs">
                  ยางปี {product.dotYear}
                </span>
              )}
              <img
                src={product.image || "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80"}
                alt={product.name}
                className="h-full w-full object-cover rounded-2xl"
              />
            </div>

            {/* Guarantee Cards */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white border border-slate-200 p-3.5 text-center shadow-2xs">
                <ShieldCheck className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
                <span className="text-[11px] font-bold text-slate-700 block">{product.warranty || "รับประกันคุณภาพ"}</span>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-3.5 text-center shadow-2xs">
                <Truck className="h-5 w-5 text-indigo-600 mx-auto mb-1" />
                <span className="text-[11px] font-bold text-slate-700 block">จัดส่งด่วน 1-3 วัน</span>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-3.5 text-center shadow-2xs">
                <CheckCircle2 className="h-5 w-5 text-indigo-600 mx-auto mb-1" />
                <span className="text-[11px] font-bold text-slate-700 block">ยางแท้ 100%</span>
              </div>
            </div>
          </div>

          {/* Right Column: Specs & Buying Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-indigo-50 text-indigo-600 text-xs font-bold px-3 py-0.5 rounded-md border border-indigo-100">
                  {product.brand}
                </span>
                <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-0.5 rounded-md border border-slate-200">
                  {product.vehicleType || "รถเก๋ง"}
                </span>
              </div>

              <h1 className="text-2xl font-bold text-slate-900">{product.name}</h1>
              <p className="text-slate-500 text-xs mt-2 leading-relaxed font-normal">{product.description}</p>
            </div>

            {/* Specifications Table */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2 shadow-2xs">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">
                ข้อมูลสเปกยางรถยนต์ (Specifications)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">หน้ายาง (Width)</span>
                  <span className="font-bold text-slate-800">{product.width || "-"} mm</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">ซีรีส์ (Aspect Ratio)</span>
                  <span className="font-bold text-slate-800">{product.aspectRatio || "-"}</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">ขนาดขอบล้อ</span>
                  <span className="font-bold text-indigo-600">R{product.rimSize || "-"} นิ้ว</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">ดัชนีรับน้ำหนัก/ความเร็ว</span>
                  <span className="font-bold text-slate-800">{product.speedRating || "-"}</span>
                </div>
              </div>
            </div>

            {/* Price Box */}
            <div className="rounded-2xl bg-white border border-indigo-100 p-5 space-y-4 shadow-sm">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">ราคาต่อเส้น</span>
                  <div className="flex items-baseline gap-1.5">
                    {product.discount && product.discount > 0 && product.discount < product.price && (
                      <span className="text-xs text-slate-400 line-through">฿{product.price.toLocaleString()}</span>
                    )}
                    <span className="text-2xl font-black text-indigo-600">฿{unitPrice.toLocaleString()}</span>
                    <span className="text-xs text-slate-400">/ เส้น</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400 block font-medium">สถานะสต็อก</span>
                  <span className={`text-xs font-bold ${product.stock > 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {product.stock > 0 ? `มีพร้อมส่ง (${product.stock} เส้น)` : "สินค้าหมด"}
                  </span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700">เลือกจำนวนยาง (เส้น):</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 4, 8].map(qty => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setQuantity(qty)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        quantity === qty
                          ? "bg-indigo-600 text-white shadow-2xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {qty} เส้น {qty === 4 ? "(ชุด 4 ล้อ)" : ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Total Calculation */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold">
                <span className="text-slate-700">ราคารวม ({quantity} เส้น):</span>
                <span className="text-2xl font-black text-indigo-600 font-mono">฿{totalPrice.toLocaleString()}</span>
              </div>

              {/* Buy Button */}
              <button
                onClick={() => {
                  if (!session) {
                    router.push("/login")
                  } else {
                    setShowCheckoutModal(true)
                  }
                }}
                disabled={product.stock <= 0}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" />
                สั่งซื้อยางรถยนต์ชุดนี้ทันที (฿{totalPrice.toLocaleString()})
              </button>
            </div>

          </div>

        </div>
      </main>

      {/* Minimal Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl text-slate-900 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-indigo-600" /> ยืนยันการสั่งซื้อยางรถยนต์
            </h3>

            {errorMsg && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-bold">{errorMsg}</div>}
            {successMsg && <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-bold">{successMsg}</div>}

            <form onSubmit={handleCheckoutSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">ชื่อ-นามสกุล ผู้รับสินค้า *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น สมชาย ใจดี"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">เบอร์โทรศัพท์ติดต่อ *</label>
                <input
                  type="tel"
                  required
                  placeholder="เช่น 0812345678"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">ที่อยู่สำหรับจัดส่งสินค้า *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต จังหวัด รหัสไปรษณีย์"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">แนบลิงก์รูปสลิปโอนเงิน (ถ้ามี)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={slipImage}
                  onChange={e => setSlipImage(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between font-bold">
                <span className="text-slate-700">ยอดเงินรวมทั้งสิ้น:</span>
                <span className="text-indigo-600">฿{totalPrice.toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCheckoutModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={ordering}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs"
                >
                  {ordering ? "กำลังบันทึก..." : "ยืนยันการสั่งซื้อ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
