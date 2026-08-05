const express = require("express")
const {
  createSelectionResult,
  getSelectionByApplicant,
} = require("../controllers/selectionController")
const {
  authenticateToken,
  authorizeRoles,
  authorizeApplicantParam,
} = require("../middlewares/authMiddleware")

const router = express.Router()

router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin"),
  createSelectionResult
)

router.get(
  "/applicant/:applicantId",
  authenticateToken,
  authorizeApplicantParam("applicantId"),
  getSelectionByApplicant
)

module.exports = router
