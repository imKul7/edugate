# EduGate — Portal Akademik Terintegrasi untuk Calon Mahasiswa

EduGate adalah aplikasi web pendaftaran mahasiswa baru yang dirancang menggunakan konsep **Service-Oriented Architecture (SOA)**.

Aplikasi ini membantu calon mahasiswa melakukan proses pendaftaran secara online, mulai dari registrasi akun, pengisian formulir, upload dokumen, pembayaran, hingga melihat hasil seleksi.

Project ini dibuat sebagai tugas mata kuliah **Arsitektur Berbasis Layanan**.

---

## Fitur Utama

### Calon Mahasiswa

- Melihat landing page EduGate
- Register akun
- Login akun
- Mengisi formulir pendaftaran
- Upload dokumen pendaftaran
- Upload bukti pembayaran
- Melihat status verifikasi dokumen
- Melihat status pembayaran
- Melihat status seleksi
- Melihat hasil diterima atau ditolak

### Admin PMB

- Login sebagai admin
- Melihat dashboard admin
- Melihat data pendaftar
- Memverifikasi dokumen
- Menolak dokumen yang perlu revisi
- Memverifikasi pembayaran
- Menolak pembayaran yang tidak valid
- Menentukan hasil seleksi calon mahasiswa

---

## Konsep SOA

EduGate dirancang dengan membagi sistem menjadi beberapa service utama:

| Service | Fungsi |
|---|---|
| Auth Service | Mengelola login, register, dan role pengguna |
| Program Study Service | Mengelola data program studi |
| Admission Service | Mengelola formulir pendaftaran |
| Document Service | Mengelola upload dan verifikasi dokumen |
| Payment Service | Mengelola pembayaran pendaftaran |
| Selection Service | Mengelola hasil seleksi |
| Notification Service | Mengirim notifikasi status |
| Academic Service | Integrasi data mahasiswa diterima ke akademik |
| Finance Service | Integrasi pembayaran ke keuangan |
| Library Service | Membuat akun perpustakaan mahasiswa diterima |

---

## Teknologi yang Digunakan

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM

### Backend

- Node.js
- Express.js
- CORS
- Dotenv
- BcryptJS
- JSON Web Token
- MySQL2

### Database

- MySQL
- phpMyAdmin
- XAMPP

### Dokumentasi

- Markdown
- Service Contract
- SOA Architecture
- Database Design

---

## Struktur Folder

```text
edugate
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── database
│   │   ├── middlewares
│   │   ├── routes
│   │   ├── services
│   │   └── app.js
│   ├── .env.example
│   └── package.json
│
├── docs
│   ├── service-contract.md
│   ├── soa-architecture.md
│   └── database-design.md
│
├── .gitignore
└── README.md