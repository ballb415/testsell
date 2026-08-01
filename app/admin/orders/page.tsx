"use client"

import { useEffect, useState, useCallback } from "react"
import { ShoppingCart, Package, Check, Truck, Clock, X, Eye, ShieldCheck, AlertCircle } from "lucide-react"

interface OrderData {
  id: number
  userId: number
  productId: string
  productName: string
  productImage: string | null
  price: number
  quantity: number
  totalPrice: number
  customerName?: string | null
  phone?: string | null
  address?: string | null
  slipImage?: string | null
  trackingNumber?: string | null
  status: string
  createdAt: string
  user: { username: string | null; name: string | null; email: string | null }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderData[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null)
  const [trackingInput, setTrackingInput] = useState("")
  const [statusInput, setStatusInput] = useState("SUCCESS")
  const [updating, setUpdating] = useState(false)

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/orders")
      if (res.ok) {
        const data = await res.json()
        setOrders(data)
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const handleOpenDetail = (o: OrderData) => {
    setSelectedOrder(o)
    setTrackingInput(o.trackingNumber || "")
    setStatusInput(o.status || "SUCCESS")
  }

  const handleUpdateOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedOrder) return

    setUpdating(true)
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: selectedOrder.id,
          status: statusInput,
          trackingNumber: trackingInput,
        }),
      })

      if (!res.ok) throw new Error("เกิดข้อผิดพลาดในการอัปเดต")

      setSelectedOrder(null)
      fetchOrders()
    } catch (err: any) {
      alert(err.message)
    } finally {
      setUpdating(false)
    }
  }

  const filteredOrders = orders.filter((o) => (filter === "all" ? true : o.status === filter))

  const totalRevenue = orders
    .filter((o) => o.status === "SUCCESS")
    .reduce((sum, o) => sum + (o.totalPrice || o.price), 0)

  return (
    <div className="p-6 space-y-6 text-slate-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Truck className="h-6 w-6 text-indigo-600" /> จัดการคำสั่งซื้อยางรถยนต์ (Tire Orders)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            รวม {orders.length} ออเดอร์ · ยอดขายที่ชำระสำเร็จรวม ฿{totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: "ทั้งหมด" },
          { id: "PENDING", label: "รอตรวจสอบชำระเงิน" },
          { id: "SUCCESS", label: "ชำระเงินแล้ว / สำเร็จ" },
          { id: "FAILED", label: "ยกเลิก" },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
              filter === f.id
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs font-medium text-slate-400">กำลังโหลดคำสั่งซื้อ...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center text-xs font-medium text-slate-400">ยังไม่มีรายการสั่งซื้อ</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase">
                <tr>
                  <th className="p-4">ออเดอร์ #</th>
                  <th className="p-4">สินค้ายางรถยนต์</th>
                  <th className="p-4">ชื่อผู้ซื้อ & เบอร์โทร</th>
                  <th className="p-4">ยอดรวม</th>
                  <th className="p-4">สถานะ</th>
                  <th className="p-4">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-bold text-indigo-600">#{o.id}</td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={o.productImage || "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80"}
                          alt={o.productName}
                          className="h-10 w-14 object-cover rounded-xl border border-slate-200"
                        />
                        <div>
                          <span className="font-bold text-slate-900 block">{o.productName}</span>
                          <span className="text-[11px] text-slate-400 font-normal">จำนวน: {o.quantity} เส้น</span>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-slate-900 block">{o.customerName || o.user.name || o.user.username}</span>
                      <span className="text-[11px] text-slate-500 font-normal">{o.phone || o.user.email}</span>
                    </td>

                    <td className="p-4 font-black text-slate-900">
                      ฿{(o.totalPrice || o.price).toLocaleString()}
                    </td>

                    <td className="p-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          o.status === "SUCCESS"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : o.status === "PENDING"
                            ? "bg-amber-50 text-amber-600 border border-amber-100"
                            : "bg-red-50 text-red-600 border border-red-100"
                        }`}
                      >
                        {o.status === "SUCCESS" ? "ชำระเงินแล้ว" : o.status === "PENDING" ? "รอตรวจสอบ" : "ยกเลิก"}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => handleOpenDetail(o)}
                        className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl border border-indigo-100 transition-all"
                      >
                        <Eye className="h-3.5 w-3.5" /> รายละเอียด & จัดส่ง
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail & Tracking Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                รายละเอียดออเดอร์ #{selectedOrder.id}
              </h3>
              <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-800 block">ผู้สั่งซื้อ: {selectedOrder.customerName} ({selectedOrder.phone})</span>
                <span className="text-slate-600 block font-medium">ที่อยู่จัดส่ง: {selectedOrder.address || "ไม่ได้ระบุ"}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-indigo-50/70 rounded-2xl border border-indigo-100 font-bold text-slate-900">
                <span>ยอดเงินชำระ:</span>
                <span className="text-indigo-600 font-black text-sm">฿{(selectedOrder.totalPrice || selectedOrder.price).toLocaleString()}</span>
              </div>

              {selectedOrder.slipImage && (
                <div>
                  <span className="font-bold text-slate-700 block mb-1">สลิปโอนเงิน:</span>
                  <a href={selectedOrder.slipImage} target="_blank" rel="noreferrer" className="text-indigo-600 underline text-xs font-bold">
                    เปิดดูรูปสลิปโอนเงิน
                  </a>
                </div>
              )}

              <form onSubmit={handleUpdateOrder} className="space-y-3 pt-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">อัปเดตสถานะออเดอร์</label>
                  <select
                    value={statusInput}
                    onChange={(e) => setStatusInput(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 font-bold focus:outline-none focus:border-indigo-500 text-xs"
                  >
                    <option value="PENDING">PENDING (รอตรวจสอบชำระเงิน)</option>
                    <option value="SUCCESS">SUCCESS (ชำระเงินเรียบร้อย / พร้อมจัดส่ง)</option>
                    <option value="FAILED">FAILED (ยกเลิกคำสั่งซื้อ)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">ใส่เลขพัสดุจัดส่ง (Tracking Number)</label>
                  <input
                    type="text"
                    placeholder="เช่น TH123456789"
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 font-bold focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(null)}
                    className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-100"
                  >
                    ปิด
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs"
                  >
                    {updating ? "กำลังอัปเดต..." : "บันทึกข้อมูลจัดส่ง"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
