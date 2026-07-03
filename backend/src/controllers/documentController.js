const db = require("../database/db")

const getFilePath = (req, fieldName) => {
  if (req.files && req.files[fieldName] && req.files[fieldName][0]) {
    return `/uploads/documents/${req.files[fieldName][0].filename}`
  }

  return req.body[fieldName]
}

const uploadDocument = (req, res) => {
  const { applicant_id } = req.body

  const ktp_file = getFilePath(req, "ktp_file")
  const diploma_file = getFilePath(req, "diploma_file")
  const photo_file = getFilePath(req, "photo_file")
  const family_card_file = getFilePath(req, "family_card_file")

  if (
    !applicant_id ||
    !ktp_file ||
    !diploma_file ||
    !photo_file ||
    !family_card_file
  ) {
    return res.status(400).json({
      message: "Semua dokumen wajib diisi",
    })
  }

  const checkSql = `
    SELECT id
    FROM documents
    WHERE applicant_id = ?
    ORDER BY id DESC
    LIMIT 1
  `

  db.query(checkSql, [applicant_id], (checkError, checkResults) => {
    if (checkError) {
      return res.status(500).json({
        message: "Gagal mengecek data dokumen",
        error: checkError.message,
      })
    }

    if (checkResults.length > 0) {
      const documentId = checkResults[0].id

      const updateSql = `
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
      `

      db.query(
        updateSql,
        [
          ktp_file,
          diploma_file,
          photo_file,
          family_card_file,
          "uploaded",
          documentId,
        ],
        (updateError) => {
          if (updateError) {
            return res.status(500).json({
              message: "Gagal mengupload ulang dokumen",
              error: updateError.message,
            })
          }

          return res.json({
            message: "Dokumen berhasil diupload ulang",
            data: {
              id: documentId,
              applicant_id,
              ktp_file,
              diploma_file,
              photo_file,
              family_card_file,
              verification_status: "uploaded",
            },
          })
        }
      )

      return
    }

    const insertSql = `
      INSERT INTO documents (
        applicant_id,
        ktp_file,
        diploma_file,
        photo_file,
        family_card_file,
        verification_status
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `

    db.query(
      insertSql,
      [
        applicant_id,
        ktp_file,
        diploma_file,
        photo_file,
        family_card_file,
        "uploaded",
      ],
      (insertError, result) => {
        if (insertError) {
          return res.status(500).json({
            message: "Gagal menyimpan dokumen",
            error: insertError.message,
          })
        }

        res.status(201).json({
          message: "Dokumen berhasil disimpan",
          data: {
            id: result.insertId,
            applicant_id,
            ktp_file,
            diploma_file,
            photo_file,
            family_card_file,
            verification_status: "uploaded",
          },
        })
      }
    )
  })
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
        error: error.message,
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
        error: error.message,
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

  const sql = `
    UPDATE documents
    SET verification_status = ?, notes = ?
    WHERE id = ?
  `

  db.query(
    sql,
    [verification_status, notes || null, documentId],
    (error, result) => {
      if (error) {
        return res.status(500).json({
          message: "Gagal memperbarui status dokumen",
          error: error.message,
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
          id: documentId,
          verification_status,
          notes: notes || null,
        },
      })
    }
  )
}

module.exports = {
  uploadDocument,
  getDocumentByApplicant,
  getAllDocuments,
  verifyDocument,
}