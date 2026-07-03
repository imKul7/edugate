const db = require("../database/db")

const createAdmission = (req, res) => {
  const {
    user_id,
    full_name,
    nik,
    birth_place,
    birth_date,
    gender,
    phone,
    school_origin,
    address,
    program_study_id,
  } = req.body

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

  const year = new Date().getFullYear()

  const countSql = "SELECT COUNT(*) AS total FROM applicants"

  db.query(countSql, (countError, countResult) => {
    if (countError) {
      return res.status(500).json({
        message: "Gagal membuat nomor pendaftaran",
        error: countError.message,
      })
    }

    const nextNumber = countResult[0].total + 1
    const formattedNumber = String(nextNumber).padStart(4, "0")
    const registrationNumber = `EDU-${year}-${formattedNumber}`

    const sql = `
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
    `

    db.query(
      sql,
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
      ],
      (error, result) => {
        if (error) {
          return res.status(500).json({
            message: "Gagal menyimpan formulir pendaftaran",
            error: error.message,
          })
        }

        res.status(201).json({
          message: "Formulir pendaftaran berhasil disimpan",
          data: {
            id: result.insertId,
            registration_number: registrationNumber,
            status: "form_completed",
          },
        })
      }
    )
  })
}

const getAdmissionByUser = (req, res) => {
  const { userId } = req.params

  const sql = `
    SELECT 
      applicants.*,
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
        error: error.message,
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
      applicants.birth_date,
      applicants.gender,
      applicants.phone,
      applicants.school_origin,
      applicants.address,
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
        error: error.message,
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