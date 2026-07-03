import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-10 py-5 shadow-sm">
      <a href="#home" className="text-2xl font-bold text-blue-700">
        EduGate
      </a>

      <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
        <a href="#home" className="hover:text-blue-700">
          Beranda
        </a>
        <a href="#program" className="hover:text-blue-700">
          Program Studi
        </a>
        <a href="#alur" className="hover:text-blue-700">
          Alur Pendaftaran
        </a>
        <a href="#biaya" className="hover:text-blue-700">
          Biaya
        </a>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="rounded-xl border border-slate-300 px-5 py-2 font-semibold text-slate-700 hover:bg-slate-100"
        >
          Masuk
        </Link>

        <Link
          to="/register"
          className="rounded-xl bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800"
        >
          Daftar
        </Link>
      </div>
    </nav>
  )
}

export default Navbar