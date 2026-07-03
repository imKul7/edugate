function ServiceSection() {
  return (
    <section className="px-10 pb-20">
      <h2 className="text-3xl font-bold text-center mb-4">
        Layanan Terintegrasi EduGate
      </h2>

      <p className="text-center text-slate-600 mb-10">
        Dibangun dengan konsep Service-Oriented Architecture.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-2">Admission Service</h3>
          <p className="text-sm text-slate-600">
            Mengelola data pendaftaran calon mahasiswa.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-2">Document Service</h3>
          <p className="text-sm text-slate-600">
            Mengelola upload dan verifikasi dokumen.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-2">Payment Service</h3>
          <p className="text-sm text-slate-600">
            Mengelola tagihan dan status pembayaran.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-2">Academic Service</h3>
          <p className="text-sm text-slate-600">
            Mengintegrasikan data mahasiswa diterima.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ServiceSection