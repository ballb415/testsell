"use client"

import Link from "next/link"
import { 
  Disc, 
  ShieldCheck, 
  Truck, 
  ChevronRight
} from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/80 bg-white pt-12 pb-10 text-slate-500 mt-20 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 p-1.5 shadow-2xs">
                <Disc className="h-5 w-5 animate-spin-slow" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-slate-900 flex items-center gap-1">
                  TIRE<span className="text-indigo-600">SHOP</span>
                </span>
                <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase -mt-1">
                  ยางรถยนต์คุณภาพสูง
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-500 leading-relaxed max-w-md font-normal">
              ศูนย์รวมยางรถยนต์แบรนด์ชั้นนำของแท้ 100% Michelin, Bridgestone, Yokohama, Goodyear, Dunlop, Maxxis พร้อมบริการจัดส่งด่วนทั่วประเทศ รับประกันศูนย์สูงสุด 6 ปี
            </p>

            <div className="pt-1 flex items-center gap-3 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>รับประกันศูนย์สูงสุด 6 ปี</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80">
                <Truck className="h-4 w-4 text-indigo-600" />
                <span>จัดส่งด่วนทั่วไทย</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-l-2 border-indigo-600 pl-2">
              เมนูลัด (Quick Links)
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-600" /> หน้าหลัก
                </Link>
              </li>
              <li>
                <Link href="/tires" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-600" /> ค้นหายางรถยนต์
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-600" /> ติดตามคำสั่งซื้อ
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-600" /> ระบบผู้ดูแลระบบ (Admin)
                </Link>
              </li>
            </ul>
          </div>

          {/* Tire Sizes */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-l-2 border-indigo-600 pl-2">
              ขนาดยางยอดนิยม
            </h3>
            <div className="flex flex-wrap gap-1.5 text-xs font-bold">
              {["R15", "R16", "R17", "R18", "R19", "R20", "205/55R16", "215/55R17", "225/45R18"].map((size) => (
                <Link
                  key={size}
                  href={`/tires`}
                  className="bg-slate-50 hover:bg-indigo-600 hover:text-white text-slate-600 px-2.5 py-1 rounded-lg border border-slate-200 transition-all"
                >
                  {size}
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-100 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© 2026 TIRESHOP Thailand. สงวนลิขสิทธิ์ทุกประการ</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-600 transition-colors">เงื่อนไขการรับประกัน</span>
            <span>•</span>
            <span className="hover:text-slate-600 transition-colors">นโยบายความเป็นส่วนตัว</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
