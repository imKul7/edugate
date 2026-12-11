const test = require("node:test")
const assert = require("node:assert/strict")

const BASE_URL = (process.env.API_BASE_URL || "http://localhost:5000").replace(
  /\/+$/,
  ""
)
const API = `${BASE_URL}/api`

const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO7+X2QAAAAASUVORK5CYII=",
  "base64"
)

const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 10000)}`
const applicantEmail = `regtest.${uniqueSuffix}@edugate.test`
const applicantPass = "TestPass123!"
const adminEmail = process.env.TEST_ADMIN_EMAIL || "admin.audit@edugate.test"
const adminPass = process.env.TEST_ADMIN_PASSWORD || "AdminAudit123!"
const otherEmail = process.env.TEST_OTHER_EMAIL || "pending.audit@edugate.test"
const otherPass = process.env.TEST_OTHER_PASSWORD || "PendingAudit123!"

let applicantToken = ""
let applicantUserId = 0
let applicantId = 0
let documentId = 0
let paymentId = 0
let adminToken = ""
let otherToken = ""

const jsonHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
})

test("1. Healthcheck root API & DB connection", async () => {
  const rootRes = await fetch(`${BASE_URL}/`)
  assert.equal(rootRes.status, 200)
  const rootJson = await rootRes.json()
  assert.match(rootJson.message, /EduGate Backend API/i)

  const dbRes = await fetch(`${API}/test-db`)
  assert.equal(dbRes.status, 200)
  const dbJson = await dbRes.json()
  assert.equal(dbJson.result, 2)
})

test("2. Program studies endpoint returns active programs", async () => {
  const res = await fetch(`${API}/programs`)
  assert.equal(res.status, 200)
  const json = await res.json()
  assert.ok(Array.isArray(json.data) && json.data.length >= 1)
})

test("3. Auth register validation, duplicate rejection, and login", async () => {
  // Invalid email -> 400
  const badEmailRes = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      name: "Invalid User",
      email: "not-an-email",
      password: "Password123",
    }),
  })
  assert.equal(badEmailRes.status, 400)

  // Short password -> 400
  const shortPassRes = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      name: "Short Pass",
      email: `short.${uniqueSuffix}@edugate.test`,
      password: "123",
    }),
  })
  assert.equal(shortPassRes.status, 400)

  // Valid register -> 201
  const regRes = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      name: "Siti Uji Regresi",
      email: applicantEmail,
      password: applicantPass,
    }),
  })
  assert.equal(regRes.status, 201)
  const regJson = await regRes.json()
  applicantUserId = regJson.data.id
  assert.equal(regJson.data.role, "applicant")

  // Duplicate email -> 409
  const dupRes = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      name: "Siti Duplikat",
      email: applicantEmail,
      password: applicantPass,
    }),
  })
  assert.equal(dupRes.status, 409)

  // Wrong password -> 401
  const badLogin = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      email: applicantEmail,
      password: "WrongPassword!",
    }),
  })
  assert.equal(badLogin.status, 401)

  // Applicant login -> 200
  const loginRes = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      email: applicantEmail,
      password: applicantPass,
    }),
  })
  assert.equal(loginRes.status, 200)
  const loginJson = await loginRes.json()
  applicantToken = loginJson.token
  assert.ok(applicantToken)

  // Admin login -> 200
  const adminRes = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      email: adminEmail,
      password: adminPass,
    }),
  })
  assert.equal(adminRes.status, 200)
  const adminJson = await adminRes.json()
  adminToken = adminJson.token
  assert.equal(adminJson.user.role, "admin")

  // Other applicant login -> 200 (for ownership isolation checks)
  const otherRes = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify({
      email: otherEmail,
      password: otherPass,
    }),
  })
  assert.equal(otherRes.status, 200)
  const otherJson = await otherRes.json()
  otherToken = otherJson.token
})

test("4. Admission form submission, duplicate prevention, and RBAC", async () => {
  // Applicant cannot list all admissions -> 403
  const forbiddenRes = await fetch(`${API}/admissions`, {
    headers: { Authorization: `Bearer ${applicantToken}` },
  })
  assert.equal(forbiddenRes.status, 403)

  const payload = {
    full_name: "Siti Uji Regresi",
    nik: "7371010101040001",
    birth_place: "Makassar",
    birth_date: "2004-05-15",
    gender: "Perempuan",
    phone: "081234567890",
    school_origin: "SMA Negeri 1 Uji",
    address: "Jl. Perintis Kemerdekaan No. 10, Makassar",
    program_study_id: 1,
  }

  const createRes = await fetch(`${API}/admissions`, {
    method: "POST",
    headers: jsonHeaders(applicantToken),
    body: JSON.stringify(payload),
  })
  assert.equal(createRes.status, 201)
  const createJson = await createRes.json()
  applicantId = createJson.data.id
  assert.match(createJson.data.registration_number, /^EDU-\d{4}-\d{4}$/)

  // Duplicate form submission -> 409
  const dupFormRes = await fetch(`${API}/admissions`, {
    method: "POST",
    headers: jsonHeaders(applicantToken),
    body: JSON.stringify(payload),
  })
  assert.equal(dupFormRes.status, 409)

  // Another applicant cannot read Siti's admission -> 403
  const crossUserRes = await fetch(
    `${API}/admissions/user/${applicantUserId}`,
    {
      headers: { Authorization: `Bearer ${otherToken}` },
    }
  )
  assert.equal(crossUserRes.status, 403)
})

test("5. Document upload, invalid MIME JSON error, admin revision & partial re-upload", async () => {
  // Disallowed file type returns 400 JSON (not HTML)
  const badForm = new FormData()
  badForm.append("applicant_id", String(applicantId))
  badForm.append(
    "ktp_file",
    new Blob(["hello"], { type: "text/plain" }),
    "evil.txt"
  )
  const badRes = await fetch(`${API}/documents`, {
    method: "POST",
    headers: { Authorization: `Bearer ${applicantToken}` },
    body: badForm,
  })
  assert.equal(badRes.status, 400)
  assert.match(badRes.headers.get("content-type") || "", /application\/json/)

  // Upload all 4 synthetic PNG documents -> 201
  const form = new FormData()
  form.append("applicant_id", String(applicantId))
  form.append("ktp_file", new Blob([TINY_PNG], { type: "image/png" }), "ktp.png")
  form.append(
    "diploma_file",
    new Blob([TINY_PNG], { type: "image/png" }),
    "ijazah.png"
  )
  form.append(
    "photo_file",
    new Blob([TINY_PNG], { type: "image/png" }),
    "foto.png"
  )
  form.append(
    "family_card_file",
    new Blob([TINY_PNG], { type: "image/png" }),
    "kk.png"
  )

  const uploadRes = await fetch(`${API}/documents`, {
    method: "POST",
    headers: { Authorization: `Bearer ${applicantToken}` },
    body: form,
  })
  assert.equal(uploadRes.status, 201)
  const uploadJson = await uploadRes.json()
  documentId = uploadJson.data.id
  assert.equal(uploadJson.data.verification_status, "uploaded")

  // Private file streaming: owner 200, admin 200, other applicant 403
  const ownerFile = await fetch(`${API}/documents/file/${documentId}/ktp`, {
    headers: { Authorization: `Bearer ${applicantToken}` },
  })
  assert.equal(ownerFile.status, 200)

  const adminFile = await fetch(`${API}/documents/file/${documentId}/ktp`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  })
  assert.equal(adminFile.status, 200)

  const otherFile = await fetch(`${API}/documents/file/${documentId}/ktp`, {
    headers: { Authorization: `Bearer ${otherToken}` },
  })
  assert.equal(otherFile.status, 403)

  // Admin requests revision with custom note
  const revNote = "Foto KTP kurang jelas, mohon unggah ulang"
  const revRes = await fetch(`${API}/documents/verify/${documentId}`, {
    method: "PUT",
    headers: jsonHeaders(adminToken),
    body: JSON.stringify({ verification_status: "revision", notes: revNote }),
  })
  assert.equal(revRes.status, 200)

  // Applicant sees revision + note
  const checkRev = await fetch(`${API}/documents/applicant/${applicantId}`, {
    headers: { Authorization: `Bearer ${applicantToken}` },
  })
  const checkRevJson = await checkRev.json()
  assert.equal(checkRevJson.data.verification_status, "revision")
  assert.equal(checkRevJson.data.notes, revNote)

  // Partial re-upload: applicant replaces only ktp_file
  const reuploadForm = new FormData()
  reuploadForm.append("applicant_id", String(applicantId))
  reuploadForm.append(
    "ktp_file",
    new Blob([TINY_PNG], { type: "image/png" }),
    "ktp-v2.png"
  )
  const reuploadRes = await fetch(`${API}/documents`, {
    method: "POST",
    headers: { Authorization: `Bearer ${applicantToken}` },
    body: reuploadForm,
  })
  assert.equal(reuploadRes.status, 200)
  const reuploadJson = await reuploadRes.json()
  assert.equal(reuploadJson.data.verification_status, "uploaded")

  // Admin verifies updated document
  const verifyRes = await fetch(`${API}/documents/verify/${documentId}`, {
    method: "PUT",
    headers: jsonHeaders(adminToken),
    body: JSON.stringify({
      verification_status: "verified",
      notes: "Dokumen lengkap dan valid",
    }),
  })
  assert.equal(verifyRes.status, 200)
})

test("6. Payment submission, duplicate guard, selection prerequisite, and final acceptance", async () => {
  // Selection before payment verified -> 400
  const earlySel = await fetch(`${API}/selections`, {
    method: "POST",
    headers: jsonHeaders(adminToken),
    body: JSON.stringify({
      applicant_id: applicantId,
      selection_result: "accepted",
    }),
  })
  assert.equal(earlySel.status, 400)

  // Upload payment proof -> 201
  const payForm = new FormData()
  payForm.append("applicant_id", String(applicantId))
  payForm.append("amount", "250000")
  payForm.append(
    "payment_proof",
    new Blob([TINY_PNG], { type: "image/png" }),
    "bukti-transfer.png"
  )
  const payRes = await fetch(`${API}/payments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${applicantToken}` },
    body: payForm,
  })
  assert.equal(payRes.status, 201)
  const payJson = await payRes.json()
  paymentId = payJson.data.id
  assert.equal(payJson.data.payment_status, "waiting_verification")

  // Duplicate payment while waiting_verification -> 409
  const dupPayForm = new FormData()
  dupPayForm.append("applicant_id", String(applicantId))
  dupPayForm.append("amount", "250000")
  dupPayForm.append(
    "payment_proof",
    new Blob([TINY_PNG], { type: "image/png" }),
    "bukti-dup.png"
  )
  const dupPayRes = await fetch(`${API}/payments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${applicantToken}` },
    body: dupPayForm,
  })
  assert.equal(dupPayRes.status, 409)

  // Admin approves payment -> 200
  const approvePay = await fetch(`${API}/payments/verify/${paymentId}`, {
    method: "PUT",
    headers: jsonHeaders(adminToken),
    body: JSON.stringify({ payment_status: "paid" }),
  })
  assert.equal(approvePay.status, 200)

  // Admin accepts applicant -> 201
  const selRes = await fetch(`${API}/selections`, {
    method: "POST",
    headers: jsonHeaders(adminToken),
    body: JSON.stringify({
      applicant_id: applicantId,
      selection_result: "accepted",
      notes: "Lulus verifikasi berkas dan pembayaran",
    }),
  })
  assert.equal(selRes.status, 201)

  // Verify applicants.status synced to 'accepted'
  const admCheck = await fetch(`${API}/admissions/user/${applicantUserId}`, {
    headers: { Authorization: `Bearer ${applicantToken}` },
  })
  assert.equal(admCheck.status, 200)
  const admCheckJson = await admCheck.json()
  assert.equal(admCheckJson.data.status, "accepted")

  // Verify selection endpoint returns 'accepted'
  const selCheck = await fetch(`${API}/selections/applicant/${applicantId}`, {
    headers: { Authorization: `Bearer ${applicantToken}` },
  })
  assert.equal(selCheck.status, 200)
  const selCheckJson = await selCheck.json()
  assert.equal(selCheckJson.data.selection_result, "accepted")
})
