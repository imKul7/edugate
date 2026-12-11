-- EduGate Database Schema (MySQL / MariaDB)
-- Import ke database target (mis. edugate_db atau edugate_audit_test):
--   CREATE DATABASE IF NOT EXISTS edugate_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
--   USE edugate_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('applicant', 'admin') NOT NULL DEFAULT 'applicant',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS program_studies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  faculty VARCHAR(150) NOT NULL,
  degree VARCHAR(50) NOT NULL DEFAULT 'S1',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS applicants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  registration_number VARCHAR(50) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  nik VARCHAR(30) NOT NULL,
  birth_place VARCHAR(100) NOT NULL,
  birth_date DATE NOT NULL,
  gender VARCHAR(30) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  school_origin VARCHAR(150) NOT NULL,
  address TEXT NOT NULL,
  program_study_id INT NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'form_completed',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_applicants_user_id (user_id),
  INDEX idx_applicants_program_study_id (program_study_id),
  CONSTRAINT fk_applicants_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_applicants_program FOREIGN KEY (program_study_id) REFERENCES program_studies(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  applicant_id INT NOT NULL,
  ktp_file VARCHAR(255) NOT NULL,
  diploma_file VARCHAR(255) NOT NULL,
  photo_file VARCHAR(255) NOT NULL,
  family_card_file VARCHAR(255) NOT NULL,
  verification_status ENUM('uploaded', 'verified', 'revision') NOT NULL DEFAULT 'uploaded',
  notes TEXT NULL,
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_documents_applicant_id (applicant_id),
  CONSTRAINT fk_documents_applicant FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  applicant_id INT NOT NULL,
  invoice_number VARCHAR(100) NOT NULL UNIQUE,
  amount DECIMAL(12, 2) NOT NULL,
  payment_proof VARCHAR(255) NOT NULL,
  payment_status ENUM('unpaid', 'waiting_verification', 'paid', 'rejected') NOT NULL DEFAULT 'waiting_verification',
  paid_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_payments_applicant_id (applicant_id),
  CONSTRAINT fk_payments_applicant FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS selections (
  id INT AUTO_INCREMENT PRIMARY KEY,
  applicant_id INT NOT NULL,
  selection_result ENUM('process', 'accepted', 'rejected') NOT NULL DEFAULT 'process',
  notes TEXT NULL,
  selected_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_selections_applicant_id (applicant_id),
  CONSTRAINT fk_selections_applicant FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(30) NOT NULL DEFAULT 'info',
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_notifications_user_id (user_id),
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed awal program studi (hanya jika tabel masih kosong)
INSERT INTO program_studies (name, faculty, degree)
SELECT * FROM (
  SELECT 'Teknik Informatika' AS name, 'Fakultas Ilmu Komputer' AS faculty, 'S1' AS degree
  UNION ALL
  SELECT 'Sistem Informasi', 'Fakultas Ilmu Komputer', 'S1'
  UNION ALL
  SELECT 'Manajemen', 'Fakultas Ekonomi & Bisnis', 'S1'
  UNION ALL
  SELECT 'Akuntansi', 'Fakultas Ekonomi & Bisnis', 'S1'
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM program_studies LIMIT 1);
