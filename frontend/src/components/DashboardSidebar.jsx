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
} from "lucide-react"

function DashboardSidebar({ activeMenu }) {
  const navigate = useNavigate()
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const fetchUnreadNotifications = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"))
        const userId = user?.id || 1

        const response = await fetch(
          `http://localhost:5000/api/notifications/user/${userId}`
        )

        const result = await response.json()

        if (response.ok) {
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
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col overflow-hidden bg-slate-950 text-white shadow-2xl">
      {/* Header / Brand */}
      <div className="border-b border-white/10 px-6 pb-6 pt-7">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 p-5 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <GraduationCap size={24} />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                EduGate
              </h1>
              <p className="text-xs font-medium text-blue-100">
                Student Admission Portal
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Menu Utama
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeMenu === item.key

            return (
              <Link
                key={item.key}
                to={item.path}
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
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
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

export default DashboardSidebar