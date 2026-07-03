# Catatan Project EduGate

## 1. Nama Project

Project ini bernama **EduGate**.

EduGate adalah sistem portal akademik terintegrasi untuk proses **Pendaftaran Mahasiswa Baru (PMB)**. Sistem ini dibuat untuk membantu calon mahasiswa melakukan proses pendaftaran secara online dari awal sampai akhir.

EduGate memiliki dua jenis pengguna utama:

1. **Calon Mahasiswa / Applicant**
2. **Admin PMB**

Calon mahasiswa menggunakan EduGate untuk mendaftar, mengisi formulir, mengupload dokumen, mengirim bukti pembayaran, melihat status seleksi, dan menerima notifikasi.

Admin menggunakan EduGate untuk melihat data pendaftar, memverifikasi dokumen, memverifikasi pembayaran, menentukan hasil seleksi, dan mengirim update status ke calon mahasiswa melalui sistem notifikasi.

---

## 2. Tujuan Project

Tujuan utama project EduGate adalah membuat sistem pendaftaran mahasiswa baru yang:

- mudah digunakan
- modern dan responsif
- terintegrasi dari awal sampai akhir
- punya alur calon mahasiswa dan admin
- mendukung konsep Service-Oriented Architecture atau SOA
- bisa dikembangkan menjadi sistem PMB yang lebih nyata

Dengan EduGate, proses pendaftaran tidak lagi hanya berupa form biasa, tetapi dibuat menjadi sistem lengkap yang punya frontend, backend, database, API, role pengguna, upload file, verifikasi admin, status seleksi, dan notifikasi.

---

## 3. Alasan Memilih Project EduGate

Project EduGate dipilih karena proses Pendaftaran Mahasiswa Baru cocok untuk dijadikan contoh penerapan **SOA**.

Di dalam proses PMB terdapat banyak bagian yang bisa dipisah menjadi layanan atau service, seperti:

- login dan register
- formulir pendaftaran
- upload dokumen
- pembayaran
- verifikasi admin
- hasil seleksi
- notifikasi

Karena setiap bagian punya tugas masing-masing, project ini cocok untuk menunjukkan konsep pemisahan layanan dalam SOA.

EduGate juga mudah dipahami karena kasusnya dekat dengan dunia kampus. Dosen dan teman kelompok bisa langsung paham alurnya karena proses PMB memang umum terjadi di lingkungan pendidikan.

---

## 4. Hubungan Project dengan SOA

SOA atau **Service-Oriented Architecture** adalah konsep arsitektur sistem yang membagi aplikasi menjadi beberapa layanan yang punya tugas masing-masing.

Pada EduGate, konsep SOA diterapkan dengan membagi sistem menjadi beberapa service:

| Service | Fungsi |
|---|---|
| Auth Service | Mengurus register, login, token, dan role user |
| Admission Service | Mengurus formulir dan data pendaftaran calon mahasiswa |
| Document Service | Mengurus upload, penyimpanan, dan verifikasi dokumen |
| Payment Service | Mengurus pembayaran, bukti pembayaran, dan verifikasi pembayaran |
| Selection Service | Mengurus hasil seleksi calon mahasiswa |
| Notification Service | Mengirim notifikasi otomatis ke calon mahasiswa |
| Academic Service | Gambaran integrasi lanjutan untuk data mahasiswa yang diterima |

Dengan pembagian ini, setiap service punya tanggung jawab sendiri. Sistem menjadi lebih rapi, mudah dikembangkan, dan lebih mudah dijelaskan saat presentasi.

---

## 5. Teknologi yang Digunakan

Project EduGate menggunakan teknologi berikut:

| Bagian | Teknologi |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing Frontend | React Router DOM |
| Icon | Lucide React |
| Backend | Node.js |
| Framework Backend | Express.js |
| Database | MySQL |
| Upload File | Multer |
| API | REST API |
| Local Development | XAMPP, localhost |

---

## 6. Struktur Folder Project

Struktur utama project:

```text
EDUGATE
├── backend
├── docs
├── frontend
├── .gitignore
└── README.md