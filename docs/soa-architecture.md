# Arsitektur SOA EduGate

## 1. Pendahuluan

EduGate adalah portal akademik terintegrasi untuk proses pendaftaran mahasiswa baru. Sistem ini dirancang menggunakan konsep Service-Oriented Architecture atau SOA.

Dengan pendekatan SOA, sistem EduGate dibagi menjadi beberapa service yang memiliki tanggung jawab masing-masing. Setiap service dapat berkomunikasi melalui API sehingga sistem menjadi lebih modular, mudah dikembangkan, dan mudah diintegrasikan dengan sistem lain.

---

## 2. Tujuan Arsitektur

Tujuan penerapan SOA pada EduGate adalah:

1. Memisahkan fungsi sistem menjadi service yang mandiri.
2. Memudahkan integrasi antara modul pendaftaran, akademik, keuangan, dan perpustakaan.
3. Mengurangi ketergantungan antar modul.
4. Memudahkan pengembangan sistem secara bertahap.
5. Memudahkan proses maintenance dan pengujian service.

---

## 3. Komponen Utama Sistem

Arsitektur EduGate terdiri dari beberapa komponen utama:

| Komponen | Fungsi |
|---|---|
| Frontend Web App | Antarmuka pengguna untuk calon mahasiswa dan admin |
| API Gateway / Backend Server | Penghubung antara frontend dan service |
| Auth Service | Mengelola login, register, dan role pengguna |
| Admission Service | Mengelola data formulir pendaftaran |
| Document Service | Mengelola upload dan verifikasi dokumen |
| Payment Service | Mengelola tagihan dan pembayaran |
| Selection Service | Mengelola hasil seleksi mahasiswa |
| Notification Service | Mengirim notifikasi status pendaftaran |
| Academic Service | Mengirim data mahasiswa diterima ke modul akademik |
| Finance Service | Mengirim data pembayaran ke modul keuangan |
| Library Service | Membuat akun perpustakaan mahasiswa diterima |
| Database | Menyimpan data pengguna, pendaftaran, dokumen, pembayaran, dan seleksi |

---

## 4. Diagram Arsitektur SOA

```text
+-----------------------------+
|        Frontend Web App     |
|  React EduGate Application  |
+--------------+--------------+
               |
               v
+-----------------------------+
|     API Gateway / Backend   |
|      Node.js Express API    |
+--------------+--------------+
               |
               v
+-------------------------------------------------------------+
|                        Service Layer                        |
+-------------------------------------------------------------+
| Auth Service        | Admission Service | Document Service  |
| Payment Service     | Selection Service | Notification Svc  |
| Academic Service    | Finance Service   | Library Service   |
+-------------------------------------------------------------+
               |
               v
+-----------------------------+
|          Database           |
|        MySQL Database       |
+-----------------------------+