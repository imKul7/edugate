export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "")

export const apiUrl = (path = "") =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("user")
    return raw ? JSON.parse(raw) : null
  } catch {
    localStorage.removeItem("user")
    return null
  }
}

export const clearSession = () => {
  const keys = [
    "token",
    "user",
    "formStatus",
    "registrationNumber",
    "documentStatus",
    "paymentStatus",
    "invoiceNumber",
  ]
  keys.forEach((key) => localStorage.removeItem(key))
}
