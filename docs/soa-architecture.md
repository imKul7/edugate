# Arsitektur SOA EduGate

## 1. Pendahuluan

EduGate adalah portal akademik terintegrasi untuk proses Pendaftaran Mahasiswa Baru (PMB) yang dirancang menggunakan konsep **Service-Oriented Architecture (SOA)**.

Dengan pendekatan SOA, fungsi utama PMB dipisahkan ke dalam beberapa layanan dengan tanggung jawab masing-masing yang berkomunikasi melalui kontrak REST API. Pemisahan ini memudahkan pengembangan bertahap, pengujian, pemeliharaan, dan rencana integrasi dengan sistem kampus lainnya.

---

## 2. Tujuan Arsitektur

1. Memisahkan fungsi sistem PMB menjadi layanan yang modular dan mudah dipelihara.
2. Menyediakan kontrak REST API yang jelas antara frontend React dan backend Express.
3. Menerapkan otorisasi berbasis role (`applicant` dan `admin`) serta proteksi akses file privat.
4. Menyiapkan rancangan integrasi ke layanan akademik, keuangan, dan perpustakaan kampus.

---

## 3. Klasifikasi Komponen & Layanan Sistem

| Komponen / Layanan | Status Implementasi | Lokasi / Keterangan |
|---|---|---|
| Frontend Web App | **Aktif** | `frontend/` (React 19, Vite 8, Tailwind CSS 4, React Router 7) |
| Backend API Server | **Aktif** | `backend/src/app.js` (Node.js, Express 5, MySQL2 Pool, Multer, JWT) |
| Auth Service | **Endpoint aktif** | `/api/auth` (`authRoutes.js`, `authController.js`) |
| Program Study Service | **Endpoint aktif** | `/api/programs` (`programRoutes.js`, `programController.js`) |
| Admission Service | **Endpoint aktif** | `/api/admissions` (`admissionRoutes.js`, `admissionController.js`) |
| Document Service | **Endpoint aktif** | `/api/documents` (`documentRoutes.js`, `documentController.js`, `privateFileController.js`) |
| Payment Service | **Endpoint aktif** | `/api/payments` (`paymentRoutes.js`, `paymentController.js`, `privateFileController.js`) |
| Selection Service | **Endpoint aktif** | `/api/selections` (`selectionRoutes.js`, `selectionController.js`) |
| Notification Service | **Endpoint aktif** | `/api/notifications` (`notificationRoutes.js`, `notificationController.js`) |
| Academic Service | **Rancangan integrasi** | Konsep integrasi mahasiswa berstatus `accepted` ke sistem akademik (generate NIM) |
| Finance Service | **Rancangan integrasi** | Konsep integrasi pembayaran berstatus `paid` ke sistem keuangan kampus |
| Library Service | **Rancangan integrasi** | Konsep aktivasi akun perpustakaan untuk mahasiswa yang diterima |
| Database MySQL/MariaDB | **Aktif** | 7 tabel inti pada `backend/src/database/schema.sql` |

---

## 4. Diagram Arsitektur SOA

```mermaid
flowchart TD
    U[Calon Mahasiswa] --> FE[Frontend React + Vite]
    A[Admin PMB] --> FE

    FE --> API[Backend Express REST API /api/*]

    subgraph ActiveServices[Layanan Aktif - 7 Kelompok Route]
        S1[Auth Service]
        S2[Program Study Service]
        S3[Admission Service]
        S4[Document Service]
        S5[Payment Service]
        S6[Selection Service]
        S7[Notification Service]
    end

    API --> S1
    API --> S2
    API --> S3
    API --> S4
    API --> S5
    API --> S6
    API --> S7

    S1 --> DB[(MySQL / MariaDB)]
    S2 --> DB
    S3 --> DB
    S4 --> DB
    S5 --> DB
    S6 --> DB
    S7 --> DB

    S4 --> FS[(Private Uploads Storage)]
    S5 --> FS

    subgraph PlannedIntegration[Rancangan Integrasi Lanjutan]
        P1[Academic Service]
        P2[Finance Service]
        P3[Library Service]
    end

    S6 -. rancangan .-> P1
    S5 -. rancangan .-> P2
    S6 -. rancangan .-> P3
```

---

## 5. Prinsip SOA yang Diterapkan

- **Loose Coupling**: setiap domain memiliki router dan controller terpisah (`auth`, `program`, `admission`, `document`, `payment`, `selection`, `notification`).
- **Service Contract**: komunikasi frontend–backend mengikuti kontrak endpoint, HTTP status, dan payload JSON pada `docs/service-contract.md`.
- **Composability**: alur PMB end-to-end tersusun dari komposisi 7 layanan aktif yang terhubung melalui `user_id` dan `applicant_id`.
- **Interoperability (Rancangan)**: `Academic Service`, `Finance Service`, dan `Library Service` diposisikan sebagai titik integrasi eksternal lanjutan tanpa mengubah inti layanan PMB.
