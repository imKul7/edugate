const express = require("express")

const {
  createNotification,
  getNotificationsByUser,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} = require("../controllers/notificationController")
const {
  authenticateToken,
  authorizeSelfParam,
  authorizeNotificationParam,
  setNotificationTarget,
} = require("../middlewares/authMiddleware")

const router = express.Router()

router.post(
  "/",
  authenticateToken,
  setNotificationTarget,
  createNotification
)

router.get(
  "/user/:userId",
  authenticateToken,
  authorizeSelfParam("userId"),
  getNotificationsByUser
)

router.put(
  "/:id/read",
  authenticateToken,
  authorizeNotificationParam("id"),
  markNotificationAsRead
)

router.put(
  "/user/:userId/read-all",
  authenticateToken,
  authorizeSelfParam("userId"),
  markAllNotificationsAsRead
)

module.exports = router
