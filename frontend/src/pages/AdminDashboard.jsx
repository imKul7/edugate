import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  FolderCheck,
  ShieldCheck,
  Users,
} from "lucide-react"
import AdminSidebar from "../components/AdminSidebar"

function AdminDashboard() {
  const applicants = [
    {
      id: 1,
      name: "Dwi Raffikul Rahman",
      program: "Teknik Informatika",
      date: "02 Mei 2026",
      document: "Ada",
      payment: "Dibayar",
      status: "Siap Diverifikasi",
    },
    {
      id: 2,
      name: "Raffikul Dwi Rahman",
      program: "Teknik Informatika",
      date: "02 Mei 2026",
      document: "Belum",
      payment: "Belum",
      status: "Dalam Proses",
    },
    {
      id: 3,
      name: "ALDO AHMAD WIJAYA",
      program: "Sistem Informasi",
      date: "02 Mei 2026",
      document: "Ada",
      payment: "Dibayar",
      status: "Diterima",
    },
    {
      id: 4,
      name: "Dwi Raffikul",
      program: "Teknik Informatika",
      date: "02 Mei 2026",
      document: "Ada",
      payment: "Dibayar",
      status: "Diterima",
    },
  ]

  const stats = {
    total: applicants.length,
    formIn: applicants.length,
    docsIn: applicants.filter((item) => item.document === "Ada").length,
    paymentsIn: applicants.filter((item) => item.payment === "Dibayar").length,
    readyToVerify: applicants.filter(
      (item) => item.status === "Siap Diverifikasi"
    ).length,
    accepted: applicants.filter((item) => item.status === "Diterima").length,
    pendingDocs: applicants.filter((item) => item.document === "Belum").length,
  }

  const getBadgeClass = (type, value) => {
    if (type === "document") {
      if (value === "Ada") {
        return "admin-badge-success bg-emerald-100 text-emerald-700"
      }

      return "admin-badge-danger bg-rose-100 text-rose-700"
    }

    if (type === "payment") {
      if (value === "Dibayar") {
        return "admin-badge-success bg-emerald-100 text-emerald-700"
      }

      return "admin-badge-danger bg-rose-100 text-rose-700"
    }

    if (type === "status") {
      if (value === "Diterima") {
        return "admin-badge-success bg-emerald-100 text-emerald-700"
      }

      if (value === "Siap Diverifikasi") {
        return "admin-badge-info bg-blue-100 text-blue-700"
      }

      return "admin-badge-warning bg-amber-100 text-amber-700"
    }

    return "bg-slate-100 text-slate-700"
  }

  const statCards = [
    {
      title: "Total Pendaftar",
      value: stats.total,
      icon: Users,
      textColor: "text-blue-700",
      iconBg: "bg-blue-50",
      gradient: "from-blue-600 to-cyan-500",
      width: "100%",
    },
    {
      title: "Formulir Masuk",
      value: stats.formIn,
      icon: FileText,
      textColor: "text-emerald-700",
      iconBg: "bg-emerald-50",
      gradient: "from-emerald-600 to-teal-500",
      width: "95%",
    },
    {
      title: "Dokumen Masuk",
      value: stats.docsIn,
      icon: FolderCheck,
      textColor: "text-amber-700",
      iconBg: "bg-amber-50",
      gradient: "from-amber-500 to-orange-500",
      width: "72%",
    },
    {
      title: "Pembayaran Masuk",
      value: stats.paymentsIn,
      icon: CreditCard,
      textColor: "text-violet-700",
      iconBg: "bg-violet-50",
      gradient: "from-violet-600 to-fuchsia-500",
      width: "84%",
    },
  ]

  return (
    <div className="admin-page relative min-h-screen bg-slate-100 text-slate-900">
      <AdminSidebar activeMenu="dashboard" />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-120px] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"></div>
        <div className="absolute right-[-100px] top-[120px] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl"></div>
        <div className="absolute bottom-[-140px] left-[20%] h-96 w-96 rounded-full bg-violet-500/10 blur-3xl"></div>
      </div>

      <main className="relative z-10 ml-72 min-h-screen overflow-x-hidden p-8">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="admin-card admin-border mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
              <ShieldCheck size={16} />
              Dashboard Administrasi PMB
            </div>

            <h1 className="admin-title text-4xl font-extrabold tracking-tight text-slate-900">
              Dashboard Admin PMB
            </h1>

            <p className="admin-text mt-2 max-w-2xl text-lg text-slate-600">
              Kelola data pendaftaran mahasiswa baru EduGate secara modern,
              terstruktur, dan terintegrasi.
            </p>
          </div>

          <div className="admin-card admin-border rounded-3xl border border-slate-200 bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
            <p className="admin-text text-sm font-medium text-slate-500">
              Status Sistem
            </p>
            <p className="mt-1 flex items-center gap-2 text-lg font-bold text-emerald-600">
              <CheckCircle2 size={18} />
              Aktif & Terhubung
            </p>
          </div>
        </div>

        <div className="mb-8 grid gap-6 2xl:grid-cols-[1.7fr_1fr]">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 p-8 text-white shadow-2xl shadow-blue-900/10">
            <div className="absolute right-[-40px] top-[-20px] h-48 w-48 rounded-full bg-white/10"></div>
            <div className="absolute bottom-[-70px] left-[-40px] h-52 w-52 rounded-full bg-white/10"></div>

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                <Activity size={16} />
                EduGate Admin Control Center
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.5fr_220px] lg:items-start">
                <div>
                  <h2 className="text-4xl font-extrabold leading-tight">
                    Kelola proses PMB dengan lebih profesional
                  </h2>

                  <p className="mt-4 max-w-2xl text-base leading-8 text-blue-100">
                    Pantau jumlah pendaftar, verifikasi berkas, cek pembayaran,
                    dan tinjau hasil seleksi dalam satu dashboard yang modern
                    dan nyaman digunakan.
                  </p>

                  <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                      <p className="text-sm text-blue-100">Total Pendaftar</p>
                      <p className="mt-2 text-3xl font-extrabold">
                        {stats.total}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                      <p className="text-sm text-blue-100">Siap Diverifikasi</p>
                      <p className="mt-2 text-3xl font-extrabold">
                        {stats.readyToVerify}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                      <p className="text-sm text-blue-100">Sudah Diterima</p>
                      <p className="mt-2 text-3xl font-extrabold">
                        {stats.accepted}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
                  <p className="text-sm font-medium text-blue-100">
                    Monitoring Hari Ini
                  </p>

                  <div className="mt-4 space-y-4">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-sm text-blue-100">Form baru masuk</p>
                      <p className="mt-1 text-2xl font-bold">{stats.formIn}</p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-sm text-blue-100">Dokumen lengkap</p>
                      <p className="mt-1 text-2xl font-bold">{stats.docsIn}</p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-sm text-blue-100">Pembayaran valid</p>
                      <p className="mt-1 text-2xl font-bold">
                        {stats.paymentsIn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  Ringkasan Aktivitas
                </p>
                <h3 className="admin-title mt-1 text-2xl font-bold text-slate-900">
                  Prioritas Admin
                </h3>
              </div>

              <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
                <Activity size={22} />
              </div>
            </div>

            <div className="space-y-4">
              <div className="admin-soft-card rounded-2xl bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
                    <Clock3 size={18} />
                  </div>
                  <div>
                    <p className="admin-title font-bold text-slate-900">
                      Verifikasi dokumen tertunda
                    </p>
                    <p className="admin-text mt-1 text-sm leading-6 text-slate-600">
                      Ada {stats.pendingDocs} pendaftar yang dokumennya belum
                      lengkap.
                    </p>
                  </div>
                </div>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
                    <AlertCircle size={18} />
                  </div>
                  <div>
                    <p className="admin-title font-bold text-slate-900">
                      Pendaftar siap ditinjau
                    </p>
                    <p className="admin-text mt-1 text-sm leading-6 text-slate-600">
                      Terdapat {stats.readyToVerify} calon mahasiswa yang siap
                      diverifikasi admin.
                    </p>
                  </div>
                </div>
              </div>

              <div className="admin-soft-card rounded-2xl bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <p className="admin-title font-bold text-slate-900">
                      Seleksi berjalan baik
                    </p>
                    <p className="admin-text mt-1 text-sm leading-6 text-slate-600">
                      Sistem PMB aktif dan seluruh layanan utama EduGate berjalan
                      normal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800">
              Lihat Detail Aktivitas
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>

        <div className="mb-8 grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="admin-card admin-border group rounded-[1.75rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="admin-text text-sm font-semibold text-slate-500">
                      {card.title}
                    </p>
                    <p
                      className={`mt-3 text-4xl font-extrabold ${card.textColor}`}
                    >
                      {card.value}
                    </p>
                  </div>

                  <div className={`rounded-2xl p-3 ${card.iconBg}`}>
                    <div
                      className={`rounded-xl bg-gradient-to-br p-3 text-white shadow-md ${card.gradient}`}
                    >
                      <Icon size={22} />
                    </div>
                  </div>
                </div>

                <div className="admin-soft-card mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${card.gradient}`}
                    style={{ width: card.width }}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="admin-card admin-border rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-700">
                Monitoring Pendaftar
              </p>
              <h2 className="admin-title mt-1 text-3xl font-extrabold text-slate-900">
                Data Pendaftar Terbaru
              </h2>
              <p className="admin-text mt-2 text-slate-600">
                Ringkasan calon mahasiswa yang masuk ke sistem EduGate.
              </p>
            </div>

            <div className="admin-soft-card rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
              Total data ditampilkan:{" "}
              <span className="font-bold">{applicants.length}</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full overflow-hidden rounded-3xl">
              <thead>
                <tr className="admin-table-head admin-border border-b border-slate-200 bg-slate-50 text-left">
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    No
                  </th>
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    Nama
                  </th>
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    Program Studi
                  </th>
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    Tanggal Daftar
                  </th>
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    Dokumen
                  </th>
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    Pembayaran
                  </th>
                  <th className="px-5 py-4 text-sm font-bold text-slate-700">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {applicants.map((item, index) => (
                  <tr
                    key={item.id}
                    className="admin-table-row admin-border border-b border-slate-100 transition hover:bg-slate-50/70"
                  >
                    <td className="admin-text px-5 py-4 text-sm font-medium text-slate-700">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <p className="admin-title font-bold text-slate-900">
                        {item.name}
                      </p>
                    </td>

                    <td className="admin-text px-5 py-4 text-slate-700">
                      {item.program}
                    </td>

                    <td className="admin-text px-5 py-4 text-slate-700">
                      {item.date}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${getBadgeClass(
                          "document",
                          item.document
                        )}`}
                      >
                        {item.document}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${getBadgeClass(
                          "payment",
                          item.payment
                        )}`}
                      >
                        {item.payment}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${getBadgeClass(
                          "status",
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard