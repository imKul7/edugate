const express = require("express")

const {
  createNotification,
  getNotificationsByUser,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} = require("../controllers/notificationController")

const router = express.Router()

router.post("/", createNotification)
router.get("/user/:userId", getNotificationsByUser)
router.put("/:id/read", markNotificationAsRead)
router.put("/user/:userId/read-all", markAllNotificationsAsRead)

module.exports = router