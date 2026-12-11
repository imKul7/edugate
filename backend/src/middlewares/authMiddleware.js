const fs = require("fs")
const jwt = require("jsonwebtoken")
const db = require("../database/db")

const cleanupRequestUploads = (req) => {
  if (req.file?.path && fs.existsSync(req.file.path)) {
    fs.unlink(req.file.path, () => {})
  }
  if (req.files) {
    for (const fieldFiles of Object.values(req.files)) {
      for (const file of fieldFiles) {
        if (file?.path && fs.existsSync(file.path)) {
          fs.unlink(file.path, () => {})
        }
      }
    }
  }
}

const queryOne = (sql, values = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, values, (error, results) => {
      if (error) return reject(error)
      resolve(results[0] || null)
    })
  })

const authenticateToken = (req, res, next) => {
  const authorization = req.headers.authorization || ""
  const [scheme, token] = authorization.split(" ")

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      message: "Token autentikasi tidak ditemukan",
    })
  }

  jwt.verify(
    token,
    process.env.JWT_SECRET || "edugate_secret_key",
    (error, payload) => {
      if (error) {
        return res.status(401).json({
          message: "Token tidak valid atau sudah kedaluwarsa",
        })
      }

      req.user = {
        id: Number(payload.id),
        email: payload.email,
        role: payload.role,
      }

      next()
    }
  )
}

const authorizeRoles = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return res.status(403).json({
      message: "Anda tidak memiliki izin untuk mengakses fitur ini",
    })
  }

  next()
}

const authorizeSelfParam = (paramName = "userId") => (
  req,
  res,
  next
) => {
  if (req.user.role === "admin") {
    return next()
  }

  if (Number(req.params[paramName]) !== Number(req.user.id)) {
    return res.status(403).json({
      message: "Anda hanya dapat mengakses data milik akun sendiri",
    })
  }

  next()
}

const setAuthenticatedUserId = (req, res, next) => {
  req.body.user_id = req.user.id
  next()
}

const authorizeApplicantOwner = (source, fieldName) => async (
  req,
  res,
  next
) => {
  try {
    if (req.user.role === "admin") {
      return next()
    }

    const applicantId =
      source === "params"
        ? req.params[fieldName]
        : req.body[fieldName]

    if (!applicantId) {
      cleanupRequestUploads(req)
      return res.status(400).json({
        message: "Applicant ID wajib diisi",
      })
    }

    const applicant = await queryOne(
      "SELECT id, user_id FROM applicants WHERE id = ? LIMIT 1",
      [applicantId]
    )

    if (!applicant) {
      cleanupRequestUploads(req)
      return res.status(404).json({
        message: "Data pendaftar tidak ditemukan",
      })
    }

    if (Number(applicant.user_id) !== Number(req.user.id)) {
      cleanupRequestUploads(req)
      return res.status(403).json({
        message: "Anda tidak memiliki izin untuk mengakses data pendaftar ini",
      })
    }

    next()
  } catch (error) {
    res.status(500).json({
      message: "Gagal memeriksa kepemilikan data pendaftar",
      error: error.message,
    })
  }
}

const authorizeApplicantParam = (paramName = "applicantId") =>
  authorizeApplicantOwner("params", paramName)

const authorizeApplicantBody = (fieldName = "applicant_id") =>
  authorizeApplicantOwner("body", fieldName)

const authorizeNotificationParam = (paramName = "id") => async (
  req,
  res,
  next
) => {
  try {
    if (req.user.role === "admin") {
      return next()
    }

    const notification = await queryOne(
      "SELECT id, user_id FROM notifications WHERE id = ? LIMIT 1",
      [req.params[paramName]]
    )

    if (!notification) {
      return res.status(404).json({
        message: "Notifikasi tidak ditemukan",
      })
    }

    if (Number(notification.user_id) !== Number(req.user.id)) {
      return res.status(403).json({
        message: "Anda tidak memiliki izin untuk mengubah notifikasi ini",
      })
    }

    next()
  } catch (error) {
    res.status(500).json({
      message: "Gagal memeriksa kepemilikan notifikasi",
      error: error.message,
    })
  }
}

const setNotificationTarget = (req, res, next) => {
  if (req.user.role !== "admin") {
    req.body.user_id = req.user.id
  }

  if (!req.body.user_id) {
    return res.status(400).json({
      message: "User ID tujuan notifikasi wajib diisi",
    })
  }

  next()
}

module.exports = {
  authenticateToken,
  authorizeRoles,
  authorizeSelfParam,
  setAuthenticatedUserId,
  authorizeApplicantParam,
  authorizeApplicantBody,
  authorizeNotificationParam,
  setNotificationTarget,
}
