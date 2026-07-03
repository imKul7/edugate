# SOA Architecture EduGate

## 1. Pendahuluan

EduGate adalah aplikasi web portal akademik terintegrasi yang dirancang untuk mendukung proses Pendaftaran Mahasiswa Baru (PMB) secara online. Sistem ini membantu calon mahasiswa melakukan pendaftaran, mengisi formulir, mengunggah dokumen, melakukan pembayaran, dan melihat hasil seleksi melalui satu platform.

Project EduGate dirancang menggunakan pendekatan **Service-Oriented Architecture (SOA)**, yaitu arsitektur sistem yang membagi fungsi utama aplikasi ke dalam beberapa service atau layanan. Setiap service memiliki tanggung jawab khusus dan dapat berkomunikasi dengan service lain melalui API.

Dengan pendekatan SOA, EduGate menjadi lebih modular, mudah dikembangkan, mudah diuji, dan lebih siap untuk diintegrasikan dengan sistem akademik lain seperti sistem akademik, sistem keuangan, dan sistem perpustakaan.

---

## 2. Tujuan Sistem

Tujuan utama dari EduGate adalah:

1. Mempermudah proses pendaftaran mahasiswa baru secara online.
2. Membantu calon mahasiswa memantau progress pendaftaran.
3. Membantu admin PMB mengelola data pendaftar.
4. Memisahkan fungsi sistem ke dalam beberapa service sesuai konsep SOA.
5. Menyediakan rancangan sistem yang dapat diintegrasikan dengan layanan akademik, keuangan, dan perpustakaan.

---

## 3. Hubungan Project dengan SOA

Project EduGate berhubungan langsung dengan konsep Service-Oriented Architecture karena proses PMB dibagi menjadi beberapa layanan yang memiliki fungsi masing-masing.

Contoh pembagian service pada EduGate:

| Service | Fungsi |
|---|---|
| Auth Service | Mengelola register, login, token, dan role pengguna |
| Program Service | Mengelola data program studi |
| Admission Service | Mengelola formulir pendaftaran calon mahasiswa |
| Document Service | Mengelola upload dan verifikasi dokumen |
| Payment Service | Mengelola tagihan dan pembayaran |
| Selection Service | Mengelola hasil seleksi calon mahasiswa |
| Notification Service | Mengirim notifikasi status pendaftaran |
| Academic Service | Mengirim data mahasiswa diterima ke sistem akademik |
| Finance Service | Mengirim data pembayaran ke sistem keuangan |
| Library Service | Membuat akun perpustakaan untuk mahasiswa diterima |

Dengan pembagian ini, setiap service dapat dikembangkan dan diuji secara terpisah.

---

## 4. Pengguna Sistem

EduGate memiliki dua jenis pengguna utama.

### 4.1 Calon Mahasiswa

Calon mahasiswa adalah pengguna yang ingin melakukan pendaftaran kuliah melalui EduGate.

Fitur calon mahasiswa:

1. Register akun.
2. Login ke sistem.
3. Melihat dashboard pendaftaran.
4. Mengisi formulir pendaftaran.
5. Mengunggah dokumen.
6. Mengunggah bukti pembayaran.
7. Melihat status seleksi.
8. Melihat hasil akhir penerimaan.

### 4.2 Admin PMB

Admin PMB adalah pengguna yang bertugas mengelola proses pendaftaran mahasiswa baru.

Fitur admin:

1. Melihat dashboard admin.
2. Melihat data pendaftar.
3. Memverifikasi dokumen.
4. Memverifikasi pembayaran.
5. Menentukan hasil seleksi.
6. Melihat status calon mahasiswa.

---

## 5. Arsitektur Umum Sistem

Secara umum, EduGate terdiri dari tiga bagian utama:

1. **Frontend**
2. **Backend API**
3. **Database**

Frontend digunakan oleh calon mahasiswa dan admin untuk berinteraksi dengan sistem. Backend API menangani proses bisnis dan mengelola request dari frontend. Database digunakan untuk menyimpan data pengguna, pendaftar, dokumen, pembayaran, dan hasil seleksi.

```mermaid
flowchart TD
    A[Calon Mahasiswa] --> B[Frontend EduGate]
    C[Admin PMB] --> B

    B --> D[Backend API / Service Layer]

    D --> E[Auth Service]
    D --> F[Program Service]
    D --> G[Admission Service]
    D --> H[Document Service]
    D --> I[Payment Service]
    D --> J[Selection Service]

    E --> K[(MySQL Database)]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K

    J --> L[Academic Service]
    I --> M[Finance Service]
    J --> N[Library Service]
```

---

## 6. Komponen Arsitektur

### 6.1 Frontend

Frontend EduGate dibuat menggunakan React, Vite, Tailwind CSS, dan React Router.

Frontend berfungsi sebagai tampilan antarmuka pengguna. Semua interaksi user dilakukan melalui frontend, seperti login, register, mengisi formulir, upload dokumen, pembayaran, dan melihat hasil seleksi.

Halaman utama frontend:

| Route | Halaman | Pengguna |
|---|---|---|
| `/` | Home | Publik |
| `/login` | Login | Calon Mahasiswa / Admin |
| `/register` | Register | Calon Mahasiswa |
| `/dashboard` | Dashboard Calon Mahasiswa | Calon Mahasiswa |
| `/admission-form` | Formulir Pendaftaran | Calon Mahasiswa |
| `/upload-document` | Upload Dokumen | Calon Mahasiswa |
| `/payment` | Pembayaran | Calon Mahasiswa |
| `/selection-status` | Status Seleksi | Calon Mahasiswa |
| `/admin` | Dashboard Admin | Admin |
| `/admin/applicants` | Data Pendaftar | Admin |
| `/admin/documents` | Verifikasi Dokumen | Admin |
| `/admin/payments` | Verifikasi Pembayaran | Admin |
| `/admin/selection` | Hasil Seleksi | Admin |

---

### 6.2 Backend API

Backend EduGate dibuat menggunakan Node.js dan Express.js. Backend berfungsi sebagai pusat pengelolaan logic aplikasi.

Backend menerima request dari frontend, menjalankan proses sesuai service, lalu mengirim response kembali ke frontend.

Contoh endpoint backend:

| Method | Endpoint | Service |
|---|---|---|
| POST | `/api/auth/register` | Auth Service |
| POST | `/api/auth/login` | Auth Service |
| GET | `/api/programs` | Program Service |
| POST | `/api/admissions` | Admission Service |
| GET | `/api/admissions` | Admission Service |
| POST | `/api/documents` | Document Service |
| PUT | `/api/documents/:id/verify` | Document Service |
| POST | `/api/payments` | Payment Service |
| PUT | `/api/payments/:id/verify` | Payment Service |
| PUT | `/api/selections/:id/result` | Selection Service |

---

### 6.3 Database

Database digunakan untuk menyimpan seluruh data utama sistem EduGate.

Database yang digunakan adalah MySQL.

Tabel utama yang digunakan:

| Tabel | Fungsi |
|---|---|
| `users` | Menyimpan data akun pengguna |
| `program_studies` | Menyimpan data program studi |
| `applicants` | Menyimpan data pendaftar |
| `documents` | Menyimpan data dokumen pendaftaran |
| `payments` | Menyimpan data pembayaran |
| `selections` | Menyimpan hasil seleksi |

---

## 7. Daftar Service EduGate

### 7.1 Auth Service

Auth Service bertanggung jawab untuk mengelola autentikasi pengguna.

Fungsi Auth Service:

1. Register akun calon mahasiswa.
2. Login pengguna.
3. Membuat token autentikasi.
4. Mengatur role user, seperti applicant dan admin.
5. Melindungi halaman tertentu berdasarkan role.

Contoh penggunaannya:

- Calon mahasiswa register akun.
- Calon mahasiswa login ke dashboard.
- Admin login ke dashboard admin.

---

### 7.2 Program Service

Program Service bertanggung jawab untuk mengelola data program studi.

Fungsi Program Service:

1. Menampilkan daftar program studi.
2. Menyimpan data program studi.
3. Menyediakan data program studi untuk formulir pendaftaran.

Contoh data program studi:

- Teknik Informatika
- Sistem Informasi
- Manajemen

---

### 7.3 Admission Service

Admission Service bertanggung jawab untuk mengelola proses formulir pendaftaran mahasiswa baru.

Fungsi Admission Service:

1. Menyimpan data formulir pendaftaran.
2. Menghasilkan nomor pendaftaran.
3. Menampilkan data pendaftar.
4. Menghubungkan data pendaftar dengan program studi.
5. Menentukan status awal pendaftaran.

Contoh data yang dikelola:

- Nama lengkap
- NIK
- Tempat lahir
- Tanggal lahir
- Jenis kelamin
- Nomor HP
- Asal sekolah
- Alamat
- Program studi pilihan

---

### 7.4 Document Service

Document Service bertanggung jawab untuk mengelola dokumen pendaftaran.

Fungsi Document Service:

1. Menerima upload dokumen calon mahasiswa.
2. Menyimpan informasi dokumen.
3. Menampilkan status dokumen.
4. Memungkinkan admin melakukan verifikasi dokumen.
5. Memberi status dokumen seperti lengkap, belum lengkap, atau perlu revisi.

Contoh dokumen:

- KTP
- Ijazah
- Pas foto
- Kartu keluarga

---

### 7.5 Payment Service

Payment Service bertanggung jawab untuk mengelola pembayaran biaya pendaftaran.

Fungsi Payment Service:

1. Membuat tagihan pendaftaran.
2. Menampilkan nomor invoice.
3. Menerima bukti pembayaran.
4. Menampilkan status pembayaran.
5. Memungkinkan admin melakukan verifikasi pembayaran.

Status pembayaran:

- Belum dibayar
- Menunggu verifikasi
- Sudah dibayar
- Ditolak

---

### 7.6 Selection Service

Selection Service bertanggung jawab untuk mengelola hasil seleksi calon mahasiswa.

Fungsi Selection Service:

1. Menampilkan status seleksi calon mahasiswa.
2. Mengecek kelengkapan formulir, dokumen, dan pembayaran.
3. Memungkinkan admin menentukan hasil seleksi.
4. Menyimpan hasil akhir seleksi.
5. Menampilkan pengumuman hasil seleksi kepada calon mahasiswa.

Status seleksi:

- Dalam proses
- Berkas lengkap
- Diterima
- Ditolak

---

### 7.7 Notification Service

Notification Service digunakan untuk mengirim notifikasi kepada calon mahasiswa.

Fungsi Notification Service:

1. Mengirim notifikasi setelah register.
2. Mengirim notifikasi setelah formulir dikirim.
3. Mengirim notifikasi saat dokumen diverifikasi.
4. Mengirim notifikasi saat pembayaran diverifikasi.
5. Mengirim notifikasi hasil seleksi.

Pada versi project saat ini, Notification Service masih berupa rancangan dan dapat dikembangkan pada tahap berikutnya.

---

### 7.8 Academic Service

Academic Service digunakan untuk integrasi data mahasiswa yang diterima ke sistem akademik.

Fungsi Academic Service:

1. Menerima data calon mahasiswa yang diterima.
2. Membuat data mahasiswa baru.
3. Menghasilkan NIM.
4. Mengaktifkan akun akademik mahasiswa.

Service ini menunjukkan bahwa EduGate dapat diintegrasikan dengan sistem akademik kampus.

---

### 7.9 Finance Service

Finance Service digunakan untuk integrasi data pembayaran ke sistem keuangan.

Fungsi Finance Service:

1. Menerima data pembayaran yang sudah diverifikasi.
2. Mencatat pembayaran mahasiswa baru.
3. Membuat data tagihan lanjutan jika dibutuhkan.
4. Menghubungkan data pembayaran PMB dengan modul keuangan kampus.

---

### 7.10 Library Service

Library Service digunakan untuk membuat akun perpustakaan bagi mahasiswa yang diterima.

Fungsi Library Service:

1. Menerima data mahasiswa yang diterima.
2. Membuat akun anggota perpustakaan.
3. Menghubungkan data mahasiswa baru dengan sistem perpustakaan.

Service ini menunjukkan bahwa data mahasiswa baru dapat digunakan oleh layanan kampus lainnya.

---

## 8. Alur Proses Calon Mahasiswa

Alur calon mahasiswa pada EduGate adalah sebagai berikut:

```mermaid
flowchart TD
    A[Calon Mahasiswa Membuka Website] --> B[Register Akun]
    B --> C[Login]
    C --> D[Dashboard Calon Mahasiswa]
    D --> E[Isi Formulir Pendaftaran]
    E --> F[Upload Dokumen]
    F --> G[Upload Bukti Pembayaran]
    G --> H[Lihat Status Seleksi]
    H --> I{Hasil Seleksi}
    I --> J[Diterima]
    I --> K[Ditolak]
```

Penjelasan alur:

1. Calon mahasiswa membuka halaman utama EduGate.
2. Calon mahasiswa membuat akun melalui halaman register.
3. Calon mahasiswa login ke sistem.
4. Calon mahasiswa masuk ke dashboard.
5. Calon mahasiswa mengisi formulir pendaftaran.
6. Calon mahasiswa mengunggah dokumen.
7. Calon mahasiswa mengunggah bukti pembayaran.
8. Calon mahasiswa melihat status seleksi.
9. Sistem menampilkan hasil akhir berupa diterima atau ditolak.

---

## 9. Alur Proses Admin

Alur admin pada EduGate adalah sebagai berikut:

```mermaid
flowchart TD
    A[Admin Login] --> B[Dashboard Admin]
    B --> C[Lihat Data Pendaftar]
    C --> D[Verifikasi Dokumen]
    D --> E[Verifikasi Pembayaran]
    E --> F[Tentukan Hasil Seleksi]
    F --> G[Hasil Tampil di Calon Mahasiswa]
```

Penjelasan alur:

1. Admin masuk ke dashboard admin.
2. Admin melihat data calon mahasiswa.
3. Admin memeriksa kelengkapan dokumen.
4. Admin memverifikasi pembayaran.
5. Admin menentukan hasil seleksi.
6. Hasil seleksi dapat dilihat oleh calon mahasiswa.

---

## 10. Alur Komunikasi Antar Service

Berikut adalah gambaran komunikasi antar service pada EduGate:

```mermaid
sequenceDiagram
    participant User as Calon Mahasiswa
    participant FE as Frontend
    participant Auth as Auth Service
    participant Adm as Admission Service
    participant Doc as Document Service
    participant Pay as Payment Service
    participant Sel as Selection Service
    participant DB as Database
    participant Admin as Admin PMB

    User->>FE: Register / Login
    FE->>Auth: Kirim data auth
    Auth->>DB: Simpan / validasi user
    DB-->>Auth: Data user
    Auth-->>FE: Token dan data user

    User->>FE: Isi formulir
    FE->>Adm: Kirim data pendaftaran
    Adm->>DB: Simpan data pendaftaran
    DB-->>Adm: Data tersimpan
    Adm-->>FE: Status formulir selesai

    User->>FE: Upload dokumen
    FE->>Doc: Kirim dokumen
    Doc->>DB: Simpan data dokumen
    Doc-->>FE: Status dokumen uploaded

    User->>FE: Upload bukti pembayaran
    FE->>Pay: Kirim bukti pembayaran
    Pay->>DB: Simpan data pembayaran
    Pay-->>FE: Status pembayaran menunggu verifikasi

    Admin->>FE: Verifikasi data
    FE->>Sel: Kirim hasil seleksi
    Sel->>DB: Simpan hasil seleksi
    Sel-->>FE: Status seleksi
    FE-->>User: Tampilkan hasil seleksi
```

---

## 11. Prinsip SOA pada EduGate

### 11.1 Loose Coupling

Setiap service dibuat dengan tanggung jawab masing-masing. Auth Service tidak menangani pembayaran, Payment Service tidak menangani dokumen, dan Selection Service tidak menangani login.

Hal ini membuat sistem lebih mudah dikembangkan tanpa mengganggu bagian lain.

---

### 11.2 Reusability

Service dapat digunakan kembali oleh fitur lain.

Contoh:

- Auth Service dapat digunakan oleh calon mahasiswa dan admin.
- Program Service dapat digunakan di landing page dan formulir pendaftaran.
- Payment Service dapat digunakan oleh calon mahasiswa dan admin keuangan.

---

### 11.3 Service Contract

Setiap service memiliki endpoint API yang menjadi kontrak komunikasi antara frontend dan backend.

Contoh:

```http
POST /api/auth/login
```

```http
POST /api/admissions
```

```http
POST /api/payments
```

Endpoint tersebut menunjukkan bagaimana frontend berkomunikasi dengan backend.

---

### 11.4 Interoperability

EduGate dirancang agar dapat terhubung dengan sistem lain, seperti:

1. Sistem akademik.
2. Sistem keuangan.
3. Sistem perpustakaan.
4. Sistem notifikasi.

Hal ini sesuai dengan konsep SOA yang mendukung integrasi antar sistem.

---

### 11.5 Composability

Beberapa service dapat digabungkan untuk membentuk proses bisnis lengkap.

Contoh proses pendaftaran mahasiswa baru membutuhkan gabungan dari:

1. Auth Service
2. Admission Service
3. Document Service
4. Payment Service
5. Selection Service

Gabungan service tersebut membentuk alur PMB dari awal sampai akhir.

---

## 12. Kelebihan Arsitektur EduGate

Kelebihan arsitektur EduGate:

1. Sistem lebih modular.
2. Setiap fitur memiliki service masing-masing.
3. Mudah dikembangkan.
4. Mudah diuji.
5. Mudah diintegrasikan dengan sistem lain.
6. Cocok untuk proses PMB yang melibatkan banyak bagian.
7. Mendukung pemisahan role antara calon mahasiswa dan admin.

---

## 13. Batasan Sistem

Pada versi project saat ini, EduGate memiliki beberapa batasan:

1. Beberapa integrasi service seperti Notification Service, Academic Service, Finance Service, dan Library Service masih berupa rancangan.
2. Sistem masih dikembangkan untuk kebutuhan tugas akademik.
3. Upload file dan proses verifikasi dapat dikembangkan lebih lanjut sesuai kebutuhan.
4. Sistem dapat dikembangkan lagi dengan fitur keamanan dan validasi yang lebih lengkap.

---

## 14. Pengembangan Selanjutnya

Pengembangan EduGate selanjutnya dapat mencakup:

1. Validasi form yang lebih lengkap.
2. Upload dokumen asli menggunakan storage server.
3. Notifikasi email otomatis.
4. Generate NIM otomatis untuk mahasiswa diterima.
5. Export data pendaftar ke PDF atau Excel.
6. Dashboard statistik yang lebih detail.
7. Integrasi pembayaran online.
8. Role tambahan seperti admin keuangan dan admin akademik.
9. API documentation menggunakan Swagger.
10. Deployment ke server online.

---

## 15. Kesimpulan

EduGate adalah aplikasi portal akademik terintegrasi untuk pendaftaran mahasiswa baru yang dirancang menggunakan pendekatan Service-Oriented Architecture.

Dengan membagi sistem ke dalam beberapa service seperti Auth Service, Admission Service, Document Service, Payment Service, dan Selection Service, EduGate menjadi lebih modular, mudah dikembangkan, dan sesuai dengan konsep arsitektur berbasis layanan.

Project ini juga mendukung dua jenis pengguna, yaitu calon mahasiswa dan admin PMB. Calon mahasiswa dapat melakukan proses pendaftaran secara online, sedangkan admin dapat mengelola data pendaftar, dokumen, pembayaran, dan hasil seleksi.

Dengan demikian, EduGate sudah sesuai dengan tugas mata kuliah Arsitektur Berbasis Layanan karena menunjukkan analisis kebutuhan service, pembagian fungsi sistem, alur komunikasi antar service, dan rancangan integrasi dengan sistem akademik lainnya.