"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, LogIn, User as UserIcon, Lock, Disc, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { signIn } from "next-auth/react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!username || !password) {
      setError("กรุณากรอกข้อมูลให้ครบถ้วน")
      setIsLoading(false)
      return
    }

    try {
      const res = await signIn("credentials", {
        redirect: false,
        username,
        password,
      })

      if (res?.error) {
        setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง")
      } else {
        router.push("/")
        router.refresh()
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการเข้าสู่ระบบ")
    } finally {
      setIsLoading(false)
    }
  }

  const fillAdminCredentials = () => {
    setUsername("admin")
    setPassword("admin1234")
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="relative w-full max-w-md animate-fade-in-up">
          {/* Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
            
            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-2xs mb-3">
                <Disc className="w-7 h-7 animate-spin-slow" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">เข้าสู่ระบบ TIRESHOP</h1>
              <p className="text-slate-400 text-xs mt-1 font-normal">กรอกข้อมูลผู้ใช้งานเพื่อเข้าสู่ระบบสั่งซื้อยางรถยนต์</p>
            </div>

            {/* Quick Admin Helper Button */}
            <div className="mb-6 p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                <ShieldCheck className="h-4 w-4 text-indigo-600" />
                <span>แอดมินทดสอบ: admin / admin1234</span>
              </div>
              <button
                type="button"
                onClick={fillAdminCredentials}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-white border border-indigo-200 px-2.5 py-1 rounded-xl shadow-2xs transition-all"
              >
                เติมอัตโนมัติ
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold text-center">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">ชื่อผู้ใช้ (Username)</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 h-11 rounded-xl bg-slate-50 border-slate-200 focus:border-indigo-500 focus:bg-white transition-all text-slate-900 font-medium text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">รหัสผ่าน (Password)</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-11 rounded-xl bg-slate-50 border-slate-200 focus:border-indigo-500 focus:bg-white transition-all text-slate-900 font-medium text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-xs mt-2"
              >
                {isLoading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center text-xs font-medium text-slate-500">
              ยังไม่มีบัญชีสมาชิก?{" "}
              <Link href="/register" className="text-indigo-600 font-bold hover:underline">
                สมัครสมาชิกใหม่
              </Link>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
