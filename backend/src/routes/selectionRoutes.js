const express = require("express")
const {
  createSelectionResult,
  getSelectionByApplicant,
} = require("../controllers/selectionController")

const router = express.Router()

router.post("/", createSelectionResult)
router.get("/applicant/:applicantId", getSelectionByApplicant)

module.exports = router