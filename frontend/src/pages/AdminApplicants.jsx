import { useEffect, useMemo, useState } from "react"
import {
  Search,
  Users,
  ClipboardList,
  School,
  BadgeCheck,
  Eye,
  X,
  User,
  Phone,
  MapPin,
  Calendar,
  Hash,
  GraduationCap,
} from "lucide-react"
import AdminSidebar from "../components/AdminSidebar"
import { apiUrl } from "../services/api"

function AdminApplicants() {
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedApplicant, setSelectedApplicant] = useState(null)

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await fetch(apiUrl("/admissions"))
        const data = await response.json()

        if (response.ok) {
          setApplicants(data.data)
        }
      } catch (error) {
        console.log("Gagal mengambil data pendaftar:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchApplicants()
  }, [])

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const keyword = searchTerm.toLowerCase()

      return (
        applicant.full_name?.toLowerCase().includes(keyword) ||
        applicant.registration_number?.toLowerCase().includes(keyword) ||
        applicant.program_study_name?.toLowerCase().includes(keyword) ||
        applicant.school_origin?.toLowerCase().includes(keyword)
      )
    })
  }, [applicants, searchTerm])

  const formatStatus = (status) => {
    if (status === "form_completed") return "Formulir Selesai"
    if (status === "document_uploaded") return "Dokumen Masuk"
    if (status === "payment_submitted") return "Pembayaran Masuk"
    if (status === "accepted") return "Diterima"
    if (status === "rejected") return "Ditolak"

    return status || "Dalam Proses"
  }

  const getStatusClass = (status) => {
    if (status === "accepted") {
      return "admin-badge-success bg-emerald-100 text-emerald-700"
    }

    if (status === "rejected") {
      return "admin-badge-danger bg-red-100 text-red-700"
    }

    if (status === "form_completed") {
      return "admin-badge-info bg-blue-100 text-blue-700"
    }

    return "admin-badge-warning bg-amber-100 text-amber-700"
  }

  return (
    <div className="admin-page relative min-h-screen bg-slate-100 text-slate-900">
      <AdminSidebar activeMenu="applicants" />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-120px] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"></div>
        <div className="absolute right-[-120px] top-[160px] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl"></div>
        <div className="absolute bottom-[-140px] left-[30%] h-96 w-96 rounded-full bg-violet-500/10 blur-3xl"></div>
      </div>

      <main className="relative z-10 min-h-screen overflow-x-hidden p-4 sm:p-6 lg:ml-72 lg:p-8">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="admin-card admin-border mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
                <Users size={16} />
                Manajemen Data Pendaftar
              </div>

              <h1 className="admin-title text-4xl font-extrabold tracking-tight text-slate-900">
                Data Pendaftar
              </h1>

              <p className="admin-text mt-2 max-w-2xl text-lg text-slate-600">
                Kelola data calon mahasiswa yang sudah melakukan pendaftaran di
                EduGate.
              </p>
            </div>

            <div className="admin-card admin-border rounded-3xl border border-slate-200 bg-white/80 px-6 py-5 shadow-sm backdrop-blur">
              <p className="admin-text text-sm font-semibold text-slate-500">
                Total Pendaftar
              </p>
              <div className="mt-2 flex items-center gap-2 text-blue-700">
                <ClipboardList size={20} />
                <span className="text-2xl font-extrabold">
                  {applicants.length}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Total Data
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-blue-700">
                    {applicants.length}
                  </h3>
                </div>

                <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <Users size={24} />
                </div>
              </div>
            </div>

            <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="admin-text text-sm font-semibold text-slate-500">
                    Formulir Selesai
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-emerald-700">
                    {
                      applicants.filter(
                        (applicant) => applicant.status === "form_completed"
                      ).length
                    }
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
                    Program Studi
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-violet-700">
                    {
                      new Set(
                        applicants.map(
                          (applicant) => applicant.program_study_name
                        )
                      ).size
                    }
                  </h3>
                </div>

                <div className="rounded-2xl bg-violet-100 p-3 text-violet-700">
                  <School size={24} />
                </div>
              </div>
            </div>
          </div>

          <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Daftar Calon Mahasiswa
                </p>
                <h2 className="admin-title mt-1 text-2xl font-extrabold text-slate-900">
                  Data Pendaftar Terbaru
                </h2>
                <p className="admin-text mt-2 text-sm text-slate-600">
                  Data ditampilkan langsung dari API pendaftaran.
                </p>
              </div>

              <div className="admin-soft-card flex w-full items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 lg:w-96">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Cari nama, nomor, prodi, atau sekolah..."
                  className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {loading ? (
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-6 text-slate-600">
                Memuat data pendaftar...
              </div>
            ) : filteredApplicants.length === 0 ? (
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-6 text-slate-600">
                Data pendaftar tidak ditemukan.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-[1050px] w-full text-left text-sm">
                  <thead>
                    <tr className="admin-table-head admin-border border-b border-slate-200 bg-slate-100 text-slate-700">
                      <th className="px-5 py-4 font-bold">No</th>
                      <th className="px-5 py-4 font-bold">No. Pendaftaran</th>
                      <th className="px-5 py-4 font-bold">Nama</th>
                      <th className="px-5 py-4 font-bold">Program Studi</th>
                      <th className="px-5 py-4 font-bold">Asal Sekolah</th>
                      <th className="px-5 py-4 font-bold">Status</th>
                      <th className="px-5 py-4 font-bold">Aksi</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200">
                    {filteredApplicants.map((applicant, index) => (
                      <tr
                        key={applicant.id}
                        className="admin-table-row transition hover:bg-slate-50/70"
                      >
                        <td className="admin-text px-5 py-4 font-medium text-slate-700">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4 font-bold text-slate-900">
                          {applicant.registration_number}
                        </td>

                        <td className="px-5 py-4">
                          <div>
                            <p className="admin-title font-bold text-slate-900">
                              {applicant.full_name}
                            </p>
                            <p className="admin-text mt-1 text-xs text-slate-500">
                              ID Applicant: {applicant.id}
                            </p>
                          </div>
                        </td>

                        <td className="admin-text px-5 py-4 text-slate-700">
                          {applicant.program_study_name}
                        </td>

                        <td className="admin-text px-5 py-4 text-slate-700">
                          {applicant.school_origin}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusClass(
                              applicant.status
                            )}`}
                          >
                            {formatStatus(applicant.status)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => setSelectedApplicant(applicant)}
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
                          >
                            <Eye size={14} />
                            Detail
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {selectedApplicant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-6 backdrop-blur-sm">
          <div className="admin-card w-full max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Detail Pendaftar
                </p>
                <h2 className="admin-title mt-1 text-3xl font-extrabold text-slate-900">
                  {selectedApplicant.full_name}
                </h2>
                <p className="admin-text mt-2 text-sm text-slate-600">
                  Informasi lengkap calon mahasiswa berdasarkan data pendaftaran.
                </p>
              </div>

              <button
                type="button"
                aria-label="Tutup detail pendaftar"
                onClick={() => setSelectedApplicant(null)}
                className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-red-100 hover:text-red-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-blue-700">
                  <Hash size={18} />
                  <p className="text-sm font-semibold">Nomor Pendaftaran</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.registration_number || "-"}
                </p>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-violet-700">
                  <GraduationCap size={18} />
                  <p className="text-sm font-semibold">Program Studi</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.program_study_name || "-"}
                </p>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-emerald-700">
                  <School size={18} />
                  <p className="text-sm font-semibold">Asal Sekolah</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.school_origin || "-"}
                </p>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-blue-700">
                  <BadgeCheck size={18} />
                  <p className="text-sm font-semibold">Status</p>
                </div>
                <span
                  className={`inline-flex rounded-full px-4 py-2 text-xs font-bold ${getStatusClass(
                    selectedApplicant.status
                  )}`}
                >
                  {formatStatus(selectedApplicant.status)}
                </span>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <User size={18} />
                  <p className="text-sm font-semibold">NIK</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.nik || "-"}
                </p>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <Phone size={18} />
                  <p className="text-sm font-semibold">Nomor HP</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.phone || "-"}
                </p>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <MapPin size={18} />
                  <p className="text-sm font-semibold">Tempat Lahir</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.birth_place || "-"}
                </p>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <Calendar size={18} />
                  <p className="text-sm font-semibold">Tanggal Lahir</p>
                </div>
                <p className="admin-title font-bold text-slate-900">
                  {selectedApplicant.birth_date || "-"}
                </p>
              </div>
            </div>

            <div className="admin-soft-card mt-4 rounded-2xl bg-slate-50 p-5">
              <div className="mb-2 flex items-center gap-2 text-slate-600">
                <MapPin size={18} />
                <p className="text-sm font-semibold">Alamat Lengkap</p>
              </div>
              <p className="admin-title font-bold text-slate-900">
                {selectedApplicant.address || "-"}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedApplicant(null)}
                className="rounded-2xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminApplicants