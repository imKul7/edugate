const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const db = require("../database/db")

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const register = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim()
    const email = String(req.body.email || "").trim().toLowerCase()
    const password = String(req.body.password || "")

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Nama, email, dan password wajib diisi",
      })
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        message: "Format email tidak valid",
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password minimal 6 karakter",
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
            return res.status(409).json({
              message: "Email sudah terdaftar",
            })
          }

          return res.status(500).json({
            message: "Gagal melakukan registrasi",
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
    console.error("Register error:", error.message)
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    })
  }
}

const login = (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase()
    const password = String(req.body.password || "")

    if (!email || !password) {
      return res.status(400).json({
        message: "Email dan password wajib diisi",
      })
    }

    const sql = "SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1"

    db.query(sql, [email], async (error, results) => {
      if (error) {
        return res.status(500).json({
          message: "Gagal mengambil data user",
        })
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: "Email atau password salah",
        })
      }

      const user = results[0]

      const isPasswordValid = await bcrypt.compare(password, user.password)

      if (!isPasswordValid) {
        return res.status(401).json({
          message: "Email atau password salah",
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
    console.error("Login error:", error.message)
    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    })
  }
}

module.exports = {
  register,
  login,
}
