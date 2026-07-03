function FlowSection() {
  const steps = [
    {
      number: "01",
      title: "Buat Akun",
      description: "Calon mahasiswa melakukan registrasi akun menggunakan email aktif.",
    },
    {
      number: "02",
      title: "Isi Formulir",
      description: "Lengkapi biodata, data sekolah, dan pilih program studi tujuan.",
    },
    {
      number: "03",
      title: "Upload Dokumen",
      description: "Unggah dokumen seperti ijazah, kartu identitas, foto, dan berkas pendukung.",
    },
    {
      number: "04",
      title: "Pembayaran",
      description: "Lakukan pembayaran biaya pendaftaran dan unggah bukti pembayaran.",
    },
    {
      number: "05",
      title: "Verifikasi Admin",
      description: "Admin memeriksa data pendaftaran, dokumen, dan status pembayaran.",
    },
    {
      number: "06",
      title: "Pengumuman",
      description: "Calon mahasiswa dapat melihat hasil seleksi melalui dashboard EduGate.",
    },
  ]

  return (
    <section id="alur" className="px-10 pb-20">
      <div className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold text-blue-700">
          Alur Pendaftaran
        </p>

        <h2 className="text-3xl font-bold">
          Proses Pendaftaran Mahasiswa Baru
        </h2>

        <p className="mt-4 text-slate-600">
          Semua proses pendaftaran dilakukan secara online dan terintegrasi.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 font-bold text-white">
              {step.number}
            </div>

            <h3 className="mb-2 text-lg font-bold">
              {step.title}
            </h3>

            <p className="text-sm text-slate-600">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FlowSection