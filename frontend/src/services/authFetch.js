import { API_BASE_URL } from "./api"

const originalFetch = window.fetch.bind(window)

if (!window.__EDUGATE_AUTH_FETCH_INSTALLED__) {
  window.__EDUGATE_AUTH_FETCH_INSTALLED__ = true

  window.fetch = (input, init = {}) => {
    const requestUrl =
      typeof input === "string"
        ? input
        : input instanceof Request
          ? input.url
          : ""

    const isEduGateApi =
      requestUrl.startsWith(`${API_BASE_URL}/`) ||
      requestUrl === API_BASE_URL ||
      requestUrl.startsWith("http://localhost:5000/api/") ||
      requestUrl.startsWith("/api/")

    if (!isEduGateApi) {
      return originalFetch(input, init)
    }

    const token = localStorage.getItem("token")

    if (!token) {
      return originalFetch(input, init)
    }

    const existingHeaders =
      input instanceof Request ? input.headers : undefined

    const headers = new Headers(init.headers || existingHeaders || {})

    if (!headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`)
    }

    if (input instanceof Request) {
      const authenticatedRequest = new Request(input, {
        ...init,
        headers,
      })

      return originalFetch(authenticatedRequest)
    }

    return originalFetch(input, {
      ...init,
      headers,
    })
  }
}
