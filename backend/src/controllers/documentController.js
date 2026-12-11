const fs = require("fs")
const path = require("path")
const db = require("../database/db")
const { getDocumentsDir } = require("../utils/uploadPaths")

const getUploadedFilePath = (req, fieldName) => {
  if (req.files && req.files[fieldName] && req.files[fieldName][0]) {
    return `/uploads/documents/${req.files[fieldName][0].filename}`
  }

  return null
}

const cleanupUploadedFiles = (req) => {
  if (!req.files) return
  for (const fieldFiles of Object.values(req.files)) {
    for (const file of fieldFiles) {
      if (file?.path && fs.existsSync(file.path)) {
        fs.unlink(file.path, () => {})
      }
    }
  }
}

const safeDeleteOldFile = (storedPath, newPath) => {
  if (!storedPath || storedPath === newPath) return
  const filename = path.posix.basename(String(storedPath).replace(/\\/g, "/"))
  if (!filename || filename === "." || filename === "..") return
  const fullPath = path.resolve(getDocumentsDir(), filename)
  if (fullPath.startsWith(`${path.resolve(getDocumentsDir())}${path.sep}`)) {
    fs.unlink(fullPath, () => {})
  }
}

const uploadDocument = async (req, res) => {
  const applicant_id = Number(req.body.applicant_id)

  const newKtp = getUploadedFilePath(req, "ktp_file")
  const newDiploma = getUploadedFilePath(req, "diploma_file")
  const newPhoto = getUploadedFilePath(req, "photo_file")
  const newFamilyCard = getUploadedFilePath(req, "family_card_file")

  if (!applicant_id) {
    cleanupUploadedFiles(req)
    return res.status(400).json({
      message: "Applicant ID wajib diisi",
    })
  }

  try {
    const pool = db.promise()
    const [existingRows] = await pool.query(
      `
        SELECT id, ktp_file, diploma_file, photo_file, family_card_file, verification_status
        FROM documents
        WHERE applicant_id = ?
        ORDER BY id DESC
        LIMIT 1
      `,
      [applicant_id]
    )

    if (existingRows.length > 0) {
      const existing = existingRows[0]

      if (!newKtp && !newDiploma && !newPhoto && !newFamilyCard) {
        return res.status(400).json({
          message: "Pilih minimal satu file dokumen untuk diupload ulang",
        })
      }

      const ktp_file = newKtp || existing.ktp_file
      const diploma_file = newDiploma || existing.diploma_file
      const photo_file = newPhoto || existing.photo_file
      const family_card_file = newFamilyCard || existing.family_card_file

      await pool.query(
        `
          UPDATE documents
          SET
            ktp_file = ?,
            diploma_file = ?,
            photo_file = ?,
            family_card_file = ?,
            verification_status = ?,
            notes = NULL,
            uploaded_at = NOW()
          WHERE id = ?
        `,
        [
          ktp_file,
          diploma_file,
          photo_file,
          family_card_file,
          "uploaded",
          existing.id,
        ]
      )

      if (newKtp) safeDeleteOldFile(existing.ktp_file, ktp_file)
      if (newDiploma) safeDeleteOldFile(existing.diploma_file, diploma_file)
      if (newPhoto) safeDeleteOldFile(existing.photo_file, photo_file)
      if (newFamilyCard)
        safeDeleteOldFile(existing.family_card_file, family_card_file)

      return res.json({
        message: "Dokumen berhasil diupload ulang",
        data: {
          id: existing.id,
          applicant_id,
          ktp_file,
          diploma_file,
          photo_file,
          family_card_file,
          verification_status: "uploaded",
          notes: null,
        },
      })
    }

    if (!newKtp || !newDiploma || !newPhoto || !newFamilyCard) {
      cleanupUploadedFiles(req)
      return res.status(400).json({
        message: "Semua dokumen (KTP, Ijazah, Pas Foto, dan Kartu Keluarga) wajib diupload",
      })
    }

    const [insertResult] = await pool.query(
      `
        INSERT INTO documents (
          applicant_id,
          ktp_file,
          diploma_file,
          photo_file,
          family_card_file,
          verification_status
        )
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        applicant_id,
        newKtp,
        newDiploma,
        newPhoto,
        newFamilyCard,
        "uploaded",
      ]
    )

    await pool.query(
      `
        UPDATE applicants
        SET status = 'document_uploaded'
        WHERE id = ? AND status = 'form_completed'
      `,
      [applicant_id]
    )

    return res.status(201).json({
      message: "Dokumen berhasil disimpan",
      data: {
        id: insertResult.insertId,
        applicant_id,
        ktp_file: newKtp,
        diploma_file: newDiploma,
        photo_file: newPhoto,
        family_card_file: newFamilyCard,
        verification_status: "uploaded",
        notes: null,
      },
    })
  } catch (error) {
    cleanupUploadedFiles(req)
    console.error("uploadDocument error:", error.message)
    return res.status(500).json({
      message: "Gagal menyimpan dokumen",
    })
  }
}

const getDocumentByApplicant = (req, res) => {
  const { applicantId } = req.params

  const sql = `
    SELECT *
    FROM documents
    WHERE applicant_id = ?
    ORDER BY id DESC
    LIMIT 1
  `

  db.query(sql, [applicantId], (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data dokumen",
      })
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Data dokumen belum ditemukan",
      })
    }

    res.json({
      message: "Data dokumen berhasil diambil",
      data: results[0],
    })
  })
}

const getAllDocuments = (req, res) => {
  const sql = `
    SELECT
      documents.id,
      documents.applicant_id,
      documents.ktp_file,
      documents.diploma_file,
      documents.photo_file,
      documents.family_card_file,
      documents.verification_status,
      documents.notes,
      documents.uploaded_at,
      applicants.user_id,
      applicants.full_name,
      applicants.registration_number,
      program_studies.name AS program_study_name
    FROM documents
    JOIN applicants
      ON documents.applicant_id = applicants.id
    JOIN program_studies
      ON applicants.program_study_id = program_studies.id
    ORDER BY documents.id DESC
  `

  db.query(sql, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data dokumen",
      })
    }

    res.json({
      message: "Data dokumen berhasil diambil",
      data: results,
    })
  })
}

const verifyDocument = (req, res) => {
  const { documentId } = req.params
  const { verification_status, notes } = req.body

  if (!verification_status) {
    return res.status(400).json({
      message: "Status verifikasi wajib diisi",
    })
  }

  if (!["verified", "revision", "uploaded"].includes(verification_status)) {
    return res.status(400).json({
      message: "Status verifikasi tidak valid",
    })
  }

  const trimmedNotes = notes ? String(notes).trim() : null

  const sql = `
    UPDATE documents
    SET verification_status = ?, notes = ?
    WHERE id = ?
  `

  db.query(sql, [verification_status, trimmedNotes, documentId], (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal memperbarui status dokumen",
      })
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Dokumen tidak ditemukan",
      })
    }

    res.json({
      message: "Status dokumen berhasil diperbarui",
      data: {
        id: Number(documentId),
        verification_status,
        notes: trimmedNotes,
      },
    })
  })
}

module.exports = {
  uploadDocument,
  getDocumentByApplicant,
  getAllDocuments,
  verifyDocument,
}
