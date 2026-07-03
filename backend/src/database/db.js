const mysql = require("mysql2")
require("dotenv").config()

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
})

db.connect((error) => {
  if (error) {
    console.error("Koneksi database gagal:", error.message)
    return
  }

  console.log("Koneksi database berhasil")
})

module.exports = db