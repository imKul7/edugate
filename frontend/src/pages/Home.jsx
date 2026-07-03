import { Link } from "react-router-dom"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  GraduationCap,
  Landmark,
  Layers3,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react"

function Home() {
  const programs = [
    {
      name: "Teknik Informatika",
      faculty: "Fakultas Ilmu Komputer",
      desc: "Mempelajari pengembangan software, AI, jaringan komputer, dan sistem digital modern.",
    },
    {
      name: "Sistem Informasi",
      faculty: "Fakultas Ilmu Komputer",
      desc: "Fokus pada integrasi teknologi, proses bisnis, manajemen data, dan transformasi digital.",
    },
    {
      name: "Manajemen",
      faculty: "Fakultas Ekonomi & Bisnis",
      desc: "Membekali mahasiswa dengan ilmu kepemimpinan, bisnis, strategi, dan pengelolaan organisasi.",
    },
    {
      name: "Akuntansi",
      faculty: "Fakultas Ekonomi & Bisnis",
      desc: "Mempelajari pencatatan keuangan, audit, pelaporan, serta pengambilan keputusan bisnis.",
    },
  ]

  const services = [
    {
      title: "Admission Service",
      desc: "Mengelola data pendaftaran calon mahasiswa secara terintegrasi.",
      icon: UserPlus,
    },
    {
      title: "Document Service",
      desc: "Mengelola unggah, validasi, dan verifikasi dokumen pendaftaran.",
      icon: FileCheck2,
    },
    {
      title: "Payment Service",
      desc: "Mengelola tagihan, bukti pembayaran, dan verifikasi pembayaran.",
      icon: CreditCard,
    },
    {
      title: "Academic Service",
      desc: "Mengintegrasikan mahasiswa yang diterima ke sistem akademik kampus.",
      icon: GraduationCap,
    },
  ]

  const steps = [
    {
      title: "Registrasi Akun",
      desc: "Calon mahasiswa membuat akun pendaftaran secara online.",
      color:
        "border-blue-100 bg-gradient-to-r from-blue-50 to-blue-100/70 text-blue-700",
    },
    {
      title: "Isi Formulir",
      desc: "Lengkapi biodata dan pilih program studi tujuan.",
      color:
        "border-emerald-100 bg-gradient-to-r from-emerald-50 to-emerald-100/70 text-emerald-700",
    },
    {
      title: "Verifikasi Dokumen",
      desc: "Admin memeriksa kelengkapan dan validitas berkas pendaftaran.",
      color:
        "border-amber-100 bg-gradient-to-r from-amber-50 to-yellow-100/70 text-amber-700",
    },
    {
      title: "Pengumuman",
      desc: "Hasil seleksi dapat dilihat melalui dashboard pendaftar.",
      color:
        "border-purple-100 bg-gradient-to-r from-purple-50 to-violet-100/70 text-purple-700",
    },
  ]

  const fees = [
    {
      title: "Biaya Pendaftaran",
      price: "Rp250.000",
      desc: "Dibayarkan satu kali saat proses pendaftaran mahasiswa baru.",
    },
    {
      title: "Verifikasi Dokumen",
      price: "Termasuk",
      desc: "Sudah termasuk dalam proses administrasi pendaftaran EduGate.",
    },
    {
      title: "Akses Portal",
      price: "Gratis",
      desc: "Calon mahasiswa dapat memantau seluruh proses tanpa biaya tambahan.",
    },
  ]

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-900 scroll-smooth">
      {/* Premium Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.22),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.20),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(14,165,233,0.18),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#eef5ff_35%,_#f7f3ff_70%,_#ffffff_100%)]"></div>

        <div className="absolute left-[-160px] top-[-140px] h-[420px] w-[420px] rounded-full bg-blue-500/25 blur-3xl"></div>
        <div className="absolute right-[-170px] top-[120px] h-[460px] w-[460px] rounded-full bg-violet-500/20 blur-3xl"></div>
        <div className="absolute bottom-[-180px] left-[18%] h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-3xl"></div>
        <div className="absolute bottom-[15%] right-[25%] h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"></div>

        <div className="absolute inset-0 opacity-[0.055] [background-image:linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] [background-size:48px_48px]"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/10 to-white/50"></div>
      </div>

      <div className="relative z-10">
        {/* Navbar */}
<header className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-r from-slate-950/90 via-blue-950/90 to-slate-900/90 shadow-2xl shadow-slate-900/20 backdrop-blur-2xl">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 text-white shadow-xl shadow-blue-500/30">
        <GraduationCap size={23} />
      </div>
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          EduGate
        </h1>
        <p className="text-xs font-semibold text-blue-100/80">
          Student Admission Portal
        </p>
      </div>
    </div>

    <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-200 lg:flex">
      <a href="#beranda" className="transition hover:text-cyan-300">
        Beranda
      </a>
      <a href="#program-studi" className="transition hover:text-cyan-300">
        Program Studi
      </a>
      <a href="#alur" className="transition hover:text-cyan-300">
        Alur Pendaftaran
      </a>
      <a href="#biaya" className="transition hover:text-cyan-300">
        Biaya
      </a>
    </nav>

    <div className="flex items-center gap-3">
      <Link
        to="/login"
        className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur-xl transition hover:bg-white/20"
      >
        Masuk
      </Link>

      <Link
        to="/register"
        className="rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 px-5 py-3 font-semibold text-white shadow-xl shadow-blue-500/30 transition hover:scale-[1.02] hover:from-blue-600 hover:via-indigo-600 hover:to-cyan-500"
      >
        Daftar
      </Link>
    </div>
  </div>
</header>

        {/* Hero */}
        <section
          id="beranda"
          className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-10 lg:pt-20"
        >
          <div className="grid items-center gap-10 xl:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/65 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-xl">
                <Sparkles size={16} />
                Portal Akademik Terintegrasi
              </div>

              <h2 className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-slate-950 lg:text-6xl">
                Pendaftaran Mahasiswa Baru
                <span className="block bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 bg-clip-text text-transparent">
                  Lebih Mudah, Cepat, dan Terintegrasi
                </span>
              </h2>

              <p className="mt-6 max-w-3xl text-xl leading-9 text-slate-600">
                EduGate membantu calon mahasiswa melakukan pendaftaran online,
                memilih program studi, mengunggah dokumen, memantau status
                seleksi, dan melihat pengumuman dalam satu platform yang modern
                dan profesional.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-blue-700/25 transition hover:scale-[1.02] hover:from-blue-800 hover:to-indigo-800"
                >
                  Mulai Pendaftaran
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="#alur"
                  className="rounded-2xl border border-white/70 bg-white/75 px-7 py-4 text-base font-semibold text-slate-700 shadow-lg shadow-slate-200/50 backdrop-blur-xl transition hover:border-blue-200 hover:text-blue-700"
                >
                  Lihat Alur
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-xl shadow-slate-200/40 backdrop-blur-xl">
                  <p className="text-sm font-semibold text-slate-500">
                    Pendaftar Aktif
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-slate-950">
                    1.250+
                  </h3>
                </div>

                <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-xl shadow-slate-200/40 backdrop-blur-xl">
                  <p className="text-sm font-semibold text-slate-500">
                    Program Studi
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-slate-950">24</h3>
                </div>

                <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-xl shadow-slate-200/40 backdrop-blur-xl">
                  <p className="text-sm font-semibold text-slate-500">
                    Layanan Terintegrasi
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-slate-950">
                    8+
                  </h3>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-blue-400/25 via-violet-400/20 to-cyan-400/25 blur-2xl"></div>

              <div className="relative rounded-[2rem] border border-white/70 bg-white/75 p-7 shadow-2xl shadow-blue-200/50 backdrop-blur-2xl">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-3xl font-bold text-slate-950">
                    Status Pendaftaran
                  </h3>
                  <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                    Live Process
                  </span>
                </div>

                <div className="space-y-4">
                  {steps.map((step, index) => (
                    <div
                      key={step.title}
                      className={`rounded-3xl border p-5 shadow-md shadow-slate-200/40 ${step.color}`}
                    >
                      <p className="text-xl font-bold">
                        {index + 1}. {step.title}
                      </p>
                      <p className="mt-2 text-base leading-7 opacity-90">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-3xl border border-white/70 bg-white/65 p-5 shadow-sm backdrop-blur">
                  <p className="text-sm font-semibold text-slate-500">
                    Sistem Terintegrasi
                  </p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    Seluruh proses pendaftaran terhubung dari registrasi,
                    dokumen, pembayaran, hingga hasil seleksi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Program Studi */}
        <section
          id="program-studi"
          className="mx-auto max-w-7xl px-6 py-16 lg:px-10"
        >
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold text-blue-700">
              Pilihan Program Studi
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950">
              Temukan Program Studi yang Sesuai dengan Minatmu
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              EduGate menyediakan informasi program studi yang dapat dipilih
              oleh calon mahasiswa dengan tampilan yang jelas, rapi, dan mudah
              dipahami.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {programs.map((program) => (
              <div
                key={program.name}
                className="group rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-xl shadow-slate-200/35 backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-200/40"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <BookOpen size={22} />
                </div>

                <p className="text-sm font-semibold text-blue-700">
                  {program.faculty}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  {program.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {program.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SOA Services */}
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="rounded-[2.5rem] border border-white/70 bg-white/55 p-8 shadow-2xl shadow-slate-200/40 backdrop-blur-2xl lg:p-10">
            <div className="mb-12 text-center">
              <p className="mb-3 font-semibold text-blue-700">
                Layanan Terintegrasi
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-950">
                Dibangun dengan Konsep Service-Oriented Architecture
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                Sistem EduGate memisahkan proses pendaftaran ke dalam beberapa
                service agar lebih modular, terintegrasi, dan mudah
                dikembangkan.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon

                return (
                  <div
                    key={service.title}
                    className="rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-lg shadow-slate-200/30 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="mb-5 inline-flex rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 p-3 text-white shadow-lg shadow-blue-600/20">
                      <Icon size={22} />
                    </div>

                    <h3 className="text-xl font-bold text-slate-950">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {service.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Alur */}
        <section id="alur" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 p-8 text-white shadow-2xl shadow-blue-950/25 lg:p-12">
            <div className="absolute right-[-120px] top-[-120px] h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"></div>
            <div className="absolute bottom-[-120px] left-[-120px] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl"></div>

            <div className="relative z-10">
              <div className="mb-10 max-w-3xl">
                <p className="mb-3 font-semibold text-blue-300">
                  Alur Pendaftaran
                </p>
                <h2 className="text-4xl font-extrabold tracking-tight">
                  Proses Pendaftaran yang Tersusun Jelas dan Modern
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-300">
                  Dengan EduGate, calon mahasiswa dapat memahami seluruh alur
                  pendaftaran dengan lebih mudah dan terarah.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    number: "01",
                    title: "Buat Akun",
                    desc: "Daftar akun EduGate sebagai calon mahasiswa baru.",
                  },
                  {
                    number: "02",
                    title: "Lengkapi Form",
                    desc: "Isi biodata dan pilih program studi tujuan.",
                  },
                  {
                    number: "03",
                    title: "Upload Berkas",
                    desc: "Kirim dokumen persyaratan dan bukti pembayaran.",
                  },
                  {
                    number: "04",
                    title: "Pantau Hasil",
                    desc: "Cek status verifikasi dan hasil seleksi dari dashboard.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="rounded-[2rem] border border-white/10 bg-white/7 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10"
                  >
                    <p className="text-4xl font-extrabold text-blue-300">
                      {item.number}
                    </p>
                    <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Biaya */}
        <section id="biaya" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold text-blue-700">
              Informasi Biaya
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950">
              Biaya Pendaftaran yang Transparan
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              EduGate menampilkan informasi biaya secara jelas agar calon
              mahasiswa dapat memahami seluruh kebutuhan administrasi dengan
              mudah.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {fees.map((fee) => (
              <div
                key={fee.title}
                className="rounded-[2rem] border border-white/70 bg-white/70 p-7 shadow-xl shadow-slate-200/35 backdrop-blur-2xl transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-200/35"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-blue-100 p-3 text-blue-700">
                  <Landmark size={22} />
                </div>

                <h3 className="text-2xl font-bold text-slate-950">
                  {fee.title}
                </h3>
                <p className="mt-3 text-4xl font-extrabold text-blue-700">
                  {fee.price}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {fee.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-blue-100 bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 p-10 text-white shadow-2xl shadow-blue-700/25 lg:p-14">
            <div className="absolute right-[-100px] top-[-100px] h-72 w-72 rounded-full bg-white/15 blur-3xl"></div>
            <div className="absolute bottom-[-120px] left-[20%] h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl"></div>

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
                  <Layers3 size={16} />
                  EduGate Integrated Service
                </div>

                <h2 className="text-4xl font-extrabold leading-tight">
                  Siap Memulai Pendaftaran di EduGate?
                </h2>

                <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-100">
                  Daftar sekarang dan rasakan pengalaman pendaftaran mahasiswa
                  baru yang modern, terintegrasi, dan profesional.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 lg:justify-end">
                <Link
                  to="/register"
                  className="rounded-2xl bg-white px-7 py-4 font-semibold text-blue-700 shadow-lg transition hover:bg-slate-100"
                >
                  Daftar Sekarang
                </Link>

                <Link
                  to="/login"
                  className="rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Masuk ke Akun
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
<footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-white">
  {/* Premium Footer Background */}
  <div className="absolute inset-0">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.28),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.22),_transparent_30%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)]"></div>

    <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"></div>
    <div className="absolute right-[-120px] top-[40px] h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"></div>
    <div className="absolute bottom-[-160px] left-[35%] h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"></div>

    <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:44px_44px]"></div>
  </div>

  <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-4 lg:px-10">
    <div>
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 text-white shadow-xl shadow-blue-500/30">
          <GraduationCap size={23} />
        </div>

        <div>
          <h3 className="text-3xl font-extrabold text-white">
            EduGate
          </h3>
          <p className="text-xs font-semibold text-blue-100/80">
            Student Admission Portal
          </p>
        </div>
      </div>

      <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
        Portal akademik terintegrasi untuk membantu proses pendaftaran
        mahasiswa baru berbasis layanan dengan konsep Service-Oriented
        Architecture.
      </p>

      <div className="mt-6 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100 backdrop-blur">
        Project SOA EduGate
      </div>
    </div>

    <div>
      <h4 className="text-lg font-bold text-white">Menu</h4>
      <ul className="mt-5 space-y-3 text-sm text-slate-300">
        <li>
          <a href="#beranda" className="transition hover:text-cyan-300">
            Beranda
          </a>
        </li>
        <li>
          <a href="#program-studi" className="transition hover:text-cyan-300">
            Program Studi
          </a>
        </li>
        <li>
          <a href="#alur" className="transition hover:text-cyan-300">
            Alur Pendaftaran
          </a>
        </li>
        <li>
          <a href="#biaya" className="transition hover:text-cyan-300">
            Biaya
          </a>
        </li>
      </ul>
    </div>

    <div>
      <h4 className="text-lg font-bold text-white">Layanan</h4>
      <ul className="mt-5 space-y-3 text-sm text-slate-300">
        <li className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          Auth Service
        </li>
        <li className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          Admission Service
        </li>
        <li className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          Document Service
        </li>
        <li className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          Payment Service
        </li>
      </ul>
    </div>

    <div>
      <h4 className="text-lg font-bold text-white">Keunggulan</h4>
      <ul className="mt-5 space-y-4 text-sm text-slate-300">
        <li className="flex items-start gap-3">
          <div className="mt-0.5 rounded-full bg-emerald-400/15 p-1 text-emerald-300">
            <CheckCircle2 size={16} />
          </div>
          <span>Sistem pendaftaran modern dan responsif</span>
        </li>

        <li className="flex items-start gap-3">
          <div className="mt-0.5 rounded-full bg-emerald-400/15 p-1 text-emerald-300">
            <CheckCircle2 size={16} />
          </div>
          <span>Terintegrasi dengan konsep SOA</span>
        </li>

        <li className="flex items-start gap-3">
          <div className="mt-0.5 rounded-full bg-blue-400/15 p-1 text-blue-300">
            <ShieldCheck size={16} />
          </div>
          <span>Monitoring status pendaftaran secara real-time</span>
        </li>
      </ul>
    </div>
  </div>

  <div className="relative z-10 border-t border-white/10 bg-white/5 px-6 py-5 text-center text-sm text-slate-300 backdrop-blur">
    © 2026 EduGate. Project Mata Kuliah Arsitektur Berbasis Layanan.
  </div>
</footer>
      </div>
    </div>
  )
}

export default Home