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
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  Users,
  X,
} from "lucide-react"
import { clearSession } from "../services/api"

function AdminSidebar({ activeMenu }) {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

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

  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileOpen])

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
    setMobileOpen(false)
    clearSession()
    navigate("/login")
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-slate-950 px-4 py-3 text-white shadow-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500">
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-tight">EduGate Admin</p>
            <p className="text-[11px] text-blue-200">PMB Control Center</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu admin" : "Buka menu admin"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Backdrop overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col overflow-hidden bg-slate-950 text-white shadow-2xl transition-transform duration-300 lg:z-40 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="border-b border-white/10 px-6 pb-6 pt-7">
          <div className="flex items-center justify-between gap-2 lg:block">
            <div className="relative flex-1 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 p-5 shadow-lg">
              <div className="absolute right-[-30px] top-[-30px] h-24 w-24 rounded-full bg-white/10"></div>
              <div className="absolute bottom-[-35px] left-[-25px] h-24 w-24 rounded-full bg-white/10"></div>

              <div className="relative z-10 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <h1 className="text-xl font-extrabold tracking-tight lg:text-2xl">
                    EduGate Admin
                  </h1>
                  <p className="text-xs font-medium text-blue-100">
                    PMB Control Center
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Tutup menu"
              className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Menu Admin
          </p>

          <nav className="space-y-2" aria-label="Menu admin PMB">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeMenu === item.key

              return (
                <Link
                  key={item.key}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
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
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  Admin PMB Aktif
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Kelola pendaftar, dokumen, pembayaran, dan hasil seleksi
                  melalui panel admin EduGate.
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
    </>
  )
}

export default AdminSidebar
