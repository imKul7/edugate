const db = require("../database/db")

const getPaymentProofPath = (req) => {
  if (req.file) {
    return `/uploads/payments/${req.file.filename}`
  }

  return req.body.payment_proof
}

const createPayment = (req, res) => {
  const { applicant_id, amount } = req.body
  const payment_proof = getPaymentProofPath(req)

  if (!applicant_id || !amount || !payment_proof) {
    return res.status(400).json({
      message: "Data pembayaran wajib diisi",
    })
  }

  const invoiceNumber = `INV-EDU-${new Date().getFullYear()}-${Date.now()}`

  const sql = `
    INSERT INTO payments (
      applicant_id,
      invoice_number,
      amount,
      payment_proof,
      payment_status,
      paid_at
    )
    VALUES (?, ?, ?, ?, ?, NOW())
  `

  db.query(
    sql,
    [
      applicant_id,
      invoiceNumber,
      amount,
      payment_proof,
      "waiting_verification",
    ],
    (error, result) => {
      if (error) {
        return res.status(500).json({
          message: "Gagal menyimpan pembayaran",
          error: error.message,
        })
      }

      res.status(201).json({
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
    }
  )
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
        error: error.message,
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
        error: error.message,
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
        error: error.message,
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
        id: paymentId,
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