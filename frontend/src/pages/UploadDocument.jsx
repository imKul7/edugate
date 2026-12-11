import PremiumPageBackground from "../components/PremiumPageBackground"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileCheck2,
  FileText,
  GraduationCap,
  Image,
  ShieldCheck,
  UploadCloud,
  Users,
} from "lucide-react"
import DashboardSidebar from "../components/DashboardSidebar"
import { apiUrl, getStoredUser } from "../services/api"

function UploadDocument() {
  const navigate = useNavigate()

  const [files, setFiles] = useState({
    ktp_file: null,
    diploma_file: null,
    photo_file: null,
    family_card_file: null,
  })

  const [existingDocument, setExistingDocument] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    const fetchExistingDocument = async () => {
      const user = getStoredUser()
      if (!user?.id) return

      try {
        const admissionResponse = await fetch(
          apiUrl(`/admissions/user/${user.id}`)
        )
        const admissionResult = await admissionResponse.json()

        if (!admissionResponse.ok || !admissionResult.data) return

        const docResponse = await fetch(
          apiUrl(`/documents/applicant/${admissionResult.data.id}`)
        )
        const docResult = await docResponse.json()

        if (docResponse.ok && docResult.data) {
          setExistingDocument(docResult.data)
        }
      } catch {
        // Dokumen belum ada
      }
    }

    fetchExistingDocument()
  }, [])

  const openSavedDocument = async (fileType) => {
    if (!existingDocument?.id) return
    const previewWindow = window.open("", "_blank")

    if (!previewWindow) {
      setErrorMessage("Popup diblokir browser. Izinkan popup untuk membuka dokumen.")
      return
    }

    try {
      const response = await fetch(
        apiUrl(`/documents/file/${existingDocument.id}/${fileType}`)
      )

      if (!response.ok) {
        previewWindow.close()
        setErrorMessage("Gagal membuka dokumen tersimpan")
        return
      }

      const blob = await response.blob()
      const objectUrl = URL.createObjectURL(blob)
      previewWindow.location.href = objectUrl
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 300000)
    } catch {
      previewWindow.close()
      setErrorMessage("Tidak dapat membuka dokumen dari server")
    }
  }

 const handleFileChange = (event) => {
  const { name, files: selectedFiles } = event.target

  setFiles({
    ...files,
    [name]: selectedFiles[0] || null,
  })
}

  const uploadedCount = Object.entries(files).filter(
    ([key, file]) => Boolean(file) || Boolean(existingDocument?.[key])
  ).length
  const newlySelectedCount = Object.values(files).filter(Boolean).length
  const totalFiles = 4
  const progressPercent = Math.round((uploadedCount / totalFiles) * 100)
  const isAllFilesSelected = existingDocument
    ? newlySelectedCount > 0
    : newlySelectedCount === totalFiles

  const documentItems = [
    {
      name: "ktp_file",
      fileType: "ktp",
      title: "Kartu Identitas / KTP",
      description: "Upload file KTP atau kartu identitas resmi.",
      icon: FileText,
      fileName: files.ktp_file?.name,
      savedFile: existingDocument?.ktp_file,
      color: "bg-blue-100 text-blue-700",
    },
    {
      name: "diploma_file",
      fileType: "diploma",
      title: "Ijazah / Surat Keterangan Lulus",
      description: "Upload ijazah atau surat keterangan lulus.",
      icon: FileCheck2,
      fileName: files.diploma_file?.name,
      savedFile: existingDocument?.diploma_file,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      name: "photo_file",
      fileType: "photo",
      title: "Pas Foto",
      description: "Upload pas foto terbaru dengan kualitas jelas.",
      icon: Image,
      fileName: files.photo_file?.name,
      savedFile: existingDocument?.photo_file,
      color: "bg-purple-100 text-purple-700",
    },
    {
      name: "family_card_file",
      fileType: "family-card",
      title: "Kartu Keluarga",
      description: "Upload dokumen kartu keluarga.",
      icon: Users,
      fileName: files.family_card_file?.name,
      savedFile: existingDocument?.family_card_file,
      color: "bg-amber-100 text-amber-700",
    },
  ]

  const createDocumentNotification = async (userId) => {
    try {
      await fetch(apiUrl("/notifications"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          title: existingDocument
            ? "Dokumen Revisi Berhasil Dikirim"
            : "Dokumen Berhasil Dikirim",
          message:
            "Dokumen pendaftaran kamu berhasil dikirim dan sedang menunggu proses verifikasi admin.",
          type: "success",
        }),
      })
    } catch (error) {
      console.error("Gagal membuat notifikasi dokumen:", error)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading) return
    setLoading(true)
    setErrorMessage("")
    setSuccessMessage("")

    const user = getStoredUser()

    if (!user) {
      setLoading(false)
      navigate("/login")
      return
    }

    if (!isAllFilesSelected) {
      setErrorMessage(
        existingDocument
          ? "Pilih minimal satu file pengganti untuk mengupload ulang dokumen"
          : "Semua dokumen wajib dipilih sebelum diupload"
      )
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
      if (files.ktp_file) formData.append("ktp_file", files.ktp_file)
      if (files.diploma_file) formData.append("diploma_file", files.diploma_file)
      if (files.photo_file) formData.append("photo_file", files.photo_file)
      if (files.family_card_file)
        formData.append("family_card_file", files.family_card_file)

      const response = await fetch(apiUrl("/documents"), {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.message || "Gagal menyimpan dokumen")
        setLoading(false)
        return
      }

      setExistingDocument(data.data)
      setFiles({
        ktp_file: null,
        diploma_file: null,
        photo_file: null,
        family_card_file: null,
      })
      localStorage.setItem("documentStatus", "uploaded")

      await createDocumentNotification(user.id)

      setSuccessMessage("Dokumen berhasil diupload dan menunggu verifikasi admin.")
      navigate("/dashboard")
    } catch {
      setErrorMessage("Tidak dapat terhubung ke server backend")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PremiumPageBackground>
      <DashboardSidebar activeMenu="document" />

      <main className="min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <UploadCloud size={16} />
              Upload Dokumen Pendaftaran
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Upload Dokumen
            </h1>

            <p className="mt-3 max-w-3xl text-lg text-slate-600">
              Unggah dokumen persyaratan pendaftaran mahasiswa baru dengan
              lengkap agar dapat diverifikasi oleh admin PMB.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white px-6 py-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">
              Progress Dokumen
            </p>
            <div className="mt-2 flex items-center gap-2 text-blue-700">
              <CheckCircle2 size={18} />
              <span className="font-bold">
                {uploadedCount}/{totalFiles} Dokumen Dipilih
              </span>
            </div>
          </div>
        </div>

        {/* Top Info */}
        <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 p-8 text-white shadow-xl xl:col-span-2">
            <div className="absolute right-[-70px] top-[-70px] h-56 w-56 rounded-full bg-white/10"></div>
            <div className="absolute bottom-[-90px] left-[-70px] h-64 w-64 rounded-full bg-white/10"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-blue-50 backdrop-blur-sm">
                <GraduationCap size={16} />
                EduGate Admission Portal
              </div>

              <h2 className="mt-5 text-3xl font-bold">
                Lengkapi Berkas Pendaftaran
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
                Dokumen yang kamu upload akan digunakan sebagai dasar verifikasi
                data pendaftaran oleh admin. Pastikan file yang dipilih benar
                dan dapat dibaca dengan jelas.
              </p>

              <div className="mt-7 h-3 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Tahap Saat Ini</p>
                  <h3 className="mt-2 text-lg font-bold">Upload Dokumen</h3>
                </div>

                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Dokumen Terpilih</p>
                  <h3 className="mt-2 text-lg font-bold">
                    {uploadedCount}/{totalFiles}
                  </h3>
                </div>

                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Progress</p>
                  <h3 className="mt-2 text-lg font-bold">
                    {progressPercent}%
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-2xl font-bold text-slate-900">
              Ketentuan Upload
            </h3>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-blue-50 p-4">
                <p className="font-bold text-blue-800">Format File</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Gunakan file PDF, JPG, atau PNG agar mudah diverifikasi.
                </p>
              </div>

              <div className="rounded-3xl bg-emerald-50 p-4">
                <p className="font-bold text-emerald-800">Dokumen Jelas</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Pastikan dokumen tidak buram, terpotong, atau sulit dibaca.
                </p>
              </div>

              <div className="rounded-3xl bg-amber-50 p-4">
                <p className="font-bold text-amber-800">Ukuran Maksimal</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Ukuran tiap file maksimal 5 MB dalam format PDF, JPG, JPEG,
                  atau PNG.
                </p>
              </div>
            </div>
          </div>
        </div>

        {existingDocument && (
          <div
            className={`mb-6 rounded-2xl border px-5 py-4 text-sm ${
              existingDocument.verification_status === "verified"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : existingDocument.verification_status === "revision"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            <p className="font-bold">
              Status Dokumen Saat Ini:{" "}
              {existingDocument.verification_status === "verified"
                ? "Terverifikasi"
                : existingDocument.verification_status === "revision"
                  ? "Perlu Revisi"
                  : "Menunggu Verifikasi Admin"}
            </p>
            {existingDocument.notes && (
              <p className="mt-1">
                <span className="font-semibold">Catatan Admin:</span>{" "}
                {existingDocument.notes}
              </p>
            )}
            {existingDocument.verification_status === "revision" && (
              <p className="mt-1">
                Silakan pilih file perbaikan pada dokumen yang diperlukan lalu
                klik tombol upload ulang.
              </p>
            )}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-700">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            <AlertCircle size={18} />
            {errorMessage}
          </div>
        )}

        {/* Main Upload Area */}
        <form onSubmit={handleSubmit}>
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Dokumen Persyaratan
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Pilih seluruh dokumen yang dibutuhkan sebelum menekan tombol
                  upload.
                </p>
              </div>

              <div
                className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                  isAllFilesSelected
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {isAllFilesSelected
                  ? "Semua dokumen siap diupload"
                  : "Lengkapi semua dokumen"}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              {documentItems.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.name}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`rounded-2xl p-3 ${item.color}`}>
                          <Icon size={24} />
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                          item.fileName
                            ? "bg-blue-100 text-blue-700"
                            : item.savedFile
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.fileName
                          ? "File Baru Dipilih"
                          : item.savedFile
                            ? "Sudah Diupload"
                            : "Belum"}
                      </span>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor={item.name}
                        className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-white px-5 py-8 text-center transition hover:border-blue-500 hover:bg-blue-50"
                      >
                        <UploadCloud className="text-blue-700" size={34} />
                        <p className="mt-3 font-semibold text-slate-900">
                          {item.fileName || item.savedFile
                            ? "Ganti File"
                            : "Pilih File"}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          PDF, JPG, JPEG, atau PNG (maks. 5 MB)
                        </p>

                        <input
                          id={item.name}
                          type="file"
                          name={item.name}
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>

                      {item.fileName && (
                        <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                          File baru dipilih:{" "}
                          <span className="font-semibold text-slate-900">
                            {item.fileName}
                          </span>
                        </div>
                      )}

                      {!item.fileName && item.savedFile && (
                        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                          <span className="truncate">
                            Tersimpan di server
                          </span>
                          <button
                            type="button"
                            onClick={() => openSavedDocument(item.fileType)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                          >
                            <Eye size={14} />
                            Lihat
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 flex flex-col gap-5 rounded-3xl bg-slate-50 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <ShieldCheck size={22} />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900">
                    Pastikan dokumen sudah benar
                  </h4>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                    Setelah dokumen diupload, admin PMB akan melakukan proses
                    verifikasi. Jika ada kesalahan, status dokumen bisa berubah
                    menjadi perlu revisi.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
              >
                {loading
                  ? "Mengupload..."
                  : existingDocument
                    ? "Upload Ulang Dokumen"
                    : "Upload Dokumen"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </div>
          </div>
        </form>
      </main>
    </PremiumPageBackground>
  )
}

export default UploadDocument