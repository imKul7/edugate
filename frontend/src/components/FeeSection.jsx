function FeeSection() {
  return (
    <section id="biaya" className="px-10 pb-20">
      <div className="rounded-3xl bg-blue-700 p-10 text-white shadow-lg">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold text-blue-100">
              Informasi Biaya
            </p>

            <h2 className="mb-4 text-3xl font-bold">
              Biaya Pendaftaran Mahasiswa Baru
            </h2>

            <p className="text-blue-100">
              Calon mahasiswa dapat melakukan pembayaran biaya pendaftaran
              secara online dan memantau status pembayaran melalui dashboard
              EduGate.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-slate-900">
            <p className="mb-2 text-sm font-semibold text-slate-500">
              Biaya Pendaftaran
            </p>

            <h3 className="mb-4 text-4xl font-bold text-blue-700">
              Rp250.000
            </h3>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex justify-between border-b pb-3">
                <span>Formulir Online</span>
                <span className="font-semibold">Termasuk</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span>Seleksi Administrasi</span>
                <span className="font-semibold">Termasuk</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span>Verifikasi Dokumen</span>
                <span className="font-semibold">Termasuk</span>
              </div>

              <div className="flex justify-between">
                <span>Status Pembayaran</span>
                <span className="font-semibold text-green-700">Online</span>
              </div>
            </div>

            <button className="mt-6 w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
              Lanjutkan Pendaftaran
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeeSection