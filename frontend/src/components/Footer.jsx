function Footer() {
  return (
    <footer className="bg-slate-900 px-10 py-10 text-white">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <h2 className="mb-3 text-2xl font-bold text-blue-400">
            EduGate
          </h2>
          <p className="text-sm text-slate-300">
            Portal akademik terintegrasi untuk membantu proses pendaftaran
            mahasiswa baru secara online, cepat, dan profesional.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-bold">Menu</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Beranda</li>
            <li>Program Studi</li>
            <li>Alur Pendaftaran</li>
            <li>Biaya Pendaftaran</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-bold">Kontak</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Email: pmb@edugate.ac.id</li>
            <li>Telepon: 0812-3456-7890</li>
            <li>Alamat: Jl. Pendidikan No. 10</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-slate-700 pt-5 text-center text-sm text-slate-400">
        © 2025 EduGate. Sistem Pendaftaran Mahasiswa Baru Berbasis SOA.
      </div>
    </footer>
  )
}

export default Footer