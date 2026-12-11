import { Navigate } from "react-router-dom"
import { getStoredUser } from "../services/api"

function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token")
  const user = getStoredUser()

  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user.role !== allowedRole) {
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />
    }

    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default ProtectedRoute
