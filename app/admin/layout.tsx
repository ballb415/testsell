"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { useEffect, useState } from "react"
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Disc,
  LogOut,
  Tags,
  Ticket,
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarLinks = [
  { href: "/admin", label: "ภาพรวม (Dashboard)", icon: LayoutDashboard },
  { href: "/admin/products", label: "ยางรถยนต์ (Products)", icon: Package },
  { href: "/admin/categories", label: "หมวดหมู่อยาง", icon: Tags },
  { href: "/admin/orders", label: "คำสั่งซื้อ (Orders)", icon: ShoppingCart },
  { href: "/admin/users", label: "ผู้ใช้งาน (Users)", icon: Users },
  { href: "/admin/coupons", label: "คูปองส่วนลด", icon: Ticket },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)

  const isAdmin = (session?.user as any)?.role === "ADMIN"

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    } else if (status === "authenticated" && !isAdmin) {
      router.push("/")
    }
  }, [status, session, router, isAdmin])

  if (status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-slate-900">
        <div className="flex flex-col items-center gap-3">
          <Disc className="h-8 w-8 animate-spin text-indigo-600" />
          <p className="text-xs font-bold text-slate-500">กำลังตรวจสอบสิทธิ์ผู้ดูแลระบบ...</p>
        </div>
      </div>
    )
  }

  if (status !== "authenticated" || !isAdmin) {
    return null
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col border-r border-slate-200 bg-white transition-all duration-300 shadow-2xs",
          collapsed ? "w-[68px]" : "w-[240px]"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-100 px-4">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 font-bold border border-indigo-100">
            <Disc className="h-5 w-5 animate-spin-slow" />
          </div>
          {!collapsed && (
            <span className="text-base font-black tracking-tight text-slate-900 flex items-center gap-1">
              TIRE<span className="text-indigo-600">ADMIN</span>
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold transition-all",
                  isActive
                    ? "bg-indigo-50 text-indigo-600 font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <Icon className={cn("h-4 w-4 flex-shrink-0", isActive && "text-indigo-600")} />
                {!collapsed && <span>{link.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-slate-100 p-3 space-y-1">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-bold text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-all"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4 flex-shrink-0" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 flex-shrink-0" />
                <span>ย่อเมนู</span>
              </>
            )}
          </button>
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold text-indigo-600 transition-all hover:bg-indigo-50",
              collapsed && "justify-center"
            )}
          >
            <Disc className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>กลับสู่หน้าเว็บร้านขายยาง</span>}
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold text-red-600 transition-all hover:bg-red-50",
              collapsed && "justify-center"
            )}
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>ออกจากระบบ</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50">
        {children}
      </main>
    </div>
  )
}
