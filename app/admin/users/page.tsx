"use client"

import { useEffect, useState, useCallback } from "react"
import {
  Users,
  Pencil,
  Trash2,
  X,
  Search,
  Check,
  Shield,
  ShoppingCart,
  Wallet,
  Disc,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface UserData {
  id: number
  name: string | null
  username: string | null
  email: string | null
  image: string | null
  balance: number
  role: string
  createdAt: string
  _count: { orders: number; topups: number }
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserData[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState<UserData | null>(null)
  const [formData, setFormData] = useState({ username: "", email: "", balance: "", role: "USER" })
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState("")
  const [toast, setToast] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users")
      if (res.ok) {
        const data = await res.json()
        setUsers(data)
      }
    } catch (error) {
      console.error("Failed to fetch users:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
    const interval = setInterval(fetchUsers, 10000)
    return () => clearInterval(interval)
  }, [fetchUsers])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleEdit = (user: UserData) => {
    setEditingUser(user)
    setFormData({
      username: user.username || "",
      email: user.email || "",
      balance: user.balance.toString(),
      role: user.role,
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("คุณแน่ใจที่จะลบผู้ใช้นี้?")) return
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" })
      if (res.ok) {
        showToast("ลบผู้ใช้สำเร็จ")
        fetchUsers()
      } else {
        const data = await res.json()
        showToast(data.error || "เกิดข้อผิดพลาด")
      }
    } catch (error) {
      showToast("เกิดข้อผิดพลาด")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingUser) return
    setSaving(true)

    try {
      const res = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        showToast("อัพเดทผู้ใช้สำเร็จ")
        setShowModal(false)
        fetchUsers()
      }
    } catch (error) {
      showToast("เกิดข้อผิดพลาด")
    } finally {
      setSaving(false)
    }
  }

  const filteredUsers = users.filter(
    (u) =>
      (u.username || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center p-12">
        <Disc className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 text-slate-900">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-xl">
          <Check className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Users className="h-6 w-6 text-indigo-600" /> จัดการผู้ใช้งาน (Users Management)
        </h1>
        <p className="text-xs text-slate-400 mt-1">จัดการผู้ใช้งานและกำหนดสิทธิ์ในระบบ</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="ค้นหาผู้ใช้..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 font-bold text-slate-500 uppercase">
              <th className="px-6 py-3.5 text-left">ผู้ใช้</th>
              <th className="px-6 py-3.5 text-left">อีเมล</th>
              <th className="px-6 py-3.5 text-left">สิทธิ์</th>
              <th className="px-6 py-3.5 text-left">สั่งซื้อ</th>
              <th className="px-6 py-3.5 text-left">สมัครเมื่อ</th>
              <th className="px-6 py-3.5 text-right">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 flex-shrink-0 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center text-xs font-bold">
                      {(user.username || user.name || "U").charAt(0).toUpperCase()}
                    </div>
                    <span className="font-bold text-slate-900">{user.username || user.name || "-"}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500">{user.email || "-"}</td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold",
                      user.role.toUpperCase() === "ADMIN"
                        ? "bg-indigo-50 text-indigo-600 border border-indigo-100"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    )}
                  >
                    {user.role.toUpperCase() === "ADMIN" && <Shield className="h-3 w-3" />}
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                    <ShoppingCart className="h-3.5 w-3.5 text-indigo-500" />
                    {user._count.orders}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-400">
                  {new Date(user.createdAt).toLocaleDateString("th-TH")}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => handleEdit(user)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id.toString())}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400">
                  <Users className="mx-auto h-10 w-10 mb-2 text-slate-300" />
                  <p className="text-xs font-bold">ไม่พบผู้ใช้งาน</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {showModal && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={() => setShowModal(false)} />
          
          <div className="relative w-full max-w-sm rounded-3xl bg-white shadow-2xl overflow-hidden text-slate-900 border border-slate-200">
            {/* Modal Header */}
            <div className="bg-indigo-600 px-6 py-6 text-center relative text-white">
              <button 
                onClick={() => setShowModal(false)} 
                className="absolute right-4 top-4 rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-indigo-600 mb-3 shadow-md border-2 border-indigo-100">
                <span className="text-2xl font-black">
                  {(formData.username || formData.email || "U").charAt(0).toUpperCase()}
                </span>
              </div>
              <h2 className="text-lg font-bold">
                แก้ไขข้อมูลผู้ใช้
              </h2>
              <p className="text-indigo-100 text-xs mt-0.5 font-medium">
                {editingUser.email || "ไม่มีอีเมล"}
              </p>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-bold text-slate-700">
              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">ชื่อผู้ใช้งาน</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-indigo-500 outline-none bg-slate-50 font-medium"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">อีเมล ติดต่อ</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-indigo-500 outline-none bg-slate-50 font-medium"
                />
              </div>
              
              <div className="space-y-1.5 pt-1">
                <label className="uppercase tracking-wider">บทบาท / สิทธิ์การใช้งาน</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-900 outline-none bg-slate-50 cursor-pointer focus:border-indigo-500"
                >
                  <option value="USER">ผู้ใช้ทั่วไป (User)</option>
                  <option value="ADMIN">ผู้ดูแลระบบ (Admin)</option>
                </select>
              </div>

              {/* Modal Footer */}
              <div className="mt-6 flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  ย้อนกลับ
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-70"
                >
                  {saving ? "กำลังบันทึก..." : "อัปเดตข้อมูล"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
