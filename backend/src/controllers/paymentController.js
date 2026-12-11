const fs = require("fs")
const path = require("path")
const db = require("../database/db")
const { getPaymentsDir } = require("../utils/uploadPaths")

const getPaymentProofPath = (req) => {
  if (req.file) {
    return `/uploads/payments/${req.file.filename}`
  }

  return req.body.payment_proof || null
}

const cleanupUploadedFile = (req) => {
  if (req.file?.path && fs.existsSync(req.file.path)) {
    fs.unlink(req.file.path, () => {})
  }
}

const safeDeleteOldProof = (storedPath, newPath) => {
  if (!storedPath || storedPath === newPath) return
  const filename = path.posix.basename(String(storedPath).replace(/\\/g, "/"))
  if (!filename || filename === "." || filename === "..") return
  const fullPath = path.resolve(getPaymentsDir(), filename)
  if (fullPath.startsWith(`${path.resolve(getPaymentsDir())}${path.sep}`)) {
    fs.unlink(fullPath, () => {})
  }
}

const createPayment = async (req, res) => {
  const applicant_id = Number(req.body.applicant_id)
  const amount = Number(req.body.amount)
  const payment_proof = getPaymentProofPath(req)

  if (!applicant_id || !Number.isFinite(amount) || amount <= 0 || !payment_proof) {
    cleanupUploadedFile(req)
    return res.status(400).json({
      message: "Data pembayaran dan bukti transfer wajib diisi dengan benar",
    })
  }

  try {
    const pool = db.promise()
    const [existingRows] = await pool.query(
      `
        SELECT id, invoice_number, payment_proof, payment_status
        FROM payments
        WHERE applicant_id = ?
        ORDER BY id DESC
        LIMIT 1
      `,
      [applicant_id]
    )

    if (existingRows.length > 0) {
      const existing = existingRows[0]

      if (existing.payment_status === "paid") {
        cleanupUploadedFile(req)
        return res.status(409).json({
          message: "Pembayaran untuk pendaftar ini sudah terverifikasi",
        })
      }

      if (existing.payment_status === "waiting_verification") {
        cleanupUploadedFile(req)
        return res.status(409).json({
          message: "Bukti pembayaran sudah dikirim dan sedang menunggu verifikasi admin",
        })
      }

      await pool.query(
        `
          UPDATE payments
          SET
            amount = ?,
            payment_proof = ?,
            payment_status = 'waiting_verification',
            paid_at = NOW()
          WHERE id = ?
        `,
        [amount, payment_proof, existing.id]
      )

      safeDeleteOldProof(existing.payment_proof, payment_proof)

      return res.json({
        message: "Bukti pembayaran berhasil dikirim ulang",
        data: {
          id: existing.id,
          applicant_id,
          invoice_number: existing.invoice_number,
          amount,
          payment_proof,
          payment_status: "waiting_verification",
        },
      })
    }

    const invoiceNumber = `INV-EDU-${new Date().getFullYear()}-${Date.now()}`

    const [result] = await pool.query(
      `
        INSERT INTO payments (
          applicant_id,
          invoice_number,
          amount,
          payment_proof,
          payment_status,
          paid_at
        )
        VALUES (?, ?, ?, ?, ?, NOW())
      `,
      [
        applicant_id,
        invoiceNumber,
        amount,
        payment_proof,
        "waiting_verification",
      ]
    )

    await pool.query(
      `
        UPDATE applicants
        SET status = 'payment_submitted'
        WHERE id = ? AND status IN ('form_completed', 'document_uploaded')
      `,
      [applicant_id]
    )

    return res.status(201).json({
      message: "Bukti pembayaran berhasil dikirim",
      data: {
        id: result.insertId,
        applicant_id,
        invoice_number: invoiceNumber,
        amount,
        payment_proof,
        payment_status: "waiting_verification",
      },
    })
  } catch (error) {
    cleanupUploadedFile(req)
    console.error("createPayment error:", error.message)
    return res.status(500).json({
      message: "Gagal menyimpan pembayaran",
    })
  }
}

const getPaymentByApplicant = (req, res) => {
  const { applicantId } = req.params

  const sql = `
    SELECT *
    FROM payments
    WHERE applicant_id = ?
    ORDER BY id DESC
    LIMIT 1
  `

  db.query(sql, [applicantId], (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data pembayaran",
      })
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Data pembayaran belum ditemukan",
      })
    }

    res.json({
      message: "Data pembayaran berhasil diambil",
      data: results[0],
    })
  })
}

const getAllPayments = (req, res) => {
  const sql = `
    SELECT
      payments.id,
      payments.applicant_id,
      payments.invoice_number,
      payments.amount,
      payments.payment_proof,
      payments.payment_status,
      payments.paid_at,
      applicants.user_id,
      applicants.full_name,
      applicants.registration_number,
      program_studies.name AS program_study_name
    FROM payments
    JOIN applicants
      ON payments.applicant_id = applicants.id
    JOIN program_studies
      ON applicants.program_study_id = program_studies.id
    ORDER BY payments.id DESC
  `

  db.query(sql, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data pembayaran",
      })
    }

    res.json({
      message: "Data pembayaran berhasil diambil",
      data: results,
    })
  })
}

const verifyPayment = (req, res) => {
  const { paymentId } = req.params
  const { payment_status } = req.body

  if (!payment_status) {
    return res.status(400).json({
      message: "Status pembayaran wajib diisi",
    })
  }

  if (
    !["paid", "rejected", "waiting_verification", "unpaid"].includes(
      payment_status
    )
  ) {
    return res.status(400).json({
      message: "Status pembayaran tidak valid",
    })
  }

  const sql = `
    UPDATE payments
    SET payment_status = ?
    WHERE id = ?
  `

  db.query(sql, [payment_status, paymentId], (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal memperbarui status pembayaran",
      })
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Pembayaran tidak ditemukan",
      })
    }

    res.json({
      message: "Status pembayaran berhasil diperbarui",
      data: {
        id: Number(paymentId),
        payment_status,
      },
    })
  })
}

module.exports = {
  createPayment,
  getPaymentByApplicant,
  getAllPayments,
  verifyPayment,
}
