const express = require("express")
const cors = require("cors")
const multer = require("multer")
require("dotenv").config()

const db = require("./database/db")
const authRoutes = require("./routes/authRoutes")
const programRoutes = require("./routes/programRoutes")
const admissionRoutes = require("./routes/admissionRoutes")
const documentRoutes = require("./routes/documentRoutes")
const paymentRoutes = require("./routes/paymentRoutes")
const selectionRoutes = require("./routes/selectionRoutes")
const notificationRoutes = require("./routes/notificationRoutes")

const app = express()

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0) {
        return callback(null, true)
      }

      if (
        allowedOrigins.includes(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
      ) {
        return callback(null, true)
      }

      return callback(new Error("Origin tidak diizinkan oleh kebijakan CORS"))
    },
  })
)

app.use(express.json())
app.use("/api/auth", authRoutes)
app.use("/api/programs", programRoutes)
app.use("/api/admissions", admissionRoutes)
app.use("/api/documents", documentRoutes)
app.use("/api/payments", paymentRoutes)
app.use("/api/selections", selectionRoutes)
app.use("/api/notifications", notificationRoutes)

app.get("/", (req, res) => {
  res.json({
    message: "EduGate Backend API berjalan",
  })
})

app.get("/api/test-db", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (error, results) => {
    if (error) {
      console.error("Healthcheck DB gagal:", error.message)
      return res.status(500).json({
        message: "Database gagal terhubung",
        ...(process.env.NODE_ENV !== "production"
          ? { detail: error.message }
          : {}),
      })
    }

    res.json({
      message: "Database berhasil terhubung",
      result: results[0].result,
    })
  })
})

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error)
  }

  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message: "Ukuran file maksimal 5 MB",
      })
    }

    return res.status(400).json({
      message: error.message || "Gagal mengunggah file",
    })
  }

  if (error && error.message) {
    const status =
      error.statusCode ||
      (error.message.includes("Format file") ||
      error.message.includes("CORS")
        ? 400
        : 500)

    return res.status(status).json({
      message: error.message,
    })
  }

  return res.status(500).json({
    message: "Terjadi kesalahan pada server",
  })
})

const PORT = process.env.PORT || 5000

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`)
  })
}

module.exports = app
