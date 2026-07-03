import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"

import ApplicantDashboard from "./pages/ApplicantDashboard"
import AdmissionForm from "./pages/AdmissionForm"
import UploadDocument from "./pages/UploadDocument"
import Payment from "./pages/Payment"
import SelectionStatus from "./pages/SelectionStatus"
import Notifications from "./pages/Notifications"

import AdminDashboard from "./pages/AdminDashboard"
import AdminApplicants from "./pages/AdminApplicants"
import AdminDocuments from "./pages/AdminDocuments"
import AdminPayments from "./pages/AdminPayments"
import AdminSelection from "./pages/AdminSelection"

import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="applicant">
            <ApplicantDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admission-form"
        element={
          <ProtectedRoute allowedRole="applicant">
            <AdmissionForm />
          </ProtectedRoute>
        }
      />

      <Route
        path="/upload-document"
        element={
          <ProtectedRoute allowedRole="applicant">
            <UploadDocument />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment"
        element={
          <ProtectedRoute allowedRole="applicant">
            <Payment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/selection-status"
        element={
          <ProtectedRoute allowedRole="applicant">
            <SelectionStatus />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <ProtectedRoute allowedRole="applicant">
            <Notifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/applicants"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminApplicants />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/documents"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDocuments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/payments"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminPayments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/selection"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminSelection />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App