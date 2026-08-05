const express = require("express")
const {
  createAdmission,
  getAdmissionByUser,
  getAllAdmissions,
} = require("../controllers/admissionController")
const {
  authenticateToken,
  authorizeRoles,
  authorizeSelfParam,
  setAuthenticatedUserId,
} = require("../middlewares/authMiddleware")

const router = express.Router()

router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin"),
  getAllAdmissions
)

router.post(
  "/",
  authenticateToken,
  authorizeRoles("applicant"),
  setAuthenticatedUserId,
  createAdmission
)

router.get(
  "/user/:userId",
  authenticateToken,
  authorizeSelfParam("userId"),
  getAdmissionByUser
)

module.exports = router
