"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, LogIn, User as UserIcon, Lock, Disc, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { signIn } from "next-auth/react"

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
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative bg-slate-950 text-white">
      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Card */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 backdrop-blur-2xl shadow-2xl p-8">
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 mb-3">
              <Disc className="w-8 h-8 animate-spin-slow" />
            </div>
            <h1 className="text-2xl font-black text-white">เข้าสู่ระบบ TIRESHOP</h1>
            <p className="text-slate-400 text-xs mt-1">กรอกข้อมูลผู้ใช้งานเพื่อเข้าสู่ระบบสั่งซื้อยางรถยนต์</p>
          </div>

          {/* Quick Admin Helper Button */}
          <div className="mb-6 p-3 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              <span>แอดมินทดสอบ: admin / admin1234</span>
            </div>
            <button
              type="button"
              onClick={fillAdminCredentials}
              className="text-xs font-extrabold text-slate-950 bg-amber-400 hover:bg-amber-300 px-2.5 py-1 rounded-lg shadow-xs"
            >
              เติมอัตโนมัติ
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-bold text-center">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">ชื่อผู้ใช้ (Username)</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-11 h-12 rounded-xl bg-slate-800 border-slate-700 focus:border-amber-400 focus:bg-slate-800 transition-all text-white font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">รหัสผ่าน (Password)</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-11 pr-11 h-12 rounded-xl bg-slate-800 border-slate-700 focus:border-amber-400 focus:bg-slate-800 transition-all text-white font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-base shadow-lg shadow-amber-500/20 mt-2"
            >
              {isLoading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-xs font-medium text-slate-400">
            ยังไม่มีบัญชีสมาชิก?{" "}
            <Link href="/register" className="text-amber-400 font-bold hover:underline">
              สมัครสมาชิกใหม่
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}
