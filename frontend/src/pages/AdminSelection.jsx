import { useCallback, useEffect, useState } from "react"
import AdminSidebar from "../components/AdminSidebar"
import { apiUrl } from "../services/api"

function AdminSelection() {
  const [applicants, setApplicants] = useState([])
  const [documents, setDocuments] = useState([])
  const [payments, setPayments] = useState([])
  const [selections, setSelections] = useState({})
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const fetchSelectionData = useCallback(async () => {
    try {
      const [applicantsResponse, documentsResponse, paymentsResponse] =
        await Promise.all([
          fetch(apiUrl("/admissions")),
          fetch(apiUrl("/documents")),
          fetch(apiUrl("/payments")),
        ])

      const [applicantsData, documentsData, paymentsData] = await Promise.all([
        applicantsResponse.json(),
        documentsResponse.json(),
        paymentsResponse.json(),
      ])

      if (applicantsResponse.ok && Array.isArray(applicantsData.data)) {
        setApplicants(applicantsData.data)

        const selectionResults = {}

        await Promise.all(
          applicantsData.data.map(async (applicant) => {
            try {
              const response = await fetch(
                apiUrl(`/selections/applicant/${applicant.id}`)
              )

              const data = await response.json()

              if (response.ok && data.data) {
                selectionResults[applicant.id] = data.data.selection_result
              }
            } catch {
              // Belum ada hasil seleksi
            }
          })
        )

        setSelections(selectionResults)
      }

      if (documentsResponse.ok && Array.isArray(documentsData.data)) {
        setDocuments(documentsData.data)
      }

      if (paymentsResponse.ok && Array.isArray(paymentsData.data)) {
        setPayments(paymentsData.data)
      }
    } catch (error) {
      console.log("Gagal mengambil data seleksi admin:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    const run = async () => {
      if (!active) return
      await fetchSelectionData()
    }
    run()
    return () => {
      active = false
    }
  }, [fetchSelectionData])

  const hasVerifiedDocument = (applicantId) => {
    return documents.some(
      (document) =>
        document.applicant_id === applicantId &&
        document.verification_status === "verified"
    )
  }

  const hasPaidPayment = (applicantId) => {
    return payments.some(
      (payment) =>
        payment.applicant_id === applicantId &&
        payment.payment_status === "paid"
    )
  }

  const isReadyForSelection = (applicantId) => {
    return hasVerifiedDocument(applicantId) && hasPaidPayment(applicantId)
  }

  const createSelectionNotification = async (applicant, result) => {
    try {
      const userId = applicant.user_id || applicant.userId
      if (!userId) return

      const title =
        result === "accepted"
          ? "Selamat, Kamu Diterima!"
          : "Hasil Seleksi Telah Diumumkan"

      const message =
        result === "accepted"
          ? `Selamat ${applicant.full_name}, kamu dinyatakan diterima sebagai mahasiswa baru EduGate pada program studi ${applicant.program_study_name}. Silakan menunggu informasi akademik selanjutnya.`
          : `Mohon maaf ${applicant.full_name}, kamu belum dinyatakan diterima pada proses seleksi kali ini. Tetap semangat dan jangan berhenti mencoba.`

      const type = result === "accepted" ? "success" : "danger"

      const response = await fetch(apiUrl("/notifications"), {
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

      if (!response.ok) {
        console.log("Notifikasi hasil seleksi gagal dibuat")
      }
    } catch (error) {
      console.error("Gagal membuat notifikasi hasil seleksi:", error)
    }
  }

  const handleSelection = async (applicant, result) => {
    const applicantId = applicant.id
    if (processingId === applicantId) return

    setProcessingId(applicantId)
    setFeedback(null)

    try {
      const response = await fetch(apiUrl("/selections"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          applicant_id: applicantId,
          selection_result: result,
          notes:
            result === "accepted"
              ? "Calon mahasiswa diterima berdasarkan kelengkapan berkas dan pembayaran"
              : "Calon mahasiswa belum memenuhi kriteria seleksi",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data.message || "Gagal menyimpan hasil seleksi",
        })
        return
      }

      setSelections((prev) => ({
        ...prev,
        [applicantId]: result,
      }))

      await createSelectionNotification(applicant, result)

      setFeedback({
        type: "success",
        text:
          result === "accepted"
            ? `${applicant.full_name} dinyatakan DITERIMA.`
            : `${applicant.full_name} dinyatakan DITOLAK.`,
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

  const getSelectionBadge = (result) => {
    if (result === "accepted") {
      return (
        <span className="rounded-lg bg-green-100 px-4 py-2 text-xs font-semibold text-green-700">
          Diterima
        </span>
      )
    }

    if (result === "rejected") {
      return (
        <span className="rounded-lg bg-red-100 px-4 py-2 text-xs font-semibold text-red-700">
          Ditolak
        </span>
      )
    }

    return null
  }

  return (
    <div className="admin-page min-h-screen bg-slate-50 text-slate-900">
      <AdminSidebar activeMenu="selection" />

      <main className="min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Hasil Seleksi
          </h2>
          <p className="mt-2 text-slate-600">
            Tentukan hasil seleksi calon mahasiswa berdasarkan kelengkapan data,
            dokumen, dan pembayaran.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h3 className="mb-6 text-xl font-bold text-slate-900">
            Daftar Calon Mahasiswa Siap Seleksi
          </h3>

          {loading ? (
            <div className="rounded-2xl bg-slate-50 p-6 text-slate-600">
              Memuat data seleksi...
            </div>
          ) : applicants.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 p-6 text-slate-600">
              Belum ada data pendaftar.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="min-w-[820px] w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-5 py-4">No</th>
                    <th className="px-5 py-4">No. Pendaftaran</th>
                    <th className="px-5 py-4">Nama</th>
                    <th className="px-5 py-4">Program Studi</th>
                    <th className="px-5 py-4">Berkas</th>
                    <th className="px-5 py-4">Pembayaran</th>
                    <th className="px-5 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200">
                  {applicants.map((applicant, index) => {
                    const selectionResult = selections[applicant.id]
                    const ready = isReadyForSelection(applicant.id)

                    return (
                      <tr key={applicant.id}>
                        <td className="px-5 py-4">{index + 1}</td>

                        <td className="px-5 py-4 font-semibold">
                          {applicant.registration_number}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {applicant.full_name}
                        </td>

                        <td className="px-5 py-4">
                          {applicant.program_study_name}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              hasVerifiedDocument(applicant.id)
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {hasVerifiedDocument(applicant.id)
                              ? "Terverifikasi"
                              : "Belum"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              hasPaidPayment(applicant.id)
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {hasPaidPayment(applicant.id)
                              ? "Terverifikasi"
                              : "Belum"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {selectionResult ? (
                            getSelectionBadge(selectionResult)
                          ) : ready ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleSelection(applicant, "accepted")
                                }
                                disabled={processingId === applicant.id}
                                className="rounded-lg bg-green-700 px-4 py-2 text-xs font-semibold text-white hover:bg-green-800 disabled:bg-green-400"
                              >
                                Terima
                              </button>

                              <button
                                onClick={() =>
                                  handleSelection(applicant, "rejected")
                                }
                                disabled={processingId === applicant.id}
                                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:bg-red-400"
                              >
                                Tolak
                              </button>
                            </div>
                          ) : (
                            <span className="rounded-lg bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                              Belum Siap
                            </span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 rounded-2xl bg-blue-50 p-5">
            <h4 className="mb-2 font-bold text-blue-800">
              Selection Service
            </h4>
            <p className="text-sm text-slate-600">
              Pada konsep SOA, halaman ini mewakili layanan untuk mengelola
              proses seleksi dan menentukan hasil akhir penerimaan mahasiswa
              baru.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminSelection