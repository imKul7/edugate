const path = require("path")

const getUploadBaseDir = () =>
  process.env.UPLOAD_DIR
    ? path.resolve(process.env.UPLOAD_DIR)
    : path.resolve(__dirname, "../../uploads")

const getDocumentsDir = () => path.join(getUploadBaseDir(), "documents")
const getPaymentsDir = () => path.join(getUploadBaseDir(), "payments")

module.exports = {
  getUploadBaseDir,
  getDocumentsDir,
  getPaymentsDir,
}
