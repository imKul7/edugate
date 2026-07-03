const db = require("../database/db")

const getPrograms = (req, res) => {
  const sql = "SELECT * FROM program_studies ORDER BY id ASC"

  db.query(sql, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data program studi",
        error: error.message,
      })
    }

    res.json({
      message: "Data program studi berhasil diambil",
      data: results,
    })
  })
}

module.exports = {
  getPrograms,
}