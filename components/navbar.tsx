"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { useSession, signOut as nextAuthSignOut } from "next-auth/react"
import {
  Home,
  Disc,
  History,
  Menu,
  X,
  User,
  LogOut,
  LogIn,
  LayoutDashboard,
  ShieldCheck,
  Search,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navLinks = [
  { href: "/", label: "หน้าหลัก", icon: Home },
  { href: "/tires", label: "ค้นหายางรถยนต์", icon: Disc },
  { href: "/orders", label: "รายการสั่งซื้อของฉัน", icon: History },
]

export function Navbar() {
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const isAuthenticated = status === "authenticated"
  const user = session?.user
  const isAdmin = (user as any)?.role === "ADMIN"

  const handleLogout = () => {
    nextAuthSignOut()
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 text-slate-900 backdrop-blur-xl shadow-xs transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 p-2 shadow-xs transition-transform duration-300 group-hover:scale-105">
              <Disc className="h-5 w-5 animate-spin-slow" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-slate-900 flex items-center gap-1">
                TIRE<span className="text-indigo-600">SHOP</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase -mt-1">
                ยางรถยนต์คุณภาพสูง
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60 shadow-xs">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200",
                    isActive
                      ? "bg-white text-indigo-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5 transition-transform duration-200", isActive && "scale-110 text-indigo-600")} />
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Right Side User / Login */}
          <div className="flex items-center gap-2.5">
            {isAdmin && (
              <Link href="/admin">
                <Button size="sm" className="hidden sm:flex bg-indigo-600 hover:bg-indigo-700 text-white font-bold gap-1.5 rounded-full shadow-xs text-xs">
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  หลังบ้านแอดมิน
                </Button>
              </Link>
            )}

            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 rounded-full bg-slate-100/90 p-1 pr-3 hover:bg-slate-200/70 border border-slate-200 transition-all text-left">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-xs">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                      <div className="hidden md:flex flex-col">
                        <span className="text-xs font-bold text-slate-800 max-w-[100px] truncate">{user.name || user.email}</span>
                        <span className="text-[9px] text-indigo-600 font-bold">
                          {isAdmin ? "ผู้ดูแลระบบ" : "สมาชิก"}
                        </span>
                      </div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 rounded-2xl bg-white text-slate-900 border-slate-200 p-2 shadow-xl">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{user.name || "ผู้ใช้งาน"}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                    </div>

                    {isAdmin && (
                      <DropdownMenuItem asChild className="rounded-xl focus:bg-indigo-50 focus:text-indigo-600 my-1 cursor-pointer font-bold text-xs">
                        <Link href="/admin" className="flex items-center gap-2">
                          <ShieldCheck className="h-4 w-4 text-indigo-600" />
                          ระบบจัดการหลังบ้าน (Admin)
                        </Link>
                      </DropdownMenuItem>
                    )}

                    <DropdownMenuItem asChild className="rounded-xl focus:bg-slate-50 focus:text-slate-900 my-1 cursor-pointer text-xs font-medium">
                      <Link href="/orders" className="flex items-center gap-2">
                        <History className="h-4 w-4 text-indigo-600" />
                        รายการสั่งซื้อของฉัน
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator className="bg-slate-100" />

                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="rounded-xl text-red-600 focus:bg-red-50 my-1 cursor-pointer font-bold text-xs"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      ออกจากระบบ
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full font-bold text-xs">
                    <LogIn className="h-3.5 w-3.5 mr-1" />
                    เข้าสู่ระบบ
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold text-xs shadow-xs">
                    สมัครสมาชิก
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 lg:hidden border border-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pt-3 pb-6 lg:hidden animate-in slide-in-from-top-2">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-bold transition-all",
                    isActive
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              )
            })}

            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-bold bg-indigo-600 text-white shadow-xs"
              >
                <LayoutDashboard className="h-4 w-4" />
                ระบบหลังบ้านแอดมิน
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
