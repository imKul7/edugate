const fs = require("fs")
const path = require("path")
const db = require("../database/db")

const { getDocumentsDir, getPaymentsDir } = require("../utils/uploadPaths")

const documentDirectory = getDocumentsDir()

const paymentDirectory = getPaymentsDir()

const documentFields = Object.freeze({
  ktp: "ktp_file",
  diploma: "diploma_file",
  photo: "photo_file",
  "family-card": "family_card_file",
})

const queryOne = (sql, values = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, values, (error, results) => {
      if (error) return reject(error)
      resolve(results[0] || null)
    })
  })

const resolvePrivateFile = (storedValue, directory) => {
  if (!storedValue) return null

  const normalized = String(storedValue).replace(/\\/g, "/")
  const filename = path.posix.basename(normalized)

  if (!filename || filename === "." || filename === "..") {
    return null
  }

  const baseDirectory = path.resolve(directory)
  const absolutePath = path.resolve(baseDirectory, filename)
  const allowedPrefix = `${baseDirectory}${path.sep}`

  if (!absolutePath.startsWith(allowedPrefix)) {
    return null
  }

  return absolutePath
}

const canReadApplicantFile = (req, ownerUserId) =>
  req.user.role === "admin" ||
  Number(req.user.id) === Number(ownerUserId)

const sendPrivateFile = (res, absolutePath) => {
  if (!absolutePath) {
    return res.status(404).json({
      message: "File tidak ditemukan",
    })
  }

  let fileStats

  try {
    fileStats = fs.statSync(absolutePath)
  } catch {
    return res.status(404).json({
      message: "File tidak ditemukan di penyimpanan server",
    })
  }

  if (!fileStats.isFile()) {
    return res.status(404).json({
      message: "File tidak valid",
    })
  }

  const safeFilename = path
    .basename(absolutePath)
    .replace(/["\r\n]/g, "")

  res.setHeader(
    "Cache-Control",
    "private, no-store, max-age=0"
  )
  res.setHeader("Pragma", "no-cache")
  res.setHeader("X-Content-Type-Options", "nosniff")
  res.setHeader(
    "Content-Disposition",
    `inline; filename="${safeFilename}"`
  )

  return res.sendFile(absolutePath, { dotfiles: "allow" })
}

const streamDocumentFile = async (req, res) => {
  try {
    const { documentId, fileType } = req.params
    const column = documentFields[fileType]

    if (!column) {
      return res.status(400).json({
        message: "Jenis dokumen tidak valid",
      })
    }

    const document = await queryOne(
      `
        SELECT
          documents.${column} AS stored_file,
          applicants.user_id
        FROM documents
        JOIN applicants
          ON documents.applicant_id = applicants.id
        WHERE documents.id = ?
        LIMIT 1
      `,
      [documentId]
    )

    if (!document) {
      return res.status(404).json({
        message: "Data dokumen tidak ditemukan",
      })
    }

    if (!canReadApplicantFile(req, document.user_id)) {
      return res.status(403).json({
        message:
          "Anda tidak memiliki izin untuk membuka dokumen ini",
      })
    }

    const absolutePath = resolvePrivateFile(
      document.stored_file,
      documentDirectory
    )

    return sendPrivateFile(res, absolutePath)
  } catch (error) {
    return res.status(500).json({
      message: "Gagal membuka dokumen",
      error: error.message,
    })
  }
}

const streamPaymentProof = async (req, res) => {
  try {
    const { paymentId } = req.params

    const payment = await queryOne(
      `
        SELECT
          payments.payment_proof AS stored_file,
          applicants.user_id
        FROM payments
        JOIN applicants
          ON payments.applicant_id = applicants.id
        WHERE payments.id = ?
        LIMIT 1
      `,
      [paymentId]
    )

    if (!payment) {
      return res.status(404).json({
        message: "Data pembayaran tidak ditemukan",
      })
    }

    if (!canReadApplicantFile(req, payment.user_id)) {
      return res.status(403).json({
        message:
          "Anda tidak memiliki izin untuk membuka bukti pembayaran ini",
      })
    }

    const absolutePath = resolvePrivateFile(
      payment.stored_file,
      paymentDirectory
    )

    return sendPrivateFile(res, absolutePath)
  } catch (error) {
    return res.status(500).json({
      message: "Gagal membuka bukti pembayaran",
      error: error.message,
    })
  }
}

module.exports = {
  streamDocumentFile,
  streamPaymentProof,
}
