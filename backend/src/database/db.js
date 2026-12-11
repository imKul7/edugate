const mysql = require("mysql2")
require("dotenv").config()

const db = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

db.getConnection((error, connection) => {
  if (error) {
    console.error("Koneksi database gagal:", error.message)
    return
  }

  console.log(
    `Koneksi database berhasil (${process.env.DB_HOST || "127.0.0.1"}:${Number(
      process.env.DB_PORT || 3306
    )}/${process.env.DB_NAME})`
  )
  connection.release()
})

module.exports = db
