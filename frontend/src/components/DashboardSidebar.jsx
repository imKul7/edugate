import { useEffect, useState } from "react"
import ThemeToggle from "./ThemeToggle"
import { Link, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  FileText,
  UploadCloud,
  CreditCard,
  ClipboardCheck,
  Bell,
  LogOut,
  GraduationCap,
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
} from "lucide-react"
import { apiUrl, clearSession, getStoredUser } from "../services/api"

function DashboardSidebar({ activeMenu }) {
  const navigate = useNavigate()
  const [unreadCount, setUnreadCount] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fetchUnreadNotifications = async () => {
      try {
        const user = getStoredUser()
        if (!user?.id) return

        const response = await fetch(apiUrl(`/notifications/user/${user.id}`))
        const result = await response.json()

        if (response.ok && Array.isArray(result.data)) {
          const unreadNotifications = result.data.filter(
            (notification) => notification.is_read === 0
          )

          setUnreadCount(unreadNotifications.length)
        }
      } catch (error) {
        console.log("Gagal mengambil jumlah notifikasi:", error)
      }
    }

    fetchUnreadNotifications()
  }, [activeMenu])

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
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      key: "form",
      label: "Formulir Pendaftaran",
      path: "/admission-form",
      icon: FileText,
    },
    {
      key: "document",
      label: "Upload Dokumen",
      path: "/upload-document",
      icon: UploadCloud,
    },
    {
      key: "payment",
      label: "Pembayaran",
      path: "/payment",
      icon: CreditCard,
    },
    {
      key: "selection",
      label: "Status Seleksi",
      path: "/selection-status",
      icon: ClipboardCheck,
    },
    {
      key: "notifications",
      label: "Notifikasi",
      path: "/notifications",
      icon: Bell,
    },
  ]

  const handleLogout = () => {
    setMobileOpen(false)
    clearSession()
    navigate("/login")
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
            <p className="text-lg font-extrabold leading-tight">EduGate</p>
            <p className="text-[11px] text-blue-200">Portal Calon Mahasiswa</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Backdrop overlay for mobile */}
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
        {/* Header / Brand */}
        <div className="border-b border-white/10 px-6 pb-6 pt-7">
          <div className="flex items-center justify-between gap-2 lg:block">
            <div className="flex-1 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 p-5 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <GraduationCap size={24} />
                </div>

                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight lg:text-3xl">
                    EduGate
                  </h1>
                  <p className="text-xs font-medium text-blue-100">
                    Student Admission Portal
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
            Menu Utama
          </p>

          <nav className="space-y-2" aria-label="Menu calon mahasiswa">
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
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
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

                    <div className="flex items-center gap-2">
                      <span>{item.label}</span>

                      {item.key === "notifications" && unreadCount > 0 && (
                        <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                          {unreadCount}
                        </span>
                      )}
                    </div>
                  </div>

                  <ChevronRight
                    size={18}
                    className={`transition ${
                      isActive
                        ? "translate-x-0 text-white"
                        : "translate-x-0 text-slate-500 group-hover:text-white"
                    }`}
                  />
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom panel */}
        <div className="border-t border-white/10 px-4 py-5">
          <div className="mb-4 rounded-3xl bg-white/5 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  Akun Mahasiswa Aktif
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Kamu dapat mengakses formulir, dokumen, pembayaran, dan status
                  seleksi melalui panel ini.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <ThemeToggle />
          </div>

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

export default DashboardSidebar
