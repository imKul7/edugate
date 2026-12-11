# EduGate — Portal Akademik Terintegrasi untuk Calon Mahasiswa

EduGate adalah aplikasi web pendaftaran mahasiswa baru (PMB) yang dirancang menggunakan konsep **Service-Oriented Architecture (SOA)** untuk tugas mata kuliah **Arsitektur Berbasis Layanan**.

Aplikasi ini melayani dua peran utama — **Calon Mahasiswa** dan **Admin PMB** — mulai dari registrasi akun, pengisian formulir, upload & revisi dokumen, verifikasi pembayaran, penetapan hasil seleksi, hingga notifikasi status.

---

## Fitur Utama

### Calon Mahasiswa
- Landing page EduGate, registrasi akun, dan login ber-JWT
- Dashboard progres pendaftaran secara live
- Mengisi dan melihat kembali formulir pendaftaran (nomor registrasi `EDU-YYYY-XXXX`)
- Upload 4 dokumen persyaratan (KTP, Ijazah, Pas Foto, KK) serta upload ulang parsial bila diminta revisi beserta catatan admin
- Upload bukti pembayaran biaya pendaftaran (`Rp250.000`) dan pantau status verifikasi
- Melihat status seleksi akhir (`Dalam Proses`, `Berkas Lengkap`, `Diterima`, `Ditolak`)
- Melihat dan menandai notifikasi pendaftaran

### Admin PMB
- Dashboard Admin PMB dengan statistik dan daftar pendaftar live dari database
- Pencarian dan detail pendaftar (`AdminApplicants`)
- Verifikasi dokumen, preview file privat, dan permintaan revisi dengan catatan khusus (`AdminDocuments`)
- Verifikasi atau penolakan bukti pembayaran (`AdminPayments`)
- Penetapan hasil seleksi setelah berkas & pembayaran terverifikasi (`AdminSelection`)

---

## Arsitektur Layanan (SOA)

| Service | Status | Endpoint / Keterangan |
|---|---|---|
| Auth Service | **Aktif** | `/api/auth` — register, login, JWT, role |
| Program Study Service | **Aktif** | `/api/programs` — daftar program studi |
| Admission Service | **Aktif** | `/api/admissions` — formulir & data pendaftar |
| Document Service | **Aktif** | `/api/documents` — upload, verifikasi, revisi, akses file privat |
| Payment Service | **Aktif** | `/api/payments` — invoice, bukti bayar, verifikasi |
| Selection Service | **Aktif** | `/api/selections` — penetapan & pengumuman hasil seleksi |
| Notification Service | **Aktif** | `/api/notifications` — notifikasi status pendaftar |
| Academic Service | **Rancangan integrasi** | Rencana integrasi data mahasiswa diterima & pembuatan NIM |
| Finance Service | **Rancangan integrasi** | Rencana integrasi pembayaran terverifikasi ke keuangan kampus |
| Library Service | **Rancangan integrasi** | Rencana pembuatan akun perpustakaan mahasiswa diterima |

Detail lengkap tersedia di `docs/soa-architecture.md`, `docs/service-contract.md`, dan `docs/database-design.md`.

---

## Teknologi yang Digunakan

- **Frontend**: React 19, Vite 8, Tailwind CSS 4, React Router 7, Lucide React
- **Backend**: Node.js (CommonJS), Express 5, MySQL2 (Connection Pool), Multer, BcryptJS, JSON Web Token, CORS, Dotenv
- **Database**: MySQL / MariaDB (`backend/src/database/schema.sql`)

---

## Cara Menjalankan Lokal (Windows / PowerShell)

### 1. Konfigurasi Awal
Salin `backend/.env.example` menjadi `backend/.env` dan sesuaikan nilai lokal:

```env
PORT=5000
JWT_SECRET=ganti_dengan_secret_yang_aman
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=edugate_db
FRONTEND_URL=http://localhost:5173
```

Impor skema database `backend/src/database/schema.sql` ke database target Anda, lalu pasang dependency:

```powershell
Set-Location backend
npm ci
Set-Location ../frontend
npm ci
```

### 2. Menjalankan Aplikasi

Terminal 1 (Backend — `http://localhost:5000`):
```powershell
Set-Location backend
npm start
```

Terminal 2 (Frontend — `http://localhost:5173`):
```powershell
Set-Location frontend
npm run dev
```

---

## Struktur Folder

```text
edugate
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── database
│   │   │   ├── db.js
│   │   │   └── schema.sql
│   │   ├── middlewares
│   │   ├── routes
│   │   ├── utils
│   │   └── app.js
│   ├── test
│   │   └── api.test.js
│   ├── .env.example
│   └── package.json
├── docs
│   ├── database-design.md
│   ├── project-notes.md
│   ├── service-contract.md
│   └── soa-architecture.md
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```
