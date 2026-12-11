const db = require("../database/db")

const createSelectionResult = async (req, res) => {
  const applicant_id = Number(req.body.applicant_id)
  const { selection_result, notes } = req.body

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

  const connection = await db.promise().getConnection()

  try {
    await connection.beginTransaction()

    const [applicantRows] = await connection.query(
      "SELECT id FROM applicants WHERE id = ? LIMIT 1",
      [applicant_id]
    )

    if (applicantRows.length === 0) {
      await connection.rollback()
      return res.status(404).json({
        message: "Data pendaftar tidak ditemukan",
      })
    }

    if (selection_result === "accepted" || selection_result === "rejected") {
      const [docRows] = await connection.query(
        "SELECT verification_status FROM documents WHERE applicant_id = ? ORDER BY id DESC LIMIT 1",
        [applicant_id]
      )
      const [payRows] = await connection.query(
        "SELECT payment_status FROM payments WHERE applicant_id = ? ORDER BY id DESC LIMIT 1",
        [applicant_id]
      )

      const isDocVerified = docRows[0]?.verification_status === "verified"
      const isPayPaid = payRows[0]?.payment_status === "paid"

      if (!isDocVerified || !isPayPaid) {
        await connection.rollback()
        return res.status(400).json({
          message:
            "Hasil seleksi hanya dapat ditetapkan setelah dokumen terverifikasi dan pembayaran diterima",
        })
      }
    }

    const trimmedNotes = notes ? String(notes).trim() : null

    const [existingRows] = await connection.query(
      "SELECT id FROM selections WHERE applicant_id = ? ORDER BY id DESC LIMIT 1",
      [applicant_id]
    )

    let selectionId

    if (existingRows.length > 0) {
      selectionId = existingRows[0].id
      await connection.query(
        `
          UPDATE selections
          SET selection_result = ?, notes = ?, selected_at = NOW()
          WHERE id = ?
        `,
        [selection_result, trimmedNotes, selectionId]
      )
    } else {
      const [insertResult] = await connection.query(
        `
          INSERT INTO selections (
            applicant_id,
            selection_result,
            notes,
            selected_at
          )
          VALUES (?, ?, ?, NOW())
        `,
        [applicant_id, selection_result, trimmedNotes]
      )
      selectionId = insertResult.insertId
    }

    if (selection_result === "accepted" || selection_result === "rejected") {
      await connection.query(
        "UPDATE applicants SET status = ? WHERE id = ?",
        [selection_result, applicant_id]
      )
    }

    await connection.commit()

    return res.status(existingRows.length > 0 ? 200 : 201).json({
      message: "Hasil seleksi berhasil disimpan",
      data: {
        id: selectionId,
        applicant_id,
        selection_result,
        notes: trimmedNotes,
      },
    })
  } catch (error) {
    await connection.rollback()
    console.error("createSelectionResult error:", error.message)
    return res.status(500).json({
      message: "Gagal menyimpan hasil seleksi",
    })
  } finally {
    connection.release()
  }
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
