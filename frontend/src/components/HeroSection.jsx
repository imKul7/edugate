function HeroSection() {
  return (
    <section id="home" className="grid grid-cols-1 items-center gap-10 px-10 py-20 md:grid-cols-2">
      <div>
        <p className="mb-4 text-sm font-semibold text-blue-700">
          Portal Akademik Terintegrasi
        </p>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Pendaftaran Mahasiswa Baru Lebih Mudah, Cepat, dan Terintegrasi
        </h1>

        <p className="text-slate-600 text-lg mb-8">
          EduGate membantu calon mahasiswa melakukan pendaftaran online,
          memilih program studi, mengunggah dokumen, memantau status seleksi,
          dan melihat pengumuman dalam satu platform.
        </p>

        <div className="flex gap-4">
          <button className="rounded-xl bg-blue-700 px-6 py-3 text-white font-semibold hover:bg-blue-800">
            Mulai Pendaftaran
          </button>

          <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100">
            Lihat Alur
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-xl">
        <h2 className="text-xl font-bold mb-6">Status Pendaftaran</h2>

        <div className="space-y-4">
          <div className="rounded-2xl bg-blue-50 p-4">
            <p className="font-semibold text-blue-800">1. Registrasi Akun</p>
            <p className="text-sm text-slate-600">
              Calon mahasiswa membuat akun pendaftaran.
            </p>
          </div>

          <div className="rounded-2xl bg-green-50 p-4">
            <p className="font-semibold text-green-800">2. Isi Formulir</p>
            <p className="text-sm text-slate-600">
              Lengkapi biodata dan pilih program studi.
            </p>
          </div>

          <div className="rounded-2xl bg-yellow-50 p-4">
            <p className="font-semibold text-yellow-800">3. Verifikasi Dokumen</p>
            <p className="text-sm text-slate-600">
              Admin memeriksa kelengkapan berkas.
            </p>
          </div>

          <div className="rounded-2xl bg-purple-50 p-4">
            <p className="font-semibold text-purple-800">4. Pengumuman</p>
            <p className="text-sm text-slate-600">
              Hasil seleksi dapat dilihat melalui dashboard.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection