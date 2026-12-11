# Service Contract API EduGate

Dokumen ini mendefinisikan kontrak layanan REST API aktual pada backend EduGate (`backend/src/app.js`) yang melayani portal calon mahasiswa dan panel Admin PMB.

## 1. Informasi Umum

- **Base URL Lokal**: `http://localhost:5000`
- **Prefix API**: `/api`
- **Format Request/Response**: `application/json` (kecuali upload dokumen & bukti pembayaran menggunakan `multipart/form-data`)
- **Autentikasi**: JWT Bearer Token pada header `Authorization: Bearer <token>`
- **Healthcheck**:
  - `GET /` — cek status server API (`EduGate Backend API berjalan`)
  - `GET /api/test-db` — cek koneksi pool MySQL/MariaDB

---

## 2. Daftar Tujuh Kelompok Layanan API Aktif

### 2.1 Auth Service (`/api/auth`)
Router: `backend/src/routes/authRoutes.js` | Controller: `backend/src/controllers/authController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `GET` | `/api/auth/test` | Publik | Cek status Auth Service |
| `POST` | `/api/auth/register` | Publik | Registrasi akun baru (role otomatis `applicant`, email unik, password minimal 6 karakter) |
| `POST` | `/api/auth/login` | Publik | Login calon mahasiswa atau Admin PMB, mengembalikan JWT (`expiresIn: 1d`) |

### 2.2 Program Study Service (`/api/programs`)
Router: `backend/src/routes/programRoutes.js` | Controller: `backend/src/controllers/programController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `GET` | `/api/programs` | Publik | Mengambil daftar program studi aktif untuk formulir pendaftaran |

### 2.3 Admission Service (`/api/admissions`)
Router: `backend/src/routes/admissionRoutes.js` | Controller: `backend/src/controllers/admissionController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `GET` | `/api/admissions` | `admin` | Mengambil seluruh data pendaftar beserta program studi |
| `POST` | `/api/admissions` | `applicant` | Menyimpan formulir pendaftaran (`EDU-YYYY-XXXX`), mencegah duplikasi per akun (`409`) |
| `GET` | `/api/admissions/user/:userId` | `applicant` (milik sendiri) / `admin` | Mengambil data pendaftaran terakhir milik user |

### 2.4 Document Service (`/api/documents`)
Router: `backend/src/routes/documentRoutes.js` | Controller: `backend/src/controllers/documentController.js` & `privateFileController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `GET` | `/api/documents` | `admin` | Mengambil seluruh data dokumen pendaftar |
| `POST` | `/api/documents` | `applicant` (milik sendiri) | Upload awal 4 file (`ktp_file`, `diploma_file`, `photo_file`, `family_card_file`; PDF/JPG/PNG ≤ 5 MB) atau upload ulang parsial saat revisi |
| `PUT` | `/api/documents/verify/:documentId` | `admin` | Memperbarui `verification_status` (`verified`, `revision`, `uploaded`) dan `notes` |
| `GET` | `/api/documents/file/:documentId/:fileType` | `applicant` (milik sendiri) / `admin` | Streaming file privat (`fileType`: `ktp`, `diploma`, `photo`, `family-card`) |
| `GET` | `/api/documents/applicant/:applicantId` | `applicant` (milik sendiri) / `admin` | Mengambil status dokumen & catatan admin milik pendaftar |

### 2.5 Payment Service (`/api/payments`)
Router: `backend/src/routes/paymentRoutes.js` | Controller: `backend/src/controllers/paymentController.js` & `privateFileController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `GET` | `/api/payments` | `admin` | Mengambil seluruh data pembayaran pendaftar |
| `POST` | `/api/payments` | `applicant` (milik sendiri) | Mengunggah bukti pembayaran (`payment_proof`; PDF/JPG/PNG ≤ 5 MB) dan membuat invoice `INV-EDU-YYYY-...`; mencegah duplikasi saat `waiting_verification`/`paid` (`409`) dan mendukung kirim ulang bila `rejected` |
| `PUT` | `/api/payments/verify/:paymentId` | `admin` | Memperbarui `payment_status` (`paid`, `rejected`, `waiting_verification`, `unpaid`) |
| `GET` | `/api/payments/proof/:paymentId` | `applicant` (milik sendiri) / `admin` | Streaming file bukti pembayaran privat |
| `GET` | `/api/payments/applicant/:applicantId` | `applicant` (milik sendiri) / `admin` | Mengambil data pembayaran terbaru milik pendaftar |

### 2.6 Selection Service (`/api/selections`)
Router: `backend/src/routes/selectionRoutes.js` | Controller: `backend/src/controllers/selectionController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `POST` | `/api/selections` | `admin` | Menetapkan hasil seleksi (`accepted`, `rejected`, `process`) secara transaksional, memeriksa prasyarat dokumen `verified` + bayar `paid`, dan menyinkronkan `applicants.status` |
| `GET` | `/api/selections/applicant/:applicantId` | `applicant` (milik sendiri) / `admin` | Mengambil hasil seleksi terbaru milik pendaftar |

