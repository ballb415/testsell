"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { History, Package, Clock, CheckCircle2, Truck, AlertCircle } from "lucide-react"

export default function OrdersPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
      return
    }

    if (status === "authenticated") {
      fetch("/api/orders")
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setOrders(data)
        })
        .catch(console.error)
        .finally(() => setLoading(false))
    }
  }, [status])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl px-4 py-8 w-full">
        <div className="mb-8 border-b border-slate-200/80 pb-6">
          <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-900">
            <History className="h-6 w-6 text-indigo-600" />
            รายการสั่งซื้อของฉัน (My Orders)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            ติดตามสถานะคำสั่งซื้อยางรถยนต์ และตรวจสอบเลขพัสดุสำหรับจัดส่ง
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-28 animate-pulse rounded-3xl bg-white border border-slate-200" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-400 space-y-3">
            <Package className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">คุณยังไม่มีรายการสั่งซื้อยางรถยนต์</h3>
            <p className="text-xs">สามารถเรียกดูสินค้ายางรถยนต์แบรนด์ชั้นนำเพื่อเริ่มต้นสั่งซื้อได้ทันที</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div
                key={order.id}
                className="rounded-3xl bg-white border border-slate-200 p-5 space-y-4 shadow-2xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-600">คำสั่งซื้อ #{order.id}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-400">{new Date(order.createdAt).toLocaleString("th-TH")}</span>
                  </div>

                  {/* Order Status Pill */}
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold w-fit flex items-center gap-1 ${
                      order.status === "SUCCESS"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        : order.status === "PENDING"
                        ? "bg-amber-50 text-amber-600 border border-amber-100"
                        : "bg-red-50 text-red-600 border border-red-100"
                    }`}
                  >
                    {order.status === "SUCCESS" ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> ชำระเงินแล้ว / เตรียมจัดส่ง
                      </>
                    ) : order.status === "PENDING" ? (
                      <>
                        <Clock className="h-3.5 w-3.5" /> รอตรวจสอบชำระเงิน
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-3.5 w-3.5" /> ยกเลิกคำสั่งซื้อ
                      </>
                    )}
                  </span>
                </div>

                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={order.productImage || "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80"}
                      alt={order.productName}
                      className="h-14 w-18 object-cover rounded-xl border border-slate-200 bg-slate-50"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{order.productName}</h4>
                      <p className="text-xs text-slate-400 font-medium">
                        จำนวน: <span className="text-indigo-600 font-bold">{order.quantity}</span> เส้น | ราคาต่อเส้น: ฿{order.price.toLocaleString()}
                      </p>
                      {order.trackingNumber && (
                        <div className="mt-1 flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100 w-fit">
                          <Truck className="h-3.5 w-3.5" /> เลขพัสดุ: {order.trackingNumber}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-right w-full md:w-auto border-t md:border-0 border-slate-100 pt-3 md:pt-0">
                    <span className="text-xs text-slate-400 block font-medium">ยอดรวมทั้งสิ้น</span>
                    <span className="text-xl font-black text-indigo-600 font-mono">฿{order.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
