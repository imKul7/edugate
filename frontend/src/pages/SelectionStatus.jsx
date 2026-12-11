import PremiumPageBackground from "../components/PremiumPageBackground"
import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  AlertTriangle,
  ArrowRight,
  ClipboardCheck,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Trophy,
  UploadCloud,
  UserCheck,
  XCircle,
} from "lucide-react"
import DashboardSidebar from "../components/DashboardSidebar"
import { apiUrl, getStoredUser } from "../services/api"

function SelectionStatus() {
  const [admission, setAdmission] = useState(null)
  const [documentData, setDocumentData] = useState(null)
  const [paymentData, setPaymentData] = useState(null)
  const [selectionData, setSelectionData] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchSelectionStatus = useCallback(async () => {
    const user = getStoredUser()

    if (!user) {
      setLoading(false)
      return
    }

    setLoading(true)

    try {
      const admissionResponse = await fetch(
        apiUrl(`/admissions/user/${user.id}`)
      )

      const admissionResult = await admissionResponse.json()

      if (admissionResponse.ok) {
        const admissionData = admissionResult.data
        setAdmission(admissionData)

        const [documentResponse, paymentResponse, selectionResponse] =
          await Promise.all([
            fetch(apiUrl(`/documents/applicant/${admissionData.id}`)),
            fetch(apiUrl(`/payments/applicant/${admissionData.id}`)),
            fetch(apiUrl(`/selections/applicant/${admissionData.id}`)),
          ])

        if (documentResponse.ok) {
          const documentResult = await documentResponse.json()
          setDocumentData(documentResult.data)
        } else {
          setDocumentData(null)
        }

        if (paymentResponse.ok) {
          const paymentResult = await paymentResponse.json()
          setPaymentData(paymentResult.data)
        } else {
          setPaymentData(null)
        }

        if (selectionResponse.ok) {
          const selectionResult = await selectionResponse.json()
          setSelectionData(selectionResult.data)
        } else {
          setSelectionData(null)
        }
      }
    } catch (error) {
      console.log("Gagal mengambil status seleksi:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    const run = async () => {
      if (!active) return
      await fetchSelectionStatus()
    }
    run()
    return () => {
      active = false
    }
  }, [fetchSelectionStatus])

  const isFormCompleted = admission !== null

  const isDocumentUploaded = documentData !== null
  const isDocumentVerified = documentData?.verification_status === "verified"
  const isDocumentRevision = documentData?.verification_status === "revision"

  const isPaymentSubmitted = paymentData !== null
  const isPaymentPaid = paymentData?.payment_status === "paid"
  const isPaymentRejected = paymentData?.payment_status === "rejected"

  const selectionResult = selectionData?.selection_result
  const isAccepted = selectionResult === "accepted"
  const isRejected = selectionResult === "rejected"

  const isApplicationComplete =
    isFormCompleted && isDocumentVerified && isPaymentPaid

  const getFinalStatus = () => {
    if (isAccepted) return "Diterima"
    if (isRejected) return "Ditolak"
    if (isApplicationComplete) return "Berkas Lengkap"
    return "Dalam Proses"
  }

  const getFinalStatusDescription = () => {
    if (isAccepted) {
      return "Selamat, kamu dinyatakan lulus seleksi penerimaan mahasiswa baru EduGate."
    }

    if (isRejected) {
      return "Mohon maaf, kamu belum lulus pada proses seleksi kali ini."
    }

    if (isApplicationComplete) {
      return "Berkas, dokumen, dan pembayaran sudah lengkap. Silakan menunggu hasil seleksi dari admin PMB."
    }

    return "Proses pendaftaran masih berjalan. Lengkapi seluruh tahapan agar bisa masuk ke proses seleksi."
  }

  const getFinalStatusColor = () => {
    if (isAccepted) return "text-emerald-700"
    if (isRejected) return "text-red-600"
    if (isApplicationComplete) return "text-blue-700"
    return "text-amber-600"
  }

  const getFinalStatusBadgeClass = () => {
    if (isAccepted) return "bg-emerald-100 text-emerald-700"
    if (isRejected) return "bg-red-100 text-red-700"
    if (isApplicationComplete) return "bg-blue-100 text-blue-700"
    return "bg-amber-100 text-amber-700"
  }

  const renderFinalStatusIcon = (size = 16) => {
    if (isAccepted) return <Trophy size={size} />
    if (isRejected) return <XCircle size={size} />
    if (isApplicationComplete) return <ShieldCheck size={size} />
    return <Clock size={size} />
  }

  const getDocumentBadgeClass = () => {
    if (isDocumentVerified) return "bg-emerald-100 text-emerald-700"
    if (isDocumentRevision) return "bg-red-100 text-red-700"
    if (isDocumentUploaded) return "bg-amber-100 text-amber-700"
    return "bg-red-100 text-red-700"
  }

  const getDocumentText = () => {
    if (isDocumentVerified) return "Terverifikasi"
    if (isDocumentRevision) return "Perlu Revisi"
    if (isDocumentUploaded) return "Menunggu"
    return "Belum"
  }

  const getPaymentBadgeClass = () => {
    if (isPaymentPaid) return "bg-emerald-100 text-emerald-700"
    if (isPaymentRejected) return "bg-red-100 text-red-700"
    if (isPaymentSubmitted) return "bg-amber-100 text-amber-700"
    return "bg-red-100 text-red-700"
  }

  const getPaymentText = () => {
    if (isPaymentPaid) return "Terverifikasi"
    if (isPaymentRejected) return "Ditolak"
    if (isPaymentSubmitted) return "Menunggu"
    return "Belum"
  }

  const progressValue = () => {
    let total = 20

    if (isFormCompleted) total = 40
    if (isDocumentUploaded) total = 60
    if (isPaymentSubmitted) total = 80
    if (isAccepted || isRejected) total = 100

    return total
  }

  const getNextAction = () => {
    if (!isFormCompleted) {
      return {
        title: "Lengkapi Formulir",
        description:
          "Isi formulir pendaftaran terlebih dahulu agar proses bisa dilanjutkan.",
        link: "/admission-form",
        buttonText: "Isi Formulir",
        icon: FileText,
      }
    }

    if (!isDocumentUploaded || isDocumentRevision) {
      return {
        title: "Periksa Dokumen",
        description:
          "Upload dokumen persyaratan atau perbaiki dokumen jika statusnya perlu revisi.",
        link: "/upload-document",
        buttonText: "Upload Dokumen",
        icon: UploadCloud,
      }
    }

    if (!isPaymentSubmitted || isPaymentRejected) {
      return {
        title: "Selesaikan Pembayaran",
        description:
          "Kirim bukti pembayaran atau upload ulang jika pembayaran sebelumnya ditolak.",
        link: "/payment",
        buttonText: "Ke Pembayaran",
        icon: CreditCard,
      }
    }

    if (!isDocumentVerified || !isPaymentPaid) {
      return {
        title: "Menunggu Verifikasi",
        description:
          "Dokumen dan pembayaran kamu sedang diperiksa oleh admin PMB.",
        link: "/dashboard",
        buttonText: "Lihat Dashboard",
        icon: Clock,
      }
    }

    return {
      title: "Pantau Hasil Akhir",
      description:
        "Semua syarat sudah lengkap. Silakan pantau pengumuman hasil seleksi.",
      link: "/selection-status",
      buttonText: "Refresh Status",
      icon: ClipboardCheck,
    }
  }

  const nextAction = getNextAction()

  const statusCards = [
    {
      title: "Nomor Pendaftaran",
      value: admission ? admission.registration_number : "-",
      icon: ClipboardCheck,
      color: "text-blue-700",
      iconBox: "bg-blue-100 text-blue-700",
    },
    {
      title: "Program Studi",
      value: admission ? admission.program_study_name : "-",
      icon: GraduationCap,
      color: "text-indigo-700",
      iconBox: "bg-indigo-100 text-indigo-700",
    },
    {
      title: "Status Akhir",
      value: getFinalStatus(),
      icon: isAccepted
        ? Trophy
        : isRejected
          ? XCircle
          : isApplicationComplete
            ? ShieldCheck
            : Clock,
      color: getFinalStatusColor(),
      iconBox: isAccepted
        ? "bg-emerald-100 text-emerald-700"
        : isRejected
        ? "bg-red-100 text-red-700"
        : isApplicationComplete
        ? "bg-blue-100 text-blue-700"
        : "bg-amber-100 text-amber-700",
    },
  ]

  const processSteps = [
    {
      title: "Registrasi Akun",
      description: "Akun calon mahasiswa berhasil dibuat.",
      icon: UserCheck,
      badge: "Selesai",
      badgeClass: "bg-emerald-100 text-emerald-700",
      iconBox: "bg-blue-100 text-blue-700",
    },
    {
      title: "Formulir Pendaftaran",
      description: "Data pendaftaran calon mahasiswa.",
      icon: FileText,
      badge: isFormCompleted ? "Selesai" : "Menunggu",
      badgeClass: isFormCompleted
        ? "bg-emerald-100 text-emerald-700"
        : "bg-amber-100 text-amber-700",
      iconBox: "bg-indigo-100 text-indigo-700",
    },
    {
      title: "Upload Dokumen",
      description: "Dokumen persyaratan pendaftaran.",
      icon: UploadCloud,
      badge: getDocumentText(),
      badgeClass: getDocumentBadgeClass(),
      iconBox: "bg-cyan-100 text-cyan-700",
    },
    {
      title: "Pembayaran",
      description: "Pembayaran biaya pendaftaran.",
      icon: CreditCard,
      badge: getPaymentText(),
      badgeClass: getPaymentBadgeClass(),
      iconBox: "bg-purple-100 text-purple-700",
    },
    {
      title: "Hasil Seleksi",
      description: "Hasil seleksi ditentukan oleh admin PMB.",
      icon: ClipboardCheck,
      badge: isAccepted
        ? "Diterima"
        : isRejected
          ? "Ditolak"
          : "Menunggu",
      badgeClass: isAccepted
        ? "bg-emerald-100 text-emerald-700"
        : isRejected
          ? "bg-red-100 text-red-700"
          : "bg-blue-100 text-blue-700",
      iconBox: isAccepted
        ? "bg-emerald-100 text-emerald-700"
        : isRejected
          ? "bg-red-100 text-red-700"
          : "bg-blue-100 text-blue-700",
    },
  ]

  return (
  <PremiumPageBackground>
    <DashboardSidebar activeMenu="selection" />

    <main className="min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              Status Pendaftaran EduGate
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Status Seleksi
            </h1>

            <p className="mt-3 max-w-3xl text-lg text-slate-600">
              Pantau perkembangan pendaftaran, verifikasi dokumen, pembayaran,
              dan hasil akhir seleksi calon mahasiswa.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white px-6 py-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">
              Progress Seleksi
            </p>
            <div className="mt-2 flex items-center gap-2 text-blue-700">
              <ClipboardCheck size={18} />
              <span className="font-bold">{progressValue()}%</span>
            </div>
          </div>
        </div>

        {loading && (
          <div className="rounded-[2rem] bg-white p-8 text-slate-600 shadow-sm ring-1 ring-slate-200">
            Memuat data status seleksi...
          </div>
        )}

        {!loading && (
          <>
            <div className="mb-8 grid grid-cols-1 gap-6 2xl:grid-cols-3">
              <div
                className={`relative overflow-hidden rounded-[2rem] p-8 text-white shadow-xl 2xl:col-span-2 ${
                  isAccepted
                    ? "bg-gradient-to-r from-emerald-700 via-green-700 to-teal-600"
                    : isRejected
                    ? "bg-gradient-to-r from-red-700 via-rose-700 to-pink-600"
                    : "bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600"
                }`}
              >
                <div className="absolute right-[-70px] top-[-70px] h-56 w-56 rounded-full bg-white/10"></div>
                <div className="absolute bottom-[-90px] left-[-70px] h-64 w-64 rounded-full bg-white/10"></div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                    {renderFinalStatusIcon(16)}
                    Pengumuman Status Seleksi
                  </div>

                  <h2 className="mt-5 text-4xl font-bold">
                    {getFinalStatus()}
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-6 text-white/85">
                    {getFinalStatusDescription()}
                  </p>

                  <div className="mt-7 h-3 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-700"
                      style={{ width: `${progressValue()}%` }}
                    />
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                      <p className="text-sm text-white/75">Formulir</p>
                      <h3 className="mt-2 text-lg font-bold">
                        {isFormCompleted ? "Selesai" : "Menunggu"}
                      </h3>
                    </div>

                    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                      <p className="text-sm text-white/75">Dokumen</p>
                      <h3 className="mt-2 text-lg font-bold">
                        {getDocumentText()}
                      </h3>
                    </div>

                    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                      <p className="text-sm text-white/75">Pembayaran</p>
                      <h3 className="mt-2 text-lg font-bold">
                        {getPaymentText()}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-blue-700">
                      Rekomendasi Sistem
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                      Langkah Berikutnya
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                    <nextAction.icon size={24} />
                  </div>
                </div>

                <div className="mt-6 rounded-3xl bg-slate-50 p-5">
                  <p className="text-lg font-bold text-slate-900">
                    {nextAction.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {nextAction.description}
                  </p>
                </div>

                {nextAction.link === "/selection-status" ? (
                  <button
                    type="button"
                    onClick={fetchSelectionStatus}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
                  >
                    {nextAction.buttonText}
                    <ArrowRight size={18} />
                  </button>
                ) : (
                  <Link
                    to={nextAction.link}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
                  >
                    {nextAction.buttonText}
                    <ArrowRight size={18} />
                  </Link>
                )}
              </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {statusCards.map((card) => {
                const Icon = card.icon

                return (
                  <div
                    key={card.title}
                    className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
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
                  </div>
                )
              })}
            </div>

            {(isAccepted || isRejected) && (
              <div
                className={`mb-8 rounded-[2rem] p-8 shadow-sm ring-1 ${
                  isAccepted
                    ? "bg-emerald-50 ring-emerald-100"
                    : "bg-red-50 ring-red-100"
                }`}
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={`rounded-3xl p-4 ${
                        isAccepted
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {isAccepted ? <Trophy size={32} /> : <XCircle size={32} />}
                    </div>

                    <div>
                      <h3
                        className={`text-3xl font-bold ${
                          isAccepted ? "text-emerald-800" : "text-red-800"
                        }`}
                      >
                        {isAccepted
                          ? "Selamat, Kamu Diterima!"
                          : "Mohon Maaf, Kamu Belum Diterima"}
                      </h3>

                      <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                        {isAccepted
                          ? "Kamu dinyatakan lulus seleksi penerimaan mahasiswa baru EduGate. Silakan menunggu informasi lanjutan dari pihak akademik."
                          : "Kamu belum lulus pada proses seleksi kali ini. Tetap semangat dan jangan berhenti mencoba."}
                      </p>

                      {selectionData?.notes && (
                        <div className="mt-5 rounded-3xl bg-white/70 p-5 text-sm text-slate-600">
                          <span className="font-bold text-slate-900">
                            Catatan Admin:
                          </span>{" "}
                          {selectionData.notes}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 2xl:grid-cols-3">
              <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 2xl:col-span-2">
                <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      Riwayat Proses Seleksi
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      Setiap tahapan ditampilkan sesuai data terbaru dari sistem.
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${getFinalStatusBadgeClass()}`}
                  >
                    {getFinalStatus()}
                  </span>
                </div>

                <div className="space-y-5">
                  {processSteps.map((step, index) => {
                    const Icon = step.icon

                    return (
                      <div
                        key={step.title}
                        className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-white hover:shadow-sm md:flex-row md:items-center md:justify-between"
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${step.iconBox}`}
                          >
                            <Icon size={23} />
                          </div>

                          <div>
                            <p className="font-bold text-slate-900">
                              {index + 1}. {step.title}
                            </p>
                            <p className="mt-1 text-sm text-slate-600">
                              {step.description}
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
                  Catatan Status
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-blue-50 p-5">
                    <div className="flex items-center gap-3 text-blue-700">
                      <ShieldCheck size={22} />
                      <p className="font-bold">Berkas Lengkap</p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Status ini muncul jika dokumen sudah terverifikasi dan
                      pembayaran sudah diterima.
                    </p>
                  </div>

                  <div className="rounded-3xl bg-amber-50 p-5">
                    <div className="flex items-center gap-3 text-amber-700">
                      <Clock size={22} />
                      <p className="font-bold">Dalam Proses</p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Status ini muncul jika masih ada tahapan yang menunggu
                      verifikasi admin.
                    </p>
                  </div>

                  <div className="rounded-3xl bg-red-50 p-5">
                    <div className="flex items-center gap-3 text-red-700">
                      <AlertTriangle size={22} />
                      <p className="font-bold">Perlu Perhatian</p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Jika dokumen perlu revisi atau pembayaran ditolak, segera
                      perbaiki melalui menu terkait.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
  </PremiumPageBackground>
)
}

export default SelectionStatus