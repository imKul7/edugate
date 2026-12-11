const db = require("../database/db")

const createNotification = (req, res) => {
  const { user_id, title, message, type } = req.body

  if (!user_id || !title || !message) {
    return res.status(400).json({
      message: "User ID, title, dan message wajib diisi",
    })
  }

  const sql = `
    INSERT INTO notifications (
      user_id,
      title,
      message,
      type,
      is_read,
      created_at
    )
    VALUES (?, ?, ?, ?, 0, NOW())
  `

  db.query(sql, [user_id, title, message, type || "info"], (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal membuat notifikasi",
        error: error.message,
      })
    }

    res.status(201).json({
      message: "Notifikasi berhasil dibuat",
      data: {
        id: result.insertId,
        user_id,
        title,
        message,
        type: type || "info",
        is_read: 0,
      },
    })
  })
}

const getNotificationsByUser = (req, res) => {
  const { userId } = req.params

  const sql = `
    SELECT *
    FROM notifications
    WHERE user_id = ?
    ORDER BY created_at DESC, id DESC
  `

  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengambil notifikasi",
        error: error.message,
      })
    }

    res.json({
      message: "Notifikasi berhasil diambil",
      data: results,
    })
  })
}

const markNotificationAsRead = (req, res) => {
  const { id } = req.params

  const sql = `
    UPDATE notifications
    SET is_read = 1
    WHERE id = ?
  `

  db.query(sql, [id], (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengubah status notifikasi",
      })
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Notifikasi tidak ditemukan",
      })
    }

    res.json({
      message: "Notifikasi berhasil ditandai sudah dibaca",
    })
  })
}

const markAllNotificationsAsRead = (req, res) => {
  const { userId } = req.params

  const sql = `
    UPDATE notifications
    SET is_read = 1
    WHERE user_id = ?
  `

  db.query(sql, [userId], (error) => {
    if (error) {
      return res.status(500).json({
        message: "Gagal mengubah semua notifikasi",
        error: error.message,
      })
    }

    res.json({
      message: "Semua notifikasi berhasil ditandai sudah dibaca",
    })
  })
}

module.exports = {
  createNotification,
  getNotificationsByUser,
  markNotificationAsRead,
  markAllNotificationsAsRead,
}