const express = require("express")
const {
  createAdmission,
  getAdmissionByUser,
  getAllAdmissions,
} = require("../controllers/admissionController")

const router = express.Router()

router.get("/", getAllAdmissions)
router.post("/", createAdmission)
router.get("/user/:userId", getAdmissionByUser)

module.exports = router