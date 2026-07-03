const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const db = require("../database/db")

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Nama, email, dan password wajib diisi",
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const sql = `
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `

    db.query(
      sql,
      [name, email, hashedPassword, "applicant"],
      (error, result) => {
        if (error) {
          if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
              message: "Email sudah terdaftar",
            })
          }

          return res.status(500).json({
            message: "Gagal melakukan registrasi",
            error: error.message,
          })
        }

        res.status(201).json({
          message: "Registrasi berhasil",
          data: {
            id: result.insertId,
            name,
            email,
            role: "applicant",
          },
        })
      }
    )
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
      error: error.message,
    })
  }
}

const login = (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: "Email dan password wajib diisi",
      })
    }

    const sql = "SELECT * FROM users WHERE email = ?"

    db.query(sql, [email], async (error, results) => {
      if (error) {
        return res.status(500).json({
          message: "Gagal mengambil data user",
          error: error.message,
        })
      }

      if (results.length === 0) {
        return res.status(404).json({
          message: "Email tidak ditemukan",
        })
      }

      const user = results[0]

      const isPasswordValid = await bcrypt.compare(password, user.password)

      if (!isPasswordValid) {
        return res.status(401).json({
          message: "Password salah",
        })
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET || "edugate_secret_key",
        {
          expiresIn: "1d",
        }
      )

      res.json({
        message: "Login berhasil",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      })
    })
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
      error: error.message,
    })
  }
}

module.exports = {
  register,
  login,
}