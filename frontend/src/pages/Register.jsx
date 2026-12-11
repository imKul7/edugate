import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
} from "lucide-react"
import { apiUrl } from "../services/api"

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading) return
    setLoading(true)
    setErrorMessage("")

    if (formData.password.length < 6) {
      setErrorMessage("Password minimal 6 karakter")
      setLoading(false)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Konfirmasi password tidak sesuai")
      setLoading(false)
      return
    }

    try {
      const response = await fetch(apiUrl("/auth/register"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.message || "Register gagal")
        setLoading(false)
        return
      }

      navigate("/login", {
        state: { message: "Registrasi berhasil! Silakan masuk dengan akun yang baru dibuat." },
      })
    } catch {
      setErrorMessage("Tidak dapat terhubung ke server backend")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.45),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.35),_transparent_35%)]"></div>
      <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-blue-600/30 blur-3xl"></div>
      <div className="absolute bottom-[-160px] right-[-140px] h-96 w-96 rounded-full bg-cyan-500/30 blur-3xl"></div>
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl"></div>

      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white/10 shadow-2xl ring-1 ring-white/20 backdrop-blur-xl lg:grid-cols-2">
          {/* Left branding panel */}
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-sky-600 p-10 text-white lg:block">
            <div className="absolute right-[-90px] top-[-90px] h-72 w-72 rounded-full bg-white/10"></div>
            <div className="absolute bottom-[-120px] left-[-90px] h-80 w-80 rounded-full bg-white/10"></div>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm">
                    <GraduationCap size={34} />
                  </div>

                  <div>
                    <h1 className="text-4xl font-extrabold tracking-tight">
                      EduGate
                    </h1>
                    <p className="mt-1 text-sm font-medium text-blue-100">
                      Student Admission Portal
                    </p>
                  </div>
                </div>

                <div className="mt-16">
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-blue-50">
                    <Sparkles size={16} />
                    Pendaftaran Mahasiswa Baru
                  </div>

                  <h2 className="max-w-md text-4xl font-bold leading-tight">
                    Mulai perjalanan akademikmu bersama EduGate.
                  </h2>

                  <p className="mt-5 max-w-md text-sm leading-7 text-blue-100">
                    Buat akun calon mahasiswa untuk mengisi formulir,
                    mengunggah dokumen, melakukan pembayaran, dan memantau hasil seleksi.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={22} />
                    <p className="font-bold">Data Terintegrasi</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Data akun akan digunakan untuk seluruh proses pendaftaran.
                  </p>
                </div>

                <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <BookOpen size={22} />
                    <p className="font-bold">Berbasis SOA</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Terhubung dengan Auth, Admission, Document, Payment, dan Selection Service.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right register form */}
          <div className="bg-white p-8 md:p-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              ← Kembali ke Beranda
            </Link>

            <div className="mt-10">
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                <UserPlus size={28} />
              </div>

              <h2 className="text-4xl font-bold tracking-tight text-slate-900">
                Daftar Akun
              </h2>

              <p className="mt-3 text-slate-600">
                Buat akun EduGate untuk memulai proses pendaftaran mahasiswa baru.
              </p>
            </div>

            {errorMessage && (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Nama Lengkap
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <User size={20} className="text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    className="ml-3 w-full bg-transparent text-slate-900 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <Mail size={20} className="text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Masukkan email"
                    className="ml-3 w-full bg-transparent text-slate-900 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <LockKeyhole size={20} className="text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Masukkan password"
                    className="ml-3 w-full bg-transparent text-slate-900 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Konfirmasi Password
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <LockKeyhole size={20} className="text-slate-400" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Ulangi password"
                    className="ml-3 w-full bg-transparent text-slate-900 outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-6 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
              >
                {loading ? "Memproses..." : "Daftar Sekarang"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="mt-7 rounded-3xl bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 text-emerald-600" size={22} />
                <div>
                  <p className="font-bold text-slate-900">
                    Sudah punya akun?
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Masuk menggunakan akun EduGate yang sudah terdaftar.
                  </p>

                  <Link
                    to="/login"
                    className="mt-3 inline-flex font-semibold text-blue-700 hover:text-blue-800"
                  >
                    Login sekarang
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register