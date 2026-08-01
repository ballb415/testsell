"use client"

import { useEffect, useState, useCallback } from "react"
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  Check,
  Tag,
  Boxes,
  Disc,
  ShieldCheck,
  AlertCircle,
} from "lucide-react"

interface Category {
  id: string
  name: string
}

interface TireProduct {
  id: string
  name: string
  description: string
  brand: string
  width?: number | null
  aspectRatio?: number | null
  rimSize?: number | null
  speedRating?: string | null
  vehicleType?: string | null
  dotYear?: string | null
  price: number
  discount: number
  stock: number
  warranty?: string | null
  highlights?: string | null
  image?: string | null
  categoryId: string
  category?: Category
  isHot: boolean
  badge?: string | null
  isActive: boolean
  createdAt: string
  _count?: { orders: number }
}

const emptyProduct = {
  name: "",
  description: "",
  brand: "Michelin",
  width: "205",
  aspectRatio: "55",
  rimSize: "16",
  speedRating: "91V",
  vehicleType: "รถเก๋ง",
  dotYear: "2025",
  price: "",
  discount: "0",
  stock: "20",
  warranty: "รับประกันคุณภาพ 4 ปี",
  highlights: "นุ่มเงียบ ยึดเกาะถนนดีเยี่ยม",
  image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80",
  categoryId: "",
  isHot: false,
  badge: "",
  isActive: true,
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<TireProduct[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<TireProduct | null>(null)
  const [formData, setFormData] = useState(emptyProduct)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState("")
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const [resProducts, resCategories] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/categories")
      ])
      
      if (resProducts.ok) setProducts(await resProducts.json())
      if (resCategories.ok) {
        const cats = await resCategories.json()
        setCategories(cats)
        if (cats.length > 0 && formData.categoryId === "") {
          setFormData(prev => ({ ...prev, categoryId: cats[0].id }))
        }
      }
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }, [formData.categoryId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const showToastMsg = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleOpenAdd = () => {
    setEditingProduct(null)
    setFormData({
      ...emptyProduct,
      categoryId: categories[0]?.id || "",
    })
    setShowModal(true)
  }

  const handleOpenEdit = (p: TireProduct) => {
    setEditingProduct(p)
    setFormData({
      name: p.name,
      description: p.description || "",
      brand: p.brand || "Michelin",
      width: p.width ? p.width.toString() : "205",
      aspectRatio: p.aspectRatio ? p.aspectRatio.toString() : "55",
      rimSize: p.rimSize ? p.rimSize.toString() : "16",
      speedRating: p.speedRating || "91V",
      vehicleType: p.vehicleType || "รถเก๋ง",
      dotYear: p.dotYear || "2025",
      price: p.price.toString(),
      discount: p.discount ? p.discount.toString() : "0",
      stock: p.stock !== undefined ? p.stock.toString() : "20",
      warranty: p.warranty || "",
      highlights: p.highlights || "",
      image: p.image || "",
      categoryId: p.categoryId,
      isHot: p.isHot,
      badge: p.badge || "",
      isActive: p.isActive,
    })
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.categoryId) {
      showToastMsg("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน", "error")
      return
    }

    setSaving(true)
    try {
      const url = editingProduct ? `/api/admin/products/${editingProduct.id}` : "/api/admin/products"
      const method = editingProduct ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "เกิดข้อผิดพลาดในการบันทึกข้อมูล")
      }

      showToastMsg(editingProduct ? "อัปเดตสินค้ายางรถยนต์สำเร็จ" : "เพิ่มสินค้ายางรถยนต์สำเร็จ")
      setShowModal(false)
      fetchData()
    } catch (err: any) {
      showToastMsg(err.message, "error")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("คุณแน่ใจหรือไม่ว่าต้องการลบสินค้ายางรถยนต์รายการนี้?")) return
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("เกิดข้อผิดพลาดในการลบ")
      showToastMsg("ลบสินค้ายางรถยนต์สำเร็จ")
      fetchData()
    } catch (err: any) {
      showToastMsg(err.message, "error")
    }
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6 text-slate-900">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-4 right-4 z-50 rounded-2xl p-4 text-xs font-bold text-white shadow-xl ${
          toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
        }`}>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Disc className="h-6 w-6 text-indigo-600 animate-spin-slow" /> จัดการสินค้ายางรถยนต์ (Tire Inventory)
          </h1>
          <p className="text-xs text-slate-400 mt-1">จัดการรายการยาง เพิ่ม เติมสต็อก และแก้ไขสเปกยางรถยนต์</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 shadow-xs text-xs transition-all"
        >
          <Plus className="h-4 w-4" /> เพิ่มยางรถยนต์รุ่นใหม่
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <input
          type="text"
          placeholder="ค้นหาแบรนด์ หรือรุ่นยาง..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs pl-10 focus:outline-none focus:border-indigo-500 font-medium"
        />
        <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-2.5" />
      </div>

      {/* Products Table */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">กำลังโหลดรายการยางรถยนต์...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">ไม่พบข้อมูลยางรถยนต์</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase">
                <tr>
                  <th className="p-4">รูป & รุ่นยาง</th>
                  <th className="p-4">แบรนด์</th>
                  <th className="p-4">ขนาด (Width/Aspect R)</th>
                  <th className="p-4">ราคาต่อเส้น</th>
                  <th className="p-4">สต็อก</th>
                  <th className="p-4">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredProducts.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={p.image || "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80"}
                        alt={p.name}
                        className="h-12 w-16 object-cover rounded-xl border border-slate-200"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block">{p.name}</span>
                        <span className="text-[11px] text-slate-400 font-normal">ยางปี {p.dotYear || "2025"}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-[11px] px-2.5 py-1 rounded-lg">
                        {p.brand}
                      </span>
                    </td>

                    <td className="p-4 font-bold text-slate-700">
                      {p.width && p.aspectRatio && p.rimSize
                        ? `${p.width}/${p.aspectRatio} R${p.rimSize}`
                        : "-"}
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-slate-900">฿{p.price.toLocaleString()}</span>
                      {p.discount > 0 && <span className="text-[11px] text-red-500 block font-normal">ลดเหลือ ฿{p.discount.toLocaleString()}</span>}
                    </td>

                    <td className="p-4">
                      <span className={`font-bold text-[11px] px-2.5 py-1 rounded-lg ${
                        p.stock <= 5 ? "bg-red-50 text-red-600 border border-red-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      }`}>
                        {p.stock} เส้น
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Tire Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl space-y-4 my-8 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingProduct ? "แก้ไขข้อมูลยางรถยนต์" : "เพิ่มสินค้ายางรถยนต์ใหม่"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold text-slate-700">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1">ชื่อรุ่นยางรถยนต์ *</label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น Michelin Primacy 4"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block mb-1">แบรนด์ยาง *</label>
                  <select
                    value={formData.brand}
                    onChange={e => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-bold"
                  >
                    <option value="Michelin">Michelin</option>
                    <option value="Bridgestone">Bridgestone</option>
                    <option value="Yokohama">Yokohama</option>
                    <option value="Goodyear">Goodyear</option>
                    <option value="Dunlop">Dunlop</option>
                    <option value="Maxxis">Maxxis</option>
                  </select>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block mb-1">หน้ายาง (mm)</label>
                  <input
                    type="number"
                    value={formData.width}
                    onChange={e => setFormData({ ...formData, width: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1">ซีรีส์ (%)</label>
                  <input
                    type="number"
                    value={formData.aspectRatio}
                    onChange={e => setFormData({ ...formData, aspectRatio: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1">ขอบล้อ (นิ้ว)</label>
                  <input
                    type="number"
                    value={formData.rimSize}
                    onChange={e => setFormData({ ...formData, rimSize: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1">ปียาง (DOT)</label>
                  <input
                    type="text"
                    value={formData.dotYear}
                    onChange={e => setFormData({ ...formData, dotYear: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1">ราคาปกติ (ต่อเส้น) *</label>
                  <input
                    type="number"
                    required
                    placeholder="3890"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block mb-1">ราคาพิเศษ / ส่วนลด</label>
                  <input
                    type="number"
                    placeholder="3490"
                    value={formData.discount}
                    onChange={e => setFormData({ ...formData, discount: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block mb-1">จำนวนสต็อก (เส้น)</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1">รูปภาพสินค้า (URL)</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block mb-1">รายละเอียดเพิ่มเติม</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs"
                >
                  {saving ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
