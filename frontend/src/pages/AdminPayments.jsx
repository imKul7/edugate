import { useEffect, useMemo, useState } from "react"
import {
  BadgeCheck,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  Receipt,
  Search,
  ShieldCheck,
  Wallet,
  XCircle,
} from "lucide-react"
import AdminSidebar from "../components/AdminSidebar"
import { apiUrl } from "../services/api"

function AdminPayments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [processingId, setProcessingId] = useState(null)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await fetch(apiUrl("/payments"))
        const data = await response.json()

        if (response.ok) {
          setPayments(data.data)
        }
      } catch (error) {
        console.log("Gagal mengambil data pembayaran:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPayments()
  }, [])

  const openPaymentFile = async (
    paymentId
  ) => {
    const previewWindow = window.open("", "_blank")

    if (!previewWindow) {
      alert(
        "Popup diblokir browser. Izinkan popup untuk membuka bukti pembayaran."
      )
      return
    }

    previewWindow.document.write(
      "<p style='font-family:Arial;padding:24px'>Memuat bukti pembayaran...</p>"
    )

    try {
      const token = localStorage.getItem("token")

      const response = await fetch(apiUrl(`/payments/proof/${paymentId}`), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))

        previewWindow.close()
        setFeedback({
          type: "error",
          text: data.message || "Gagal membuka bukti pembayaran",
        })
        return
      }

      const blob = await response.blob()
      const objectUrl = URL.createObjectURL(blob)

      previewWindow.location.href = objectUrl

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 300000)
    } catch {
      previewWindow.close()
      setFeedback({
        type: "error",
        text: "Tidak dapat membuka bukti pembayaran dari server",
      })
    }
  }

  const createPaymentVerificationNotification = async (payment, status) => {
    try {
      const userId =
        payment.user_id || payment.userId || payment.applicant_user_id
      if (!userId) return

      const applicantName = payment.full_name || "Calon mahasiswa"

      const title =
        status === "paid"
          ? "Pembayaran Berhasil Diverifikasi"
          : "Pembayaran Ditolak"

      const message =
        status === "paid"
          ? `Halo ${applicantName}, pembayaran pendaftaran kamu telah diverifikasi oleh admin PMB.`
          : `Halo ${applicantName}, pembayaran kamu ditolak. Silakan periksa kembali bukti pembayaran yang sudah kamu upload.`

      const type = status === "paid" ? "success" : "danger"

      await fetch(apiUrl("/notifications"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          title,
          message,
          type,
        }),
      })
    } catch (error) {
      console.error("Gagal membuat notifikasi verifikasi pembayaran:", error)
    }
  }

  const handleApprove = async (payment) => {
    const paymentId = payment.id
    if (processingId === paymentId) return
    setProcessingId(paymentId)
    setFeedback(null)

    try {
      const response = await fetch(apiUrl(`/payments/verify/${paymentId}`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          payment_status: "paid",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data.message || "Gagal memverifikasi pembayaran",
        })
        return
      }

      setPayments((prev) =>
        prev.map((item) =>
          item.id === paymentId
            ? {
                ...item,
                payment_status: "paid",
              }
            : item
        )
      )

      await createPaymentVerificationNotification(payment, "paid")

      setFeedback({
        type: "success",
        text: `Pembayaran milik ${payment.full_name} berhasil diverifikasi.`,
      })
    } catch {
      setFeedback({
        type: "error",
        text: "Tidak dapat terhubung ke server backend",
      })
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (payment) => {
    const paymentId = payment.id
    if (processingId === paymentId) return
    setProcessingId(paymentId)
    setFeedback(null)

    try {
      const response = await fetch(apiUrl(`/payments/verify/${paymentId}`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          payment_status: "rejected",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data.message || "Gagal menolak pembayaran",
        })
        return
      }

      setPayments((prev) =>
        prev.map((item) =>
          item.id === paymentId
            ? {
                ...item,
                payment_status: "rejected",
              }
            : item
        )
      )

      await createPaymentVerificationNotification(payment, "rejected")

      setFeedback({
        type: "success",
        text: `Pembayaran milik ${payment.full_name} ditolak dan perlu diperiksa ulang.`,
      })
    } catch {
      setFeedback({
        type: "error",
        text: "Tidak dapat terhubung ke server backend",
      })
    } finally {
      setProcessingId(null)
    }
  }

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const keyword = searchTerm.toLowerCase()

      return (
        payment.full_name?.toLowerCase().includes(keyword) ||
        payment.registration_number?.toLowerCase().includes(keyword) ||
        payment.invoice_number?.toLowerCase().includes(keyword) ||
        payment.payment_status?.toLowerCase().includes(keyword) ||
        payment.payment_proof?.toLowerCase().includes(keyword)
      )
    })
  }, [payments, searchTerm])

  const stats = {
    total: payments.length,
    waiting: payments.filter(
      (payment) =>
        payment.payment_status !== "paid" &&
        payment.payment_status !== "rejected"
    ).length,
    paid: payments.filter((payment) => payment.payment_status === "paid").length,
    rejected: payments.filter(
      (payment) => payment.payment_status === "rejected"
    ).length,
  }

  const getPaymentStatusText = (status) => {
    if (status === "paid") return "Terverifikasi"
    if (status === "rejected") return "Ditolak"
    return "Menunggu Verifikasi"
  }

  const getPaymentStatusClass = (status) => {
    if (status === "paid") {
      return "admin-badge-success bg-emerald-100 text-emerald-700"
    }

    if (status === "rejected") {
      return "admin-badge-danger bg-red-100 text-red-700"
    }

    return "admin-badge-warning bg-amber-100 text-amber-700"
  }

  const formatRupiah = (amount) => {
    return `Rp${Number(amount || 0).toLocaleString("id-ID")}`
  }

  return (
    <div className="admin-page relative min-h-screen bg-slate-100 text-slate-900">
      <AdminSidebar activeMenu="payments" />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-120px] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"></div>
        <div className="absolute right-[-120px] top-[160px] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl"></div>
        <div className="absolute bottom-[-140px] left-[30%] h-96 w-96 rounded-full bg-violet-500/10 blur-3xl"></div>
      </div>

      <main className="relative z-10 min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        <div className="mx-auto w-full max-w-[1400px]">
          {feedback && (
            <div
              className={`mb-6 rounded-2xl border px-5 py-4 text-sm font-semibold ${
                feedback.type === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              {feedback.text}
            </div>
          )}
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="admin-card admin-border mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
                <ShieldCheck size={16} />
                Payment Verification Center
              </div>

              <h1 className="admin-title text-4xl font-extrabold tracking-tight text-slate-900">
                Verifikasi Pembayaran
              </h1>

              <p className="admin-text mt-2 max-w-2xl text-lg text-slate-600">
                Periksa bukti pembayaran biaya pendaftaran calon mahasiswa dan
                tentukan status verifikasi pembayaran.
              </p>
            </div>

            <div className="admin-card admin-border rounded-3xl border border-slate-200 bg-white/80 px-6 py-5 shadow-sm backdrop-blur">
              <p className="admin-text text-sm font-semibold text-slate-500">
                Total Pembayaran Masuk
              </p>
              <div className="mt-2 flex items-center gap-2 text-blue-700">
                <Receipt size={20} />
                <span className="text-2xl font-extrabold">{stats.total}</span>
              </div>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Total Pembayaran
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-blue-700">
                    {stats.total}
                  </h3>
                </div>

                <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <CreditCard size={24} />
                </div>
              </div>
            </div>

            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Menunggu
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-amber-700">
                    {stats.waiting}
                  </h3>
                </div>

                <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
                  <Clock3 size={24} />
                </div>
              </div>
            </div>

            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Terverifikasi
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-emerald-700">
                    {stats.paid}
                  </h3>
                </div>

                <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                  <BadgeCheck size={24} />
                </div>
              </div>
            </div>

            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Ditolak
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-red-700">
                    {stats.rejected}
                  </h3>
                </div>

                <div className="rounded-2xl bg-red-100 p-3 text-red-700">
                  <XCircle size={24} />
                </div>
              </div>
            </div>
          </div>

          <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Daftar Pembayaran Pendaftar
                </p>
                <h2 className="admin-title mt-1 text-2xl font-extrabold text-slate-900">
                  Monitoring Pembayaran Masuk
                </h2>
                <p className="admin-text mt-2 text-sm text-slate-600">
                  Data pembayaran ditampilkan langsung dari Payment Service.
                </p>
              </div>

              <div className="admin-soft-card flex w-full items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 lg:w-96">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Cari nama, invoice, nomor, atau status..."
                  className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {loading ? (
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-6 text-slate-600">
                Memuat data pembayaran...
              </div>
            ) : filteredPayments.length === 0 ? (
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-6 text-slate-600">
                Data pembayaran tidak ditemukan.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[1400px] table-fixed text-left text-sm">
                  <colgroup>
                    <col className="w-[70px]" />
                    <col className="w-[230px]" />
                    <col className="w-[190px]" />
                    <col className="w-[230px]" />
                    <col className="w-[140px]" />
                    <col className="w-[280px]" />
                    <col className="w-[210px]" />
                    <col className="w-[160px]" />
                  </colgroup>

                  <thead>
                    <tr className="admin-table-head admin-border border-b border-slate-200 bg-slate-100 text-slate-700">
                      <th className="px-5 py-4 font-bold">No</th>
                      <th className="px-5 py-4 font-bold">Nama</th>
                      <th className="px-5 py-4 font-bold">No. Pendaftaran</th>
                      <th className="px-5 py-4 font-bold">Invoice</th>
                      <th className="px-5 py-4 font-bold">Total</th>
                      <th className="px-5 py-4 font-bold">Bukti</th>
                      <th className="w-[190px] px-5 py-4 font-bold">
                        Status
                      </th>
                      <th className="px-5 py-4 font-bold">Aksi</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200">
                    {filteredPayments.map((payment, index) => (
                      <tr
                        key={payment.id}
                        className="admin-table-row transition hover:bg-slate-50/70"
                      >
                        <td className="admin-text px-5 py-4 font-medium text-slate-700">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4">
                          <div>
                            <p className="admin-title font-bold text-slate-900">
                              {payment.full_name}
                            </p>
                            <p className="admin-text mt-1 text-xs text-slate-500">
                              ID Pembayaran: {payment.id}
                            </p>
                          </div>
                        </td>

                        <td className="admin-text px-5 py-4 font-semibold text-slate-700">
                          {payment.registration_number}
                        </td>

                        <td className="admin-text px-5 py-4 font-semibold text-slate-700">
                          {payment.invoice_number}
                        </td>

                        <td className="px-5 py-4 font-bold text-slate-900">
                          {formatRupiah(payment.amount)}
                        </td>

                        <td className="px-5 py-4">
                          {payment.payment_proof ? (
                            <button
                              type="button"
                              onClick={() =>
                                openPaymentFile(payment.id)
                              }
                              className="admin-soft-card inline-flex items-center rounded-xl bg-blue-100 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-200"
                            >
                              <FileText size={14} className="mr-2 shrink-0" />
                              Lihat Bukti
                            </button>
                          ) : (
                            <span className="admin-badge-danger rounded-full bg-red-100 px-4 py-2 text-xs font-bold text-red-700">
                              Belum Upload
                            </span>
                          )}
                        </td>

                        <td className="w-[190px] px-5 py-4">
                          <span
                            className={`inline-flex min-w-[155px] items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold ${getPaymentStatusClass(
                              payment.payment_status
                            )}`}
                          >
                            {getPaymentStatusText(payment.payment_status)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={processingId === payment.id}
                              onClick={() => handleApprove(payment)}
                              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                            >
                              <CheckCircle2 size={14} />
                              Terima
                            </button>

                            <button
                              type="button"
                              disabled={processingId === payment.id}
                              onClick={() => handleReject(payment)}
                              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                            >
                              <XCircle size={14} />
                              Tolak
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="admin-soft-card mt-6 rounded-2xl bg-blue-50 p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <Wallet size={22} />
                </div>

                <div>
                  <h4 className="font-bold text-blue-800">
                    Payment Service
                  </h4>
                  <p className="admin-text mt-2 text-sm leading-6 text-slate-600">
                    Pada konsep SOA, halaman ini mewakili layanan untuk membuat
                    tagihan, menerima bukti pembayaran, dan memverifikasi status
                    pembayaran pendaftaran.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminPayments