# Desain Database EduGate

## 1. Pendahuluan

Database EduGate menyimpan data akun pengguna, program studi, formulir pendaftaran, dokumen persyaratan, pembayaran, hasil seleksi, serta notifikasi calon mahasiswa baru. Sumber skema SQL yang dapat diimpor ulang tersedia di `backend/src/database/schema.sql`.

- **Engine**: InnoDB (`utf8mb4` / `utf8mb4_unicode_ci`)
- **Nama Database Default**: `edugate_db` (atau `edugate_demo` / `edugate_test` untuk pemisahan lokal)

---

## 2. Diagram Relasi Entitas (ERD)

```mermaid
erDiagram
    users ||--o{ applicants : "mendaftar"
    users ||--o{ notifications : "menerima"
    program_studies ||--o{ applicants : "dipilih oleh"
    applicants ||--o{ documents : "mengunggah"
    applicants ||--o{ payments : "membayar"
    applicants ||--o{ selections : "memiliki hasil"

    users {
        int id PK
        varchar name
        varchar email UK
        varchar password
        enum role
        timestamp created_at
    }

    program_studies {
        int id PK
        varchar name
        varchar faculty
        varchar degree
        timestamp created_at
    }

    applicants {
        int id PK
        int user_id FK
        varchar registration_number UK
        varchar full_name
        varchar nik
        varchar birth_place
        date birth_date
        varchar gender
        varchar phone
        varchar school_origin
        text address
        int program_study_id FK
        varchar status
        timestamp created_at
    }

    documents {
        int id PK
        int applicant_id FK
        varchar ktp_file
        varchar diploma_file
        varchar photo_file
        varchar family_card_file
        enum verification_status
        text notes
        timestamp uploaded_at
    }

    payments {
        int id PK
        int applicant_id FK
        varchar invoice_number UK
        decimal amount
        varchar payment_proof
        enum payment_status
        timestamp paid_at
    }

    selections {
        int id PK
        int applicant_id FK
        enum selection_result
        text notes
        timestamp selected_at
    }

    notifications {
        int id PK
        int user_id FK
        varchar title
        text message
        varchar type
        tinyint is_read
        timestamp created_at
    }
```

---

## 3. Struktur Tujuh Tabel Aktif

### 3.1 `users`
Menyimpan akun login calon mahasiswa dan Admin PMB.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Unique**: `email` (`VARCHAR(150) NOT NULL UNIQUE`)
- **Kolom penting**: `name`, `password` (hash bcrypt), `role` (`ENUM('applicant','admin') DEFAULT 'applicant'`), `created_at`

### 3.2 `program_studies`
Menyimpan daftar program studi yang tersedia pada formulir pendaftaran.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Kolom penting**: `name`, `faculty`, `degree` (`DEFAULT 'S1'`), `created_at`
- **Seed awal di `schema.sql`**: Teknik Informatika, Sistem Informasi, Manajemen, Akuntansi.

### 3.3 `applicants`
Menyimpan biodata formulir pendaftaran dan status proses pendaftar.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Unique**: `registration_number` (`VARCHAR(50) NOT NULL UNIQUE`, format `EDU-YYYY-XXXX`)
- **Foreign Keys**:
  - `user_id` → `users(id)` (`ON DELETE CASCADE`, index `idx_applicants_user_id`)
  - `program_study_id` → `program_studies(id)` (index `idx_applicants_program_study_id`)
- **Status aplikasi (`status`)**: `form_completed` → `document_uploaded` → `payment_submitted` → `accepted` / `rejected`.

### 3.4 `documents`
Menyimpan path relatif file dokumen persyaratan dan status verifikasi admin.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Foreign Key**: `applicant_id` → `applicants(id)` (`ON DELETE CASCADE`, index `idx_documents_applicant_id`)
- **Kolom file**: `ktp_file`, `diploma_file`, `photo_file`, `family_card_file` (path `/uploads/documents/<filename>`)
- **Status & catatan**: `verification_status` (`ENUM('uploaded','verified','revision') DEFAULT 'uploaded'`), `notes` (`TEXT NULL`), `uploaded_at`

### 3.5 `payments`
Menyimpan invoice, nominal, bukti transfer, dan status verifikasi pembayaran.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Unique**: `invoice_number` (`VARCHAR(100) NOT NULL UNIQUE`, format `INV-EDU-YYYY-...`)
- **Foreign Key**: `applicant_id` → `applicants(id)` (`ON DELETE CASCADE`, index `idx_payments_applicant_id`)
- **Kolom penting**: `amount` (`DECIMAL(12,2)`), `payment_proof` (`/uploads/payments/<filename>`), `payment_status` (`ENUM('unpaid','waiting_verification','paid','rejected') DEFAULT 'waiting_verification'`), `paid_at`

### 3.6 `selections`
Menyimpan keputusan akhir seleksi dari Admin PMB.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Foreign Key**: `applicant_id` → `applicants(id)` (`ON DELETE CASCADE`, index `idx_selections_applicant_id`)
- **Kolom penting**: `selection_result` (`ENUM('process','accepted','rejected') DEFAULT 'process'`), `notes`, `selected_at`

### 3.7 `notifications`
Menyimpan riwayat notifikasi status pendaftaran untuk setiap akun.
- **PK**: `id` (`INT AUTO_INCREMENT`)
- **Foreign Key**: `user_id` → `users(id)` (`ON DELETE CASCADE`, index `idx_notifications_user_id`)
- **Kolom penting**: `title`, `message`, `type` (`info`, `success`, `warning`, `danger`), `is_read` (`TINYINT(1) DEFAULT 0`), `created_at`

---

## 4. Keterhubungan Alur Satu Pendaftar

1. Calon mahasiswa membuat akun di tabel **`users`** (`role = 'applicant'`).
2. Saat mengirim formulir pendaftaran, sistem membuat 1 record di **`applicants`** yang terhubung ke `users.id` dan `program_studies.id` dengan `registration_number` unik.
3. Upload dokumen menyimpan 1 record di **`documents`** yang merujuk ke `applicants.id`. Saat revisi, record yang sama diperbarui (`UPDATE`) dengan file pengganti dan `verification_status = 'uploaded'`.
4. Upload bukti pembayaran menyimpan 1 record di **`payments`** yang merujuk ke `applicants.id` dengan `invoice_number` unik.
5. Setelah `documents.verification_status = 'verified'` dan `payments.payment_status = 'paid'`, Admin PMB menetapkan hasil di **`selections`** (`applicant_id`), yang secara transaksional juga menyinkronkan **`applicants.status`** menjadi `accepted` atau `rejected`.
6. Setiap peristiwa penting (kirim form, upload dokumen, revisi/verifikasi dokumen, verifikasi pembayaran, pengumuman seleksi) mencatat entri baru pada **`notifications`** berdasarkan `users.id` pendaftar.
