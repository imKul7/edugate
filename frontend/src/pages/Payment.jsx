import PremiumPageBackground from "../components/PremiumPageBackground"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  Receipt,
  ShieldCheck,
  UploadCloud,
  Wallet,
  XCircle,
} from "lucide-react"
import DashboardSidebar from "../components/DashboardSidebar"
import { apiUrl, getStoredUser } from "../services/api"

function Payment() {
  const navigate = useNavigate()

  const [paymentProof, setPaymentProof] = useState(null)
  const [paymentData, setPaymentData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    const fetchPaymentData = async () => {
      const user = getStoredUser()

      if (!user) return

      try {
        const admissionResponse = await fetch(
          apiUrl(`/admissions/user/${user.id}`)
        )

        const admissionData = await admissionResponse.json()

        if (!admissionResponse.ok) return

        const applicantId = admissionData.data.id

        const paymentResponse = await fetch(
          apiUrl(`/payments/applicant/${applicantId}`)
        )

        const paymentResult = await paymentResponse.json()

        if (paymentResponse.ok) {
          setPaymentData(paymentResult.data)
        }
      } catch (error) {
        console.log("Gagal mengambil data pembayaran:", error)
      }
    }

    fetchPaymentData()
  }, [])

  const handleFileChange = (event) => {
  const selectedFile = event.target.files[0]
  setPaymentProof(selectedFile || null)
}

  const getPaymentStatusText = () => {
    if (!paymentData) return "Belum Dibayar"

    if (paymentData.payment_status === "paid") {
      return "Terverifikasi"
    }

    if (paymentData.payment_status === "rejected") {
      return "Ditolak"
    }

    return "Menunggu Verifikasi"
  }

  const getPaymentStatusClass = () => {
    if (!paymentData) {
      return "bg-red-100 text-red-700"
    }

    if (paymentData.payment_status === "paid") {
      return "bg-emerald-100 text-emerald-700"
    }

    if (paymentData.payment_status === "rejected") {
      return "bg-red-100 text-red-700"
    }

    return "bg-amber-100 text-amber-700"
  }

  const renderPaymentStatusIcon = (size = 18) => {
    if (!paymentData) return <XCircle size={size} />

    if (paymentData.payment_status === "paid") {
      return <CheckCircle2 size={size} />
    }

    if (paymentData.payment_status === "rejected") {
      return <XCircle size={size} />
    }

    return <Clock size={size} />
  }

  const getPaymentStatusColor = () => {
    if (!paymentData) return "text-red-600"

    if (paymentData.payment_status === "paid") {
      return "text-emerald-700"
    }

    if (paymentData.payment_status === "rejected") {
      return "text-red-600"
    }

    return "text-amber-600"
  }

  const createPaymentNotification = async (userId) => {
    try {
      await fetch(apiUrl("/notifications"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          title: "Bukti Pembayaran Terkirim",
          message:
            "Bukti pembayaran kamu berhasil dikirim dan sedang menunggu proses verifikasi admin.",
          type: "success",
        }),
      })
    } catch (error) {
      console.error("Gagal membuat notifikasi pembayaran:", error)
    }
  }

  const isPaymentLocked =
    paymentData?.payment_status === "paid" ||
    paymentData?.payment_status === "waiting_verification"

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading || isPaymentLocked) return
    setLoading(true)
    setErrorMessage("")

    const user = getStoredUser()

    if (!user) {
      setLoading(false)
      navigate("/login")
      return
    }

    if (!paymentProof) {
      setErrorMessage("Bukti pembayaran wajib diupload")
      setLoading(false)
      return
    }

    try {
      const admissionResponse = await fetch(
        apiUrl(`/admissions/user/${user.id}`)
      )

      const admissionData = await admissionResponse.json()

      if (!admissionResponse.ok) {
        setErrorMessage("Silakan isi formulir pendaftaran terlebih dahulu")
        setLoading(false)
        return
      }

      const applicantId = admissionData.data.id

      const formData = new FormData()
      formData.append("applicant_id", applicantId)
      formData.append("amount", 250000)
      formData.append("payment_proof", paymentProof)

      const response = await fetch(apiUrl("/payments"), {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.message || "Gagal mengirim bukti pembayaran")
        setLoading(false)
        return
      }

      setPaymentData(data.data)

      localStorage.setItem("paymentStatus", "waiting_verification")
      localStorage.setItem("invoiceNumber", data.data.invoice_number)

      await createPaymentNotification(user.id)

      navigate("/dashboard")
    } catch {
      setErrorMessage("Tidak dapat terhubung ke server backend")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PremiumPageBackground>
      <DashboardSidebar activeMenu="payment" />

      <main className="min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <CreditCard size={16} />
              Pembayaran Biaya Pendaftaran
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Pembayaran
            </h1>

            <p className="mt-3 max-w-3xl text-lg text-slate-600">
              Lakukan pembayaran biaya pendaftaran dan unggah bukti pembayaran
              agar admin PMB dapat melakukan proses verifikasi.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white px-6 py-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">
              Status Pembayaran
            </p>

            <div
              className={`mt-2 flex items-center gap-2 ${getPaymentStatusColor()}`}
            >
              {renderPaymentStatusIcon(18)}
              <span className="font-bold">{getPaymentStatusText()}</span>
            </div>
          </div>
        </div>

        {/* Top Overview */}
        <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 p-8 text-white shadow-xl xl:col-span-2">
            <div className="absolute right-[-70px] top-[-70px] h-56 w-56 rounded-full bg-white/10"></div>
            <div className="absolute bottom-[-90px] left-[-70px] h-64 w-64 rounded-full bg-white/10"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-blue-50 backdrop-blur-sm">
                <Wallet size={16} />
                EduGate Payment Service
              </div>

              <h2 className="mt-5 text-3xl font-bold">
                Selesaikan Pembayaran Pendaftaran
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
                Pembayaran digunakan sebagai salah satu syarat agar pendaftaran
                dapat diproses ke tahap seleksi. Setelah bukti dikirim, admin
                akan memverifikasi pembayaran kamu.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Jenis Pembayaran</p>
                  <h3 className="mt-2 text-lg font-bold">
                    Biaya Pendaftaran
                  </h3>
                </div>

                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Total Tagihan</p>
                  <h3 className="mt-2 text-lg font-bold">Rp250.000</h3>
                </div>

                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Status</p>
                  <h3 className="mt-2 text-lg font-bold">
                    {getPaymentStatusText()}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-2xl font-bold text-slate-900">
              Informasi Rekening
            </h3>

            <div className="mt-6 rounded-3xl bg-blue-50 p-5">
              <div className="flex items-center gap-3 text-blue-700">
                <Building2 size={22} />
                <p className="font-bold">Rekening Tujuan</p>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">Bank</span>
                  <span className="font-semibold text-slate-900">
                    Bank EduGate
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">Nomor Rekening</span>
                  <span className="font-semibold text-slate-900">
                    1234567890
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">Atas Nama</span>
                  <span className="text-right font-semibold text-slate-900">
                    EduGate Admission Center
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-3xl bg-amber-50 p-5">
              <div className="flex items-center gap-3 text-amber-700">
                <AlertCircle size={22} />
                <p className="font-bold">Catatan</p>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Pastikan nominal pembayaran sesuai dengan tagihan dan bukti
                transfer terlihat jelas sebelum diupload.
              </p>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {errorMessage}
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Detail Tagihan */}
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 xl:col-span-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Detail Tagihan
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Biaya Pendaftaran
                </h2>
              </div>

              <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                <Receipt size={24} />
              </div>
            </div>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-4">
                <span className="text-slate-600">Jenis Pembayaran</span>
                <span className="font-semibold text-slate-900">
                  Biaya Pendaftaran
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-100 pb-4">
                <span className="text-slate-600">Total</span>
                <span className="text-xl font-bold text-blue-700">
                  Rp250.000
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-slate-600">Status</span>
                <span
                  className={`rounded-full px-4 py-2 text-xs font-bold ${getPaymentStatusClass()}`}
                >
                  {getPaymentStatusText()}
                </span>
              </div>

              {paymentData && (
                <>
                  <div className="flex justify-between border-b border-slate-100 pb-4">
                    <span className="text-slate-600">Nomor Invoice</span>
                    <span className="text-right font-semibold text-slate-900">
                      {paymentData.invoice_number}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-600">Bukti Pembayaran</span>
                    <span className="max-w-[180px] truncate text-right font-semibold text-slate-900">
                      {paymentData.payment_proof || "Sudah dikirim"}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 rounded-3xl bg-slate-50 p-5">
              <div className="flex items-center gap-3 text-slate-700">
                <ShieldCheck size={22} />
                <p className="font-bold">Aman & Tercatat</p>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Bukti pembayaran yang dikirim akan tercatat di database dan
                diverifikasi oleh admin PMB.
              </p>
            </div>
          </div>

          {/* Upload Bukti */}
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 xl:col-span-2">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Upload Bukti Pembayaran
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Kirim Bukti Transfer
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Pilih file bukti pembayaran dari perangkat kamu, lalu kirim
                  untuk diverifikasi oleh admin.
                </p>
              </div>

              <div
                className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                  paymentProof
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {paymentProof ? "File siap dikirim" : "Belum pilih file"}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <label
                htmlFor="payment_proof"
                className="flex cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center transition hover:border-blue-500 hover:bg-blue-50"
              >
                <div className="rounded-3xl bg-blue-100 p-5 text-blue-700">
                  <UploadCloud size={42} />
                </div>

                <p className="mt-5 text-xl font-bold text-slate-900">
                  {paymentProof
                    ? "Ganti Bukti Pembayaran"
                    : "Pilih Bukti Pembayaran"}
                </p>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Klik area ini untuk memilih file bukti pembayaran. Format yang
                  disarankan adalah JPG, PNG, atau PDF.
                </p>

                <input
                  id="payment_proof"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  disabled={isPaymentLocked}
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {paymentProof && (
                <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                        <CheckCircle2 size={22} />
                      </div>

                      <div>
                        <p className="font-bold text-slate-900">
                          File Dipilih
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          {paymentProof?.name}
                        </p>
                      </div>
                    </div>

                    <span className="w-fit rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                      Siap Upload
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-5 rounded-3xl bg-slate-50 p-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                    <CreditCard size={22} />
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900">
                      Pastikan bukti pembayaran valid
                    </h4>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                      Setelah bukti dikirim, status pembayaran akan menjadi
                      menunggu verifikasi sampai admin menyetujui pembayaran.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || isPaymentLocked}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
                >
                  {loading
                    ? "Mengirim..."
                    : paymentData?.payment_status === "paid"
                      ? "Pembayaran Terverifikasi"
                      : paymentData?.payment_status === "waiting_verification"
                        ? "Menunggu Verifikasi Admin"
                        : paymentData?.payment_status === "rejected"
                          ? "Kirim Ulang Bukti Pembayaran"
                          : "Kirim Bukti Pembayaran"}
                  {!loading && !isPaymentLocked && <ArrowRight size={18} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </PremiumPageBackground>
  )
}

export default Payment