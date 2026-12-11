import { useEffect, useMemo, useState } from "react"
import {
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileText,
  FolderCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  UploadCloud,
  XCircle,
} from "lucide-react"
import AdminSidebar from "../components/AdminSidebar"
import { apiUrl } from "../services/api"

function AdminDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [processingId, setProcessingId] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [revisionTarget, setRevisionTarget] = useState(null)
  const [revisionNote, setRevisionNote] = useState("")

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await fetch(apiUrl("/documents"))
        const data = await response.json()

        if (response.ok) {
          setDocuments(data.data)
        }
      } catch (error) {
        console.log("Gagal mengambil data dokumen:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDocuments()
  }, [])

  const openDocumentFile = async (
    documentId,
    fileType
  ) => {
    const previewWindow = window.open("", "_blank")

    if (!previewWindow) {
      alert(
        "Popup diblokir browser. Izinkan popup untuk membuka dokumen."
      )
      return
    }

    previewWindow.document.write(
      "<p style='font-family:Arial;padding:24px'>Memuat dokumen...</p>"
    )

    try {
      const token = localStorage.getItem("token")

      const response = await fetch(
        apiUrl(`/documents/file/${documentId}/${fileType}`),
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))

        previewWindow.close()
        setFeedback({
          type: "error",
          text: data.message || "Gagal membuka dokumen",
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
        text: "Tidak dapat membuka dokumen dari server",
      })
    }
  }

  const renderFileButton = (
    documentId,
    fileType,
    filePath
  ) => {
    if (!filePath) {
      return (
        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
          Belum
        </span>
      )
    }

    return (
      <button
        type="button"
        onClick={() =>
          openDocumentFile(documentId, fileType)
        }
        className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 transition hover:bg-blue-200"
      >
        <Eye size={13} />
        Lihat
      </button>
    )
  }

  const createDocumentVerificationNotification = async (
    document,
    status,
    customNote
  ) => {
    try {
      const userId =
        document.user_id || document.userId || document.applicant_user_id
      if (!userId) return

      const applicantName = document.full_name || "Calon mahasiswa"

      const title =
        status === "verified"
          ? "Dokumen Berhasil Diverifikasi"
          : "Dokumen Perlu Revisi"

      const message =
        status === "verified"
          ? `Halo ${applicantName}, dokumen pendaftaran kamu telah diverifikasi oleh admin PMB.`
          : `Halo ${applicantName}, dokumen pendaftaran kamu perlu direvisi. Catatan admin: ${
              customNote || "Dokumen perlu diperbaiki"
            }`

      const type = status === "verified" ? "success" : "warning"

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
      console.error("Gagal membuat notifikasi verifikasi dokumen:", error)
    }
  }

  const handleVerify = async (document) => {
    const documentId = document.id
    if (processingId === documentId) return
    setProcessingId(documentId)
    setFeedback(null)

    try {
      const response = await fetch(apiUrl(`/documents/verify/${documentId}`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          verification_status: "verified",
          notes: "Dokumen lengkap dan valid",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data.message || "Gagal memverifikasi dokumen",
        })
        return
      }

      setDocuments((prev) =>
        prev.map((item) =>
          item.id === documentId
            ? {
                ...item,
                verification_status: "verified",
                notes: "Dokumen lengkap dan valid",
              }
            : item
        )
      )

      await createDocumentVerificationNotification(
        document,
        "verified",
        "Dokumen lengkap dan valid"
      )

      setFeedback({
        type: "success",
        text: `Dokumen milik ${document.full_name} berhasil diverifikasi.`,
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

  const openRevisionModal = (document) => {
    setRevisionTarget(document)
    setRevisionNote(document.notes || "Mohon unggah ulang dokumen yang lebih jelas")
  }

  const submitRevision = async (event) => {
    event.preventDefault()
    if (!revisionTarget) return

    const document = revisionTarget
    const documentId = document.id
    const finalNote = revisionNote.trim() || "Dokumen perlu diperbaiki"

    if (processingId === documentId) return
    setProcessingId(documentId)
    setFeedback(null)

    try {
      const response = await fetch(apiUrl(`/documents/verify/${documentId}`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          verification_status: "revision",
          notes: finalNote,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data.message || "Gagal mengubah status dokumen",
        })
        return
      }

      setDocuments((prev) =>
        prev.map((item) =>
          item.id === documentId
            ? {
                ...item,
                verification_status: "revision",
                notes: finalNote,
              }
            : item
        )
      )

      await createDocumentVerificationNotification(
        document,
        "revision",
        finalNote
      )

      setRevisionTarget(null)
      setRevisionNote("")
      setFeedback({
        type: "success",
        text: `Permintaan revisi dokumen untuk ${document.full_name} berhasil disimpan.`,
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

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const keyword = searchTerm.toLowerCase()

      return (
        document.full_name?.toLowerCase().includes(keyword) ||
        document.registration_number?.toLowerCase().includes(keyword) ||
        document.verification_status?.toLowerCase().includes(keyword)
      )
    })
  }, [documents, searchTerm])

  const stats = {
    total: documents.length,
    waiting: documents.filter(
      (document) =>
        document.verification_status !== "verified" &&
        document.verification_status !== "revision"
    ).length,
    verified: documents.filter(
      (document) => document.verification_status === "verified"
    ).length,
    revision: documents.filter(
      (document) => document.verification_status === "revision"
    ).length,
  }

  const getVerificationText = (status) => {
    if (status === "verified") return "Terverifikasi"
    if (status === "revision") return "Perlu Revisi"
    return "Menunggu"
  }

  const getVerificationClass = (status) => {
    if (status === "verified") {
      return "admin-badge-success bg-emerald-100 text-emerald-700"
    }

    if (status === "revision") {
      return "admin-badge-danger bg-red-100 text-red-700"
    }

    return "admin-badge-warning bg-amber-100 text-amber-700"
  }

  return (
    <div className="admin-page relative min-h-screen bg-slate-100 text-slate-900">
      <AdminSidebar activeMenu="documents" />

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
                Document Verification Center
              </div>

              <h1 className="admin-title text-4xl font-extrabold tracking-tight text-slate-900">
                Verifikasi Dokumen
              </h1>

              <p className="admin-text mt-2 max-w-2xl text-lg text-slate-600">
                Periksa kelengkapan dokumen pendaftaran calon mahasiswa dan
                tentukan status verifikasi dokumen.
              </p>
            </div>

            <div className="admin-card admin-border rounded-3xl border border-slate-200 bg-white/80 px-6 py-5 shadow-sm backdrop-blur">
              <p className="admin-text text-sm font-semibold text-slate-500">
                Total Dokumen Masuk
              </p>
              <div className="mt-2 flex items-center gap-2 text-blue-700">
                <FolderCheck size={20} />
                <span className="text-2xl font-extrabold">{stats.total}</span>
              </div>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Total Dokumen
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-blue-700">
                    {stats.total}
                  </h3>
                </div>

                <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <FileText size={24} />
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
                  <UploadCloud size={24} />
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
                    {stats.verified}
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
                    Perlu Revisi
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-red-700">
                    {stats.revision}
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
                  Daftar Dokumen Pendaftar
                </p>
                <h2 className="admin-title mt-1 text-2xl font-extrabold text-slate-900">
                  Monitoring Dokumen Masuk
                </h2>
                <p className="admin-text mt-2 text-sm text-slate-600">
                  Data dokumen ditampilkan langsung dari Document Service.
                </p>
              </div>

              <div className="admin-soft-card flex w-full items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 lg:w-96">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Cari nama, nomor pendaftaran, atau status..."
                  className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {loading ? (
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-6 text-slate-600">
                Memuat data dokumen...
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-6 text-slate-600">
                Data dokumen tidak ditemukan.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[1100px] text-left text-sm">
                  <thead>
                    <tr className="admin-table-head admin-border border-b border-slate-200 bg-slate-100 text-slate-700">
                      <th className="px-5 py-4 font-bold">No</th>
                      <th className="px-5 py-4 font-bold">Nama</th>
                      <th className="px-5 py-4 font-bold">No. Pendaftaran</th>
                      <th className="px-5 py-4 font-bold">KTP</th>
                      <th className="px-5 py-4 font-bold">Ijazah</th>
                      <th className="px-5 py-4 font-bold">Pas Foto</th>
                      <th className="px-5 py-4 font-bold">KK</th>
                      <th className="px-5 py-4 font-bold">Status</th>
                      <th className="px-5 py-4 font-bold">Aksi</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200">
                    {filteredDocuments.map((document, index) => (
                      <tr
                        key={document.id}
                        className="admin-table-row transition hover:bg-slate-50/70"
                      >
                        <td className="admin-text px-5 py-4 font-medium text-slate-700">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4">
                          <div>
                            <p className="admin-title font-bold text-slate-900">
                              {document.full_name}
                            </p>
                            <p className="admin-text mt-1 text-xs text-slate-500">
                              ID Dokumen: {document.id}
                            </p>
                          </div>
                        </td>

                        <td className="admin-text px-5 py-4 font-semibold text-slate-700">
                          {document.registration_number}
                        </td>

                        <td className="px-5 py-4">
                          {renderFileButton(document.id, "ktp", document.ktp_file)}
                        </td>

                        <td className="px-5 py-4">
                          {renderFileButton(document.id, "diploma", document.diploma_file)}
                        </td>

                        <td className="px-5 py-4">
                          {renderFileButton(document.id, "photo", document.photo_file)}
                        </td>

                        <td className="px-5 py-4">
                          {renderFileButton(document.id, "family-card", document.family_card_file)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-4 py-2 text-xs font-bold ${getVerificationClass(
                              document.verification_status
                            )}`}
                          >
                            {getVerificationText(document.verification_status)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={processingId === document.id}
                              onClick={() => handleVerify(document)}
                              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                            >
                              <CheckCircle2 size={14} />
                              Verifikasi
                            </button>

                            <button
                              type="button"
                              disabled={processingId === document.id}
                              onClick={() => openRevisionModal(document)}
                              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700 disabled:opacity-50"
                            >
                              <RotateCcw size={14} />
                              Revisi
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
                  <ClipboardCheck size={22} />
                </div>

                <div>
                  <h4 className="font-bold text-blue-800">
                    Document Service
                  </h4>
                  <p className="admin-text mt-2 text-sm leading-6 text-slate-600">
                    Pada konsep SOA, halaman ini mewakili layanan untuk
                    mengelola upload, validasi, dan status verifikasi dokumen
                    pendaftaran.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {revisionTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitRevision}
            className="admin-card w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <h3 className="admin-title text-xl font-bold text-slate-900">
              Catatan Revisi Dokumen
            </h3>
            <p className="admin-text mt-1 text-sm text-slate-600">
              Pendaftar:{" "}
              <span className="font-semibold">{revisionTarget.full_name}</span>
            </p>

            <div className="mt-4">
              <label
                htmlFor="revision-note-input"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Catatan untuk Calon Mahasiswa
              </label>
              <textarea
                id="revision-note-input"
                rows={4}
                value={revisionNote}
                onChange={(event) => setRevisionNote(event.target.value)}
                placeholder="Tuliskan bagian dokumen yang perlu diperbaiki..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                required
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setRevisionTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={processingId === revisionTarget.id}
                className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
              >
                Kirim Permintaan Revisi
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default AdminDocuments