### 2.7 Notification Service (`/api/notifications`)
Router: `backend/src/routes/notificationRoutes.js` | Controller: `backend/src/controllers/notificationController.js`

| Method | Endpoint | Akses / Role | Fungsi |
|---|---|---|---|
| `POST` | `/api/notifications` | `applicant` (target diri sendiri) / `admin` (target user tertentu) | Membuat notifikasi status pendaftaran |
| `GET` | `/api/notifications/user/:userId` | `applicant` (milik sendiri) / `admin` | Mengambil daftar notifikasi user |
| `PUT` | `/api/notifications/:id/read` | `applicant` (milik sendiri) / `admin` | Menandai satu notifikasi sudah dibaca (`is_read = 1`) |
| `PUT` | `/api/notifications/user/:userId/read-all` | `applicant` (milik sendiri) / `admin` | Menandai seluruh notifikasi user sudah dibaca |

---

## 3. Contoh Alur Request & Response Utama

### 3.1 Revisi Dokumen (Admin PMB → Calon Mahasiswa)

**1) Admin meminta revisi dokumen**
```http
PUT /api/documents/verify/1
Authorization: Bearer <admin_jwt>
Content-Type: application/json

{
  "verification_status": "revision",
  "notes": "Foto KTP kurang jelas, mohon unggah ulang"
}
```

Response (`200 OK`):
```json
{
  "message": "Status dokumen berhasil diperbarui",
  "data": {
    "id": 1,
    "verification_status": "revision",
    "notes": "Foto KTP kurang jelas, mohon unggah ulang"
  }
}
```

**2) Calon mahasiswa upload ulang parsial (hanya file yang direvisi)**
```http
POST /api/documents
Authorization: Bearer <applicant_jwt>
Content-Type: multipart/form-data

applicant_id=1
ktp_file=@ktp-baru.png
```

Response (`200 OK`):
```json
{
  "message": "Dokumen berhasil diupload ulang",
  "data": {
    "id": 1,
    "applicant_id": 1,
    "ktp_file": "/uploads/documents/1778309000000-123456.png",
    "diploma_file": "/uploads/documents/demo-ijazah-rina.png",
    "photo_file": "/uploads/documents/demo-foto-rina.png",
    "family_card_file": "/uploads/documents/demo-kk-rina.png",
    "verification_status": "uploaded",
    "notes": null
  }
}
```

### 3.2 Verifikasi Pembayaran (Admin PMB)

```http
PUT /api/payments/verify/1
Authorization: Bearer <admin_jwt>
Content-Type: application/json

{
  "payment_status": "paid"
}
```

Response (`200 OK`):
```json
{
  "message": "Status pembayaran berhasil diperbarui",
  "data": {
    "id": 1,
    "payment_status": "paid"
  }
}
```

### 3.3 Penetapan Hasil Seleksi (Admin PMB)

Prasyarat backend: untuk menetapkan `accepted` atau `rejected`, dokumen terbaru pendaftar harus `verified` dan pembayaran terbaru harus `paid`. Jika belum terpenuhi, API mengembalikan `400 Bad Request`.

```http
POST /api/selections
Authorization: Bearer <admin_jwt>
Content-Type: application/json

{
  "applicant_id": 1,
  "selection_result": "accepted",
  "notes": "Calon mahasiswa diterima berdasarkan kelengkapan berkas dan pembayaran"
}
```

Response (`201 Created` untuk penetapan pertama / `200 OK` untuk pembaruan):
```json
{
  "message": "Hasil seleksi berhasil disimpan",
  "data": {
    "id": 1,
    "applicant_id": 1,
    "selection_result": "accepted",
    "notes": "Calon mahasiswa diterima berdasarkan kelengkapan berkas dan pembayaran"
  }
}
```

---

## 4. Layanan Rancangan Integrasi (Belum Memiliki Endpoint)

Sesuai ruang lingkup tugas mata kuliah Arsitektur Berbasis Layanan, tiga layanan kampus berikut berada pada tahap **rancangan integrasi lanjutan** (lihat `docs/soa-architecture.md`) dan belum diimplementasikan sebagai endpoint/tabel aktif:

- **Academic Service**: sinkronisasi mahasiswa berstatus `accepted` dan pembuatan NIM.
- **Finance Service**: sinkronisasi pencatatan transaksi pembayaran terverifikasi ke modul keuangan kampus.
- **Library Service**: aktivasi keanggotaan perpustakaan bagi mahasiswa yang diterima.
