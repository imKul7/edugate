import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  UserCheck,
  XCircle,
} from "lucide-react"
import DashboardSidebar from "../components/DashboardSidebar"
import PremiumPageBackground from "../components/PremiumPageBackground"

function ApplicantDashboard() {
  const [admission, setAdmission] = useState(null)
  const [documentData, setDocumentData] = useState(null)
  const [paymentData, setPaymentData] = useState(null)
  const [loadingAdmission, setLoadingAdmission] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      const user = JSON.parse(localStorage.getItem("user"))

      if (!user) {
        setLoadingAdmission(false)
        return
      }

      try {
        const admissionResponse = await fetch(
          `http://localhost:5000/api/admissions/user/${user.id}`
        )

        const admissionResult = await admissionResponse.json()

        if (admissionResponse.ok) {
          const admissionData = admissionResult.data

          setAdmission(admissionData)
          localStorage.setItem("formStatus", "completed")
          localStorage.setItem(
            "registrationNumber",
            admissionData.registration_number
          )

          const documentResponse = await fetch(
            `http://localhost:5000/api/documents/applicant/${admissionData.id}`
          )

          const documentResult = await documentResponse.json()

          if (documentResponse.ok) {
            setDocumentData(documentResult.data)
            localStorage.setItem(
              "documentStatus",
              documentResult.data.verification_status
            )
          }

          const paymentResponse = await fetch(
            `http://localhost:5000/api/payments/applicant/${admissionData.id}`
          )

          const paymentResult = await paymentResponse.json()

          if (paymentResponse.ok) {
            setPaymentData(paymentResult.data)
            localStorage.setItem(
              "paymentStatus",
              paymentResult.data.payment_status
            )
            localStorage.setItem(
              "invoiceNumber",
              paymentResult.data.invoice_number
            )
          }
        }
      } catch (error) {
        console.log("Gagal mengambil data dashboard:", error)
      } finally {
        setLoadingAdmission(false)
      }
    }

    fetchDashboardData()
  }, [])

  const isFormCompleted = admission !== null

  const isDocumentUploaded = documentData !== null
  const isDocumentVerified = documentData?.verification_status === "verified"
  const isDocumentRevision = documentData?.verification_status === "revision"

  const isPaymentSubmitted = paymentData !== null
  const isPaymentPaid = paymentData?.payment_status === "paid"
  const isPaymentRejected = paymentData?.payment_status === "rejected"

  const getGreeting = () => {
    const hour = new Date().getHours()

    if (hour < 11) return "Selamat pagi"
    if (hour < 15) return "Selamat siang"
    if (hour < 18) return "Selamat sore"
    return "Selamat malam"
  }

  const getDocumentText = () => {
    if (isDocumentVerified) return "Terverifikasi"
    if (isDocumentRevision) return "Perlu Revisi"
    if (isDocumentUploaded) return "Menunggu Verifikasi"
    return "Belum Upload"
  }

  const getDocumentColor = () => {
    if (isDocumentVerified) return "text-emerald-700"
    if (isDocumentRevision) return "text-red-600"
    if (isDocumentUploaded) return "text-amber-600"
    return "text-red-600"
  }

  const getDocumentBadgeClass = () => {
    if (isDocumentVerified) return "bg-emerald-100 text-emerald-700"
    if (isDocumentRevision) return "bg-red-100 text-red-700"
    if (isDocumentUploaded) return "bg-amber-100 text-amber-700"
    return "bg-red-100 text-red-700"
  }

  const getDocumentProgressText = () => {
    if (isDocumentVerified) return "Terverifikasi"
    if (isDocumentRevision) return "Perlu Revisi"
    if (isDocumentUploaded) return "Menunggu"
    return "Belum"
  }

  const getPaymentText = () => {
    if (isPaymentPaid) return "Terverifikasi"
    if (isPaymentRejected) return "Ditolak"
    if (isPaymentSubmitted) return "Menunggu Verifikasi"
    return "Belum Dibayar"
  }

  const getPaymentColor = () => {
    if (isPaymentPaid) return "text-emerald-700"
    if (isPaymentRejected) return "text-red-600"
    if (isPaymentSubmitted) return "text-amber-600"
    return "text-red-600"
  }

  const getPaymentBadgeClass = () => {
    if (isPaymentPaid) return "bg-emerald-100 text-emerald-700"
    if (isPaymentRejected) return "bg-red-100 text-red-700"
    if (isPaymentSubmitted) return "bg-amber-100 text-amber-700"
    return "bg-red-100 text-red-700"
  }

  const getPaymentProgressText = () => {
    if (isPaymentPaid) return "Terverifikasi"
    if (isPaymentRejected) return "Ditolak"
    if (isPaymentSubmitted) return "Menunggu"
    return "Belum"
  }

  const progressValue = () => {
    let total = 25

    if (isFormCompleted) total = 50
    if (isDocumentUploaded) total = 75
    if (isPaymentSubmitted) total = 100

    return total
  }

  const getNextStep = () => {
    if (!isFormCompleted) {
      return {
        title: "Lengkapi Formulir Pendaftaran",
        description:
          "Isi biodata lengkap dan pilih program studi agar proses pendaftaran dapat dilanjutkan.",
        buttonText: "Isi Formulir",
        link: "/admission-form",
        icon: FileText,
      }
    }

    if (!isDocumentUploaded || isDocumentRevision) {
      return {
        title: "Upload Dokumen Persyaratan",
        description:
          "Unggah KTP, ijazah, pas foto, dan kartu keluarga untuk proses verifikasi admin.",
        buttonText: "Upload Dokumen",
        link: "/upload-document",
        icon: UploadCloud,
      }
    }

    if (!isPaymentSubmitted || isPaymentRejected) {
      return {
        title: "Selesaikan Pembayaran",
        description:
          "Kirim bukti pembayaran biaya pendaftaran agar admin dapat memverifikasi pembayaranmu.",
        buttonText: "Ke Pembayaran",
        link: "/payment",
        icon: CreditCard,
      }
    }

    if (!isDocumentVerified || !isPaymentPaid) {
      return {
        title: "Menunggu Verifikasi Admin",
        description:
          "Dokumen dan pembayaran kamu sedang diperiksa oleh admin PMB. Pantau status secara berkala.",
        buttonText: "Lihat Status",
        link: "/selection-status",
        icon: Clock,
      }
    }

    return {
      title: "Pendaftaran Sudah Lengkap",
      description:
        "Semua tahap utama sudah selesai. Silakan pantau hasil seleksi akhir pada halaman status seleksi.",
      buttonText: "Cek Status Seleksi",
      link: "/selection-status",
      icon: ShieldCheck,
    }
  }

  const nextStep = getNextStep()
  const NextStepIcon = nextStep.icon

  const statusCards = [
    {
      title: "Status Akun",
      value: "Aktif",
      desc: "Akun calon mahasiswa aktif.",
      icon: UserCheck,
      color: "text-emerald-700",
      iconBox: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Formulir",
      value: loadingAdmission
        ? "Memuat..."
        : isFormCompleted
        ? "Sudah Diisi"
        : "Belum Diisi",
      desc: "Data pendaftaran mahasiswa.",
      icon: FileText,
      color: isFormCompleted ? "text-emerald-700" : "text-amber-600",
      iconBox: isFormCompleted
        ? "bg-emerald-100 text-emerald-700"
        : "bg-amber-100 text-amber-700",
    },
    {
      title: "Dokumen",
      value: getDocumentText(),
      desc: "Status verifikasi dokumen.",
      icon: UploadCloud,
      color: getDocumentColor(),
      iconBox: isDocumentVerified
        ? "bg-emerald-100 text-emerald-700"
        : isDocumentRevision
        ? "bg-red-100 text-red-700"
        : isDocumentUploaded
        ? "bg-amber-100 text-amber-700"
        : "bg-red-100 text-red-700",
    },
    {
      title: "Pembayaran",
      value: getPaymentText(),
      desc: "Status pembayaran pendaftaran.",
      icon: CreditCard,
      color: getPaymentColor(),
      iconBox: isPaymentPaid
        ? "bg-emerald-100 text-emerald-700"
        : isPaymentRejected
        ? "bg-red-100 text-red-700"
        : isPaymentSubmitted
        ? "bg-amber-100 text-amber-700"
        : "bg-red-100 text-red-700",
    },
  ]

  const progressSteps = [
    {
      number: 1,
      title: "Registrasi Akun",
      desc: "Akun calon mahasiswa berhasil dibuat.",
      icon: UserCheck,
      badge: "Selesai",
      badgeClass: "bg-emerald-100 text-emerald-700",
      iconClass: "bg-blue-100 text-blue-700",
    },
    {
      number: 2,
      title: "Isi Formulir",
      desc: "Lengkapi biodata dan pilih program studi.",
      icon: FileText,
      badge: isFormCompleted ? "Selesai" : "Menunggu",
      badgeClass: isFormCompleted
        ? "bg-emerald-100 text-emerald-700"
        : "bg-amber-100 text-amber-700",
      iconClass: "bg-indigo-100 text-indigo-700",
    },
    {
      number: 3,
      title: "Upload Dokumen",
      desc: "Unggah dokumen persyaratan pendaftaran.",
      icon: UploadCloud,
      badge: getDocumentProgressText(),
      badgeClass: getDocumentBadgeClass(),
      iconClass: "bg-cyan-100 text-cyan-700",
    },
    {
      number: 4,
      title: "Pembayaran",
      desc: "Lakukan pembayaran biaya pendaftaran.",
      icon: CreditCard,
      badge: getPaymentProgressText(),
      badgeClass: getPaymentBadgeClass(),
      iconClass: "bg-purple-100 text-purple-700",
    },
  ]

  return (
    <PremiumPageBackground>
      <DashboardSidebar activeMenu="dashboard" />

      <main className="ml-72 min-h-screen overflow-x-hidden p-8">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              Portal Akademik Terintegrasi
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Dashboard Calon Mahasiswa
            </h1>

            <p className="mt-3 text-lg text-slate-600">
              {getGreeting()},{" "}
              <span className="font-semibold text-slate-900">
                {admission ? admission.full_name : "calon mahasiswa"}
              </span>
              . Pantau proses pendaftaranmu di EduGate.
            </p>
          </div>

          <div className="rounded-3xl bg-white px-6 py-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">
              Status Sistem
            </p>
            <div className="mt-2 flex items-center gap-2 text-emerald-700">
              <CheckCircle size={18} />
              <span className="font-bold">Aktif & Terhubung</span>
            </div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 2xl:grid-cols-3">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 p-8 text-white shadow-xl 2xl:col-span-2">
            <div className="absolute right-[-70px] top-[-70px] h-56 w-56 rounded-full bg-white/10"></div>
            <div className="absolute bottom-[-90px] left-[-70px] h-64 w-64 rounded-full bg-white/10"></div>

            <div className="relative z-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-blue-50 backdrop-blur-sm">
                    <GraduationCap size={16} />
                    EduGate Admission Portal
                  </div>

                  <h2 className="mt-5 text-3xl font-bold">
                    {admission
                      ? `Halo, ${admission.full_name}`
                      : "Selamat Datang di EduGate"}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
                    Kelola pendaftaran mahasiswa baru secara online, mulai dari
                    formulir, dokumen, pembayaran, hingga hasil seleksi akhir.
                  </p>
                </div>

                <div className="rounded-3xl border border-white/20 bg-white/10 px-6 py-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Progress</p>
                  <h3 className="mt-1 text-4xl font-bold">{progressValue()}%</h3>
                </div>
              </div>

              <div className="mt-7 h-3 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-all duration-700"
                  style={{ width: `${progressValue()}%` }}
                />
              </div>

              {admission && (
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-sm text-blue-100">Nomor Pendaftaran</p>
                    <h3 className="mt-2 text-xl font-bold">
                      {admission.registration_number}
                    </h3>
                  </div>

                  <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-sm text-blue-100">Nama Lengkap</p>
                    <h3 className="mt-2 text-xl font-bold">
                      {admission.full_name}
                    </h3>
                  </div>

                  <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-sm text-blue-100">Program Studi</p>
                    <h3 className="mt-2 text-xl font-bold">
                      {admission.program_study_name}
                    </h3>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Rekomendasi Sistem
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Langkah Selanjutnya
                </h3>
              </div>

              <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                <NextStepIcon size={24} />
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-slate-50 p-5">
              <p className="text-lg font-bold text-slate-900">
                {nextStep.title}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {nextStep.description}
              </p>
            </div>

            <Link
              to={nextStep.link}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              {nextStep.buttonText}
              <ArrowRight size={18} />
            </Link>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link
                to="/admission-form"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Formulir
              </Link>

              <Link
                to="/upload-document"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Dokumen
              </Link>

              <Link
                to="/payment"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Pembayaran
              </Link>

              <Link
                to="/selection-status"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Status
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-4">
          {statusCards.map((card) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="group rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-2xl p-3 ${card.iconBox}`}>
                    <Icon size={24} />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    Live
                  </span>
                </div>

                <p className="mt-5 text-sm font-semibold text-slate-500">
                  {card.title}
                </p>

                <h3 className={`mt-2 text-2xl font-bold ${card.color}`}>
                  {card.value}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {card.desc}
                </p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 2xl:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 2xl:col-span-2">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Progress Pendaftaran
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Pantau setiap tahapan proses pendaftaran secara real-time.
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700">
                Progress {progressValue()}%
              </div>
            </div>

            <div className="space-y-5">
              {progressSteps.map((step) => {
                const Icon = step.icon

                return (
                  <div
                    key={step.number}
                    className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-white hover:shadow-sm md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${step.iconClass}`}
                      >
                        <Icon size={23} />
                      </div>

                      <div>
                        <p className="font-bold text-slate-900">
                          {step.number}. {step.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${step.badgeClass}`}
                    >
                      {step.badge}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-2xl font-bold text-slate-900">
              Catatan Penting
            </h3>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-blue-50 p-5">
                <div className="flex items-center gap-3 text-blue-700">
                  <AlertCircle size={22} />
                  <p className="font-bold">Pantau Status</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Pastikan kamu memantau status dokumen dan pembayaran secara
                  berkala sampai terverifikasi oleh admin.
                </p>
              </div>

              <div className="rounded-3xl bg-emerald-50 p-5">
                <div className="flex items-center gap-3 text-emerald-700">
                  <CheckCircle size={22} />
                  <p className="font-bold">Siap Seleksi</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Kamu akan masuk tahap seleksi setelah formulir selesai,
                  dokumen terverifikasi, dan pembayaran diterima.
                </p>
              </div>

              <div className="rounded-3xl bg-red-50 p-5">
                <div className="flex items-center gap-3 text-red-700">
                  <XCircle size={22} />
                  <p className="font-bold">Perlu Perbaikan</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Jika dokumen atau pembayaran ditolak, segera lakukan revisi
                  melalui menu terkait.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </PremiumPageBackground>
  )
}

export default ApplicantDashboard