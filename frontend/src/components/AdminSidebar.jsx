import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  BarChart3,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  GraduationCap,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
  Users,
} from "lucide-react"

function AdminSidebar({ activeMenu }) {
  const navigate = useNavigate()

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light"
  })

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    localStorage.setItem("theme", theme)
  }, [theme])

  const menuItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      path: "/admin",
      icon: BarChart3,
    },
    {
      key: "applicants",
      label: "Data Pendaftar",
      path: "/admin/applicants",
      icon: Users,
    },
    {
      key: "documents",
      label: "Verifikasi Dokumen",
      path: "/admin/documents",
      icon: FileCheck2,
    },
    {
      key: "payments",
      label: "Verifikasi Pembayaran",
      path: "/admin/payments",
      icon: CreditCard,
    },
    {
      key: "selection",
      label: "Hasil Seleksi",
      path: "/admin/selection",
      icon: ClipboardCheck,
    },
  ]

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col overflow-hidden bg-slate-950 text-white shadow-2xl">
      {/* Brand */}
      <div className="border-b border-white/10 px-6 pb-6 pt-7">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 p-5 shadow-lg">
          <div className="absolute right-[-30px] top-[-30px] h-24 w-24 rounded-full bg-white/10"></div>
          <div className="absolute bottom-[-35px] left-[-25px] h-24 w-24 rounded-full bg-white/10"></div>

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <GraduationCap size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                EduGate Admin
              </h1>
              <p className="text-xs font-medium text-blue-100">
                PMB Control Center
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Menu Admin
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeMenu === item.key

            return (
              <Link
                key={item.key}
                to={item.path}
                aria-current={isActive ? "page" : undefined}
                className={`group flex items-center justify-between rounded-2xl px-4 py-4 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-900/30"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-800 text-slate-300 group-hover:bg-slate-700 group-hover:text-white"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <span>{item.label}</span>
                </div>

                <ChevronRight
                  size={18}
                  className={`transition ${
                    isActive
                      ? "text-white"
                      : "text-slate-500 group-hover:text-white"
                  }`}
                />
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Bottom Panel */}
      <div className="border-t border-white/10 px-4 py-5">
        <div className="mb-4 rounded-3xl bg-white/5 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Admin PMB Aktif
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Kelola pendaftar, dokumen, pembayaran, dan hasil seleksi melalui
                panel admin EduGate.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="mb-4 flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                theme === "dark"
                  ? "bg-indigo-500/20 text-indigo-300"
                  : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
            </div>

            <span>{theme === "dark" ? "Mode Malam" : "Mode Siang"}</span>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs ${
              theme === "dark"
                ? "bg-indigo-500/20 text-indigo-200"
                : "bg-amber-500/20 text-amber-200"
            }`}
          >
            {theme === "dark" ? "Dark" : "Light"}
          </span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 font-semibold text-red-300 transition hover:bg-red-500/20 hover:text-white"
        >
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </aside>
  )
}

export default AdminSidebar