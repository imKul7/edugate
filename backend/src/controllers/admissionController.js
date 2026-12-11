const db = require("../database/db")

const createAdmission = async (req, res) => {
  const user_id = Number(req.body.user_id)
  const full_name = String(req.body.full_name || "").trim()
  const nik = String(req.body.nik || "").trim()
  const birth_place = String(req.body.birth_place || "").trim()
  const birth_date = String(req.body.birth_date || "").trim()
  const gender = String(req.body.gender || "").trim()
  const phone = String(req.body.phone || "").trim()
  const school_origin = String(req.body.school_origin || "").trim()
  const address = String(req.body.address || "").trim()
  const program_study_id = Number(req.body.program_study_id)

  if (
    !user_id ||
    !full_name ||
    !nik ||
    !birth_place ||
    !birth_date ||
    !gender ||
    !phone ||
    !school_origin ||
    !address ||
    !program_study_id
  ) {
    return res.status(400).json({
      message: "Semua data formulir wajib diisi",
    })
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth_date)) {
    return res.status(400).json({
      message: "Format tanggal lahir tidak valid (gunakan YYYY-MM-DD)",
    })
  }

  try {
    const pool = db.promise()

    const [existingRows] = await pool.query(
      "SELECT id, registration_number, status FROM applicants WHERE user_id = ? ORDER BY id DESC LIMIT 1",
      [user_id]
    )

    if (existingRows.length > 0) {
      return res.status(409).json({
        message: "Formulir pendaftaran untuk akun ini sudah tersimpan",
        data: existingRows[0],
      })
    }

    const [programRows] = await pool.query(
      "SELECT id FROM program_studies WHERE id = ? LIMIT 1",
      [program_study_id]
    )

    if (programRows.length === 0) {
      return res.status(400).json({
        message: "Program studi yang dipilih tidak ditemukan",
      })
    }

    const year = new Date().getFullYear()
    const [maxRows] = await pool.query(
      "SELECT COALESCE(MAX(id), 0) AS maxId FROM applicants"
    )
    const nextNumber = Number(maxRows[0].maxId) + 1
    const registrationNumber = `EDU-${year}-${String(nextNumber).padStart(
      4,
      "0"
    )}`

    const [result] = await pool.query(
      `
        INSERT INTO applicants (
          user_id,
          registration_number,
          full_name,
          nik,
          birth_place,
          birth_date,
          gender,
          phone,
          school_origin,
          address,
          program_study_id,
          status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        user_id,
        registrationNumber,
        full_name,
        nik,
        birth_place,
        birth_date,
        gender,
        phone,
        school_origin,
        address,
        program_study_id,
        "form_completed",
      ]
    )

    return res.status(201).json({
      message: "Formulir pendaftaran berhasil disimpan",
      data: {
        id: result.insertId,
        registration_number: registrationNumber,
        status: "form_completed",
      },
    })
  } catch (error) {
    console.error("createAdmission error:", error.message)
    return res.status(500).json({
      message: "Gagal menyimpan formulir pendaftaran",
    })
  }
}

const getAdmissionByUser = (req, res) => {
  const { userId } = req.params

  const sql = `
    SELECT
      applicants.id,
      applicants.user_id,
      applicants.registration_number,
      applicants.full_name,
      applicants.nik,
      applicants.birth_place,
      DATE_FORMAT(applicants.birth_date, '%Y-%m-%d') AS birth_date,
      applicants.gender,
      applicants.phone,
      applicants.school_origin,
      applicants.address,
      applicants.program_study_id,
      applicants.status,
      applicants.created_at,
      program_studies.name AS program_study_name,
      program_studies.faculty,
      program_studies.degree
    FROM applicants
    JOIN program_studies
      ON applicants.program_study_id = program_studies.id
    WHERE applicants.user_id = ?
    ORDER BY applicants.id DESC
    LIMIT 1
  `

  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data pendaftaran",
      })
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Data pendaftaran belum ditemukan",
      })
    }

    res.json({
      message: "Data pendaftaran berhasil diambil",
      data: results[0],
    })
  })
}

const getAllAdmissions = (req, res) => {
  const sql = `
    SELECT
      applicants.id,
      applicants.user_id,
      applicants.registration_number,
      applicants.full_name,
      applicants.nik,
      applicants.birth_place,
      DATE_FORMAT(applicants.birth_date, '%Y-%m-%d') AS birth_date,
      applicants.gender,
      applicants.phone,
      applicants.school_origin,
      applicants.address,
      applicants.program_study_id,
      applicants.status,
      applicants.created_at,
      program_studies.name AS program_study_name,
      program_studies.faculty,
      program_studies.degree
    FROM applicants
    JOIN program_studies
      ON applicants.program_study_id = program_studies.id
    ORDER BY applicants.id DESC
  `

  db.query(sql, (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil data pendaftar",
      })
    }

    res.json({
      message: "Data pendaftar berhasil diambil",
      data: results,
    })
  })
}

module.exports = {
  createAdmission,
  getAdmissionByUser,
  getAllAdmissions,
}
