const path = require("path")
const express = require("express")
const cors = require("cors")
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

app.use(cors())
app.use(express.json())
app.use("/uploads", express.static(path.join(__dirname, "../uploads")))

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
      return res.status(500).json({
        message: "Database gagal terhubung",
        error: error.message,
      })
    }

    res.json({
      message: "Database berhasil terhubung",
      result: results[0].result,
    })
  })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})