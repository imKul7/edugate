function ProgramSection() {
  const programs = [
    {
      name: "Teknik Informatika",
      faculty: "Fakultas Ilmu Komputer",
      quota: "120 Kursi",
      description: "Mempelajari pengembangan software, web, mobile, database, dan kecerdasan buatan.",
    },
    {
      name: "Sistem Informasi",
      faculty: "Fakultas Ilmu Komputer",
      quota: "100 Kursi",
      description: "Fokus pada analisis bisnis, sistem informasi, manajemen data, dan teknologi organisasi.",
    },
    {
      name: "Manajemen",
      faculty: "Fakultas Ekonomi dan Bisnis",
      quota: "150 Kursi",
      description: "Mempelajari pengelolaan bisnis, pemasaran, keuangan, dan sumber daya manusia.",
    },
  ]

  return (
    <section id="program" className="px-10 pb-20">
      <div className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold text-blue-700">
          Pilihan Program Studi
        </p>

        <h2 className="text-3xl font-bold">
          Temukan Program Studi yang Sesuai dengan Minatmu
        </h2>

        <p className="mt-4 text-slate-600">
          EduGate menyediakan informasi program studi yang dapat dipilih oleh calon mahasiswa.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {programs.map((program, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="mb-4 rounded-xl bg-blue-50 p-4">
              <p className="font-bold text-blue-700">{program.name}</p>
              <p className="text-sm text-slate-600">{program.faculty}</p>
            </div>

            <p className="mb-4 text-sm text-slate-600">
              {program.description}
            </p>

            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-sm font-semibold text-slate-700">
                Kuota
              </span>
              <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700">
                {program.quota}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProgramSection