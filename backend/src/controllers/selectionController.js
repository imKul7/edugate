const db = require("../database/db")

const createSelectionResult = (req, res) => {
  const { applicant_id, selection_result, notes } = req.body

  if (!applicant_id || !selection_result) {
    return res.status(400).json({
      message: "Applicant ID dan hasil seleksi wajib diisi",
    })
  }

  if (!["accepted", "rejected", "process"].includes(selection_result)) {
    return res.status(400).json({
      message: "Hasil seleksi tidak valid",
    })
  }

  const sql = `
    INSERT INTO selections (
      applicant_id,
      selection_result,
      notes,
      selected_at
    )
    VALUES (?, ?, ?, NOW())
  `

  db.query(
    sql,
    [applicant_id, selection_result, notes || null],
    (error, result) => {
      if (error) {
        return res.status(500).json({
          message: "Gagal menyimpan hasil seleksi",
          error: error.message,
        })
      }

      res.status(201).json({
        message: "Hasil seleksi berhasil disimpan",
        data: {
          id: result.insertId,
          applicant_id,
          selection_result,
          notes: notes || null,
        },
      })
    }
  )
}

const getSelectionByApplicant = (req, res) => {
  const { applicantId } = req.params

  const sql = `
    SELECT * FROM selections
    WHERE applicant_id = ?
    ORDER BY id DESC
    LIMIT 1
  `

  db.query(sql, [applicantId], (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil hasil seleksi",
        error: error.message,
      })
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Hasil seleksi belum tersedia",
      })
    }

    res.json({
      message: "Hasil seleksi berhasil diambil",
      data: results[0],
    })
  })
}

module.exports = {
  createSelectionResult,
  getSelectionByApplicant,
}