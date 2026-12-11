import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
  MapPin,
  Phone,
  UserCircle2,
} from "lucide-react"
import DashboardSidebar from "../components/DashboardSidebar"
import PremiumPageBackground from "../components/PremiumPageBackground"
import { apiUrl, getStoredUser } from "../services/api"

function AdmissionForm() {
  const navigate = useNavigate()

  const [programs, setPrograms] = useState([])
  const [existingAdmission, setExistingAdmission] = useState(null)
  const [loadingInitial, setLoadingInitial] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const [formData, setFormData] = useState({
    full_name: "",
    nik: "",
    birth_place: "",
    birth_date: "",
    gender: "",
    phone: "",
    school_origin: "",
    address: "",
    program_study_id: "",
  })

  const createFormNotification = async (userId) => {
    try {
      await fetch(apiUrl("/notifications"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          title: "Formulir Pendaftaran Terkirim",
          message:
            "Formulir pendaftaran kamu berhasil dikirim dan sedang menunggu proses verifikasi.",
          type: "success",
        }),
      })
    } catch (error) {
      console.error("Gagal membuat notifikasi:", error)
    }
  }

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const response = await fetch(apiUrl("/programs"))
        const data = await response.json()

        if (response.ok && Array.isArray(data.data)) {
          setPrograms(data.data)
        }
      } catch {
        setErrorMessage("Gagal mengambil data program studi")
      }

      const user = getStoredUser()
      if (user?.id) {
        try {
          const admissionRes = await fetch(apiUrl(`/admissions/user/${user.id}`))
          const admissionJson = await admissionRes.json()

          if (admissionRes.ok && admissionJson.data) {
            const saved = admissionJson.data
            setExistingAdmission(saved)
            setFormData({
              full_name: saved.full_name || "",
              nik: saved.nik || "",
              birth_place: saved.birth_place || "",
              birth_date: saved.birth_date ? String(saved.birth_date).slice(0, 10) : "",
              gender: saved.gender || "",
              phone: saved.phone || "",
              school_origin: saved.school_origin || "",
              address: saved.address || "",
              program_study_id: saved.program_study_id
                ? String(saved.program_study_id)
                : "",
            })
          }
        } catch {
          // Belum ada formulir tersimpan
        }
      }

      setLoadingInitial(false)
    }

    fetchInitialData()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading || existingAdmission) return
    setLoading(true)
    setErrorMessage("")
    setSuccessMessage("")

    const user = getStoredUser()

    if (!user) {
      setLoading(false)
      navigate("/login")
      return
    }

    try {
      const response = await fetch(apiUrl("/admissions"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          ...formData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.message || "Gagal menyimpan formulir")
        setLoading(false)
        return
      }

      localStorage.setItem("formStatus", "completed")
      localStorage.setItem("registrationNumber", data.data.registration_number)
      setExistingAdmission({
        ...formData,
        id: data.data.id,
        registration_number: data.data.registration_number,
        status: data.data.status,
      })

      await createFormNotification(user.id)

      setSuccessMessage(
        `Formulir pendaftaran berhasil disimpan dengan nomor ${data.data.registration_number}.`
      )
      navigate("/dashboard")
    } catch {
      setErrorMessage("Tidak dapat terhubung ke server backend")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PremiumPageBackground>
      <DashboardSidebar activeMenu="form" />

      <main className="min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <FileText size={16} />
              Formulir Data Calon Mahasiswa
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Formulir Pendaftaran
            </h1>

            <p className="mt-3 max-w-3xl text-lg text-slate-600">
              Lengkapi data diri dengan benar untuk melanjutkan proses
              pendaftaran mahasiswa baru di EduGate.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white px-6 py-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">
              Status Formulir
            </p>
            <div
              className={`mt-2 flex items-center gap-2 ${
                existingAdmission ? "text-emerald-700" : "text-amber-600"
              }`}
            >
              {existingAdmission ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <span className="font-bold">
                {loadingInitial
                  ? "Memuat..."
                  : existingAdmission
                    ? `Tersimpan (${existingAdmission.registration_number})`
                    : "Belum Disimpan"}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 2xl:grid-cols-3">
          <div className="rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 p-7 text-white shadow-xl 2xl:col-span-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-blue-50 backdrop-blur-sm">
              <GraduationCap size={16} />
              EduGate Admission Portal
            </div>

            <h2 className="mt-5 text-3xl font-bold">
              Lengkapi Biodata Pendaftaran
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
              Pastikan seluruh data sesuai dengan dokumen resmi agar proses
              verifikasi oleh admin PMB berjalan lancar dan cepat.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-blue-100">Tahap Saat Ini</p>
                <h3 className="mt-2 text-lg font-bold">Pengisian Formulir</h3>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-blue-100">Langkah Berikutnya</p>
                <h3 className="mt-2 text-lg font-bold">Upload Dokumen</h3>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-blue-100">Progress</p>
                <h3 className="mt-2 text-lg font-bold">50%</h3>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-2xl font-bold text-slate-900">
              Tips Pengisian
            </h3>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-blue-50 p-4">
                <p className="font-bold text-blue-800">Gunakan Data Asli</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Isi nama, NIK, tanggal lahir, dan alamat sesuai dokumen resmi.
                </p>
              </div>

              <div className="rounded-3xl bg-emerald-50 p-4">
                <p className="font-bold text-emerald-800">
                  Pilih Program Studi
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Pastikan program studi yang dipilih sudah sesuai minat dan
                  tujuan kuliah kamu.
                </p>
              </div>

              <div className="rounded-3xl bg-amber-50 p-4">
                <p className="font-bold text-amber-800">
                  Cek Sebelum Simpan
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Periksa kembali data sebelum menekan tombol simpan formulir.
                </p>
              </div>
            </div>
          </div>
        </div>

        {successMessage && (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-700">
            {successMessage}
          </div>
        )}

        {existingAdmission && (
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold">
                Formulir sudah tersimpan ({existingAdmission.registration_number})
              </p>
              <p className="mt-1 text-emerald-700">
                Data di bawah ini merupakan data pendaftaran yang sudah tercatat
                di sistem. Lanjutkan ke tahap upload dokumen.
              </p>
            </div>
            <Link
              to="/upload-document"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-800"
            >
              Upload Dokumen
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Data Diri Calon Mahasiswa
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Isi seluruh kolom di bawah ini dengan lengkap dan benar.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
              9 kolom data wajib diisi
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <UserCircle2 size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Identitas Pribadi
                  </h3>
                  <p className="text-sm text-slate-500">
                    Informasi dasar calon mahasiswa
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    NIK
                  </label>
                  <input
                    type="text"
                    name="nik"
                    value={formData.nik}
                    onChange={handleChange}
                    placeholder="Masukkan NIK"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    name="birth_place"
                    value={formData.birth_place}
                    onChange={handleChange}
                    placeholder="Contoh: Makassar"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    name="birth_date"
                    value={formData.birth_date}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Jenis Kelamin
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  >
                    <option value="">Pilih jenis kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Program Studi
                  </label>
                  <select
                    name="program_study_id"
                    value={formData.program_study_id}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  >
                    <option value="">Pilih program studi</option>
                    {programs.map((program) => (
                      <option key={program.id} value={program.id}>
                        {program.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Informasi Kontak & Sekolah
                  </h3>
                  <p className="text-sm text-slate-500">
                    Data pendukung untuk proses pendaftaran
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Nomor HP
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Contoh: 08123456789"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Asal Sekolah
                  </label>
                  <input
                    type="text"
                    name="school_origin"
                    value={formData.school_origin}
                    onChange={handleChange}
                    placeholder="Contoh: SMA Negeri 1"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Alamat Domisili
                  </h3>
                  <p className="text-sm text-slate-500">
                    Isi alamat lengkap tempat tinggal
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Alamat Lengkap
                </label>
                <textarea
                  rows="5"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Masukkan alamat lengkap"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  required
                ></textarea>
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-3xl bg-slate-50 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                  <CheckCircle2 size={22} />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900">
                    Pastikan data sudah benar
                  </h4>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                    Setelah formulir disimpan, data akan digunakan pada proses
                    verifikasi pendaftaran. Pastikan tidak ada kesalahan input.
                  </p>
                </div>
              </div>

              {existingAdmission ? (
                <Link
                  to="/upload-document"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-7 py-4 font-semibold text-white transition hover:bg-emerald-800"
                >
                  Lanjut Upload Dokumen
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <button
                  type="submit"
                  disabled={loading || loadingInitial}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
                >
                  {loading ? "Menyimpan..." : "Simpan Formulir"}
                  {!loading && <ArrowRight size={18} />}
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
    </PremiumPageBackground>
  )
}

export default AdmissionForm