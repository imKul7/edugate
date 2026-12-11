import { useCallback, useEffect, useState } from "react"
import DashboardSidebar from "../components/DashboardSidebar"
import PremiumPageBackground from "../components/PremiumPageBackground"
import { Bell, CheckCircle, AlertCircle, Info, XCircle } from "lucide-react"
import { apiUrl, getStoredUser } from "../services/api"

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  const user = getStoredUser()
  const userId = user?.id

  const getTypeIcon = (type) => {
    if (type === "success") return <CheckCircle size={22} />
    if (type === "warning") return <AlertCircle size={22} />
    if (type === "danger") return <XCircle size={22} />
    return <Info size={22} />
  }

  const getTypeStyle = (type) => {
    if (type === "success") return "bg-green-50 text-green-700 border-green-200"
    if (type === "warning") return "bg-yellow-50 text-yellow-700 border-yellow-200"
    if (type === "danger") return "bg-red-50 text-red-700 border-red-200"
    return "bg-blue-50 text-blue-700 border-blue-200"
  }

  const fetchNotifications = useCallback(async () => {
    if (!userId) {
      setLoading(false)
      return
    }

    try {
      setErrorMessage("")
      const response = await fetch(apiUrl(`/notifications/user/${userId}`))

      const result = await response.json()

      if (response.ok && Array.isArray(result.data)) {
        setNotifications(result.data)
      } else {
        setErrorMessage(result.message || "Gagal mengambil notifikasi")
      }
    } catch (error) {
      console.error(error)
      setErrorMessage("Tidak dapat terhubung ke server")
    } finally {
      setLoading(false)
    }
  }, [userId])

  const markAsRead = async (id) => {
    try {
      const response = await fetch(apiUrl(`/notifications/${id}/read`), {
        method: "PUT",
      })

      if (response.ok) {
        fetchNotifications()
      }
    } catch (error) {
      console.error(error)
      setErrorMessage("Gagal menandai notifikasi")
    }
  }

  const markAllAsRead = async () => {
    if (!userId) return
    try {
      const response = await fetch(
        apiUrl(`/notifications/user/${userId}/read-all`),
        {
          method: "PUT",
        }
      )

      if (response.ok) {
        fetchNotifications()
      }
    } catch (error) {
      console.error(error)
      setErrorMessage("Gagal menandai semua notifikasi")
    }
  }

  useEffect(() => {
    let active = true
    const run = async () => {
      if (!active) return
      await fetchNotifications()
    }
    run()
    return () => {
      active = false
    }
  }, [fetchNotifications])

  const unreadCount = notifications.filter(
    (notification) => notification.is_read === 0
  ).length

  return (
    <PremiumPageBackground>
      <DashboardSidebar activeMenu="notifications" />

      <main className="min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Notifikasi
            </h2>
            <p className="mt-2 text-slate-600">
              Lihat informasi terbaru terkait proses pendaftaran kamu.
            </p>
          </div>

          <button
            type="button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            Tandai Semua Dibaca
          </button>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Bell size={26} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-500">
                Notifikasi Belum Dibaca
              </p>
              <h3 className="text-2xl font-bold text-slate-900">
                {unreadCount} Notifikasi
              </h3>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          {loading ? (
            <p className="text-slate-600">Memuat notifikasi...</p>
          ) : notifications.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <p className="font-semibold text-slate-700">
                Belum ada notifikasi
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Notifikasi terkait pendaftaran akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`rounded-2xl border p-5 ${
                    notification.is_read === 0
                      ? "border-blue-200 bg-blue-50/40"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${getTypeStyle(
                          notification.type
                        )}`}
                      >
                        {getTypeIcon(notification.type)}
                      </div>

                      <div>
                        <div className="mb-1 flex items-center gap-2">
                          <h3 className="font-bold text-slate-900">
                            {notification.title}
                          </h3>

                          {notification.is_read === 0 && (
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                              Baru
                            </span>
                          )}
                        </div>

                        <p className="text-sm leading-6 text-slate-600">
                          {notification.message}
                        </p>

                        <p className="mt-3 text-xs text-slate-400">
                          {new Date(notification.created_at).toLocaleString(
                            "id-ID"
                          )}
                        </p>
                      </div>
                    </div>

                    {notification.is_read === 0 && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Tandai Dibaca
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </PremiumPageBackground>
  )
}

export default Notifications