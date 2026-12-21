
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

// Pages
import Login from "../pages/Login";
import StudentDashboard from "../pages/StudentDashboard";
import StudentAssignments from "../pages/StudentAssignments";
import AdminDashboard from "../pages/AdminDashboard";
import AdminAssignments from "../pages/AdminAssignments";
import AdminAssignmentReview from "../pages/AdminAssignmentReview";
import StudentAssignmentDetails from "../pages/StudentAssignmentDetails";

// Layout and route protection
import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "../components/routes/ProtectedRoute";
import NotFoundPage from "../components/common/NotFoundPage";

export default function AppRoutes() {
  const { user } = useAuth();

  // Determine default route based on authentication and role
  const defaultPath = !user
    ? "/login"
    : user.role === "admin"
      ? "/admin"
      : "/student";

  return (
    <Routes>
      {/* Root route */}
      <Route
        path="/"
        element={<Navigate to={defaultPath} replace />}
      />

      {/* Public Routes */}
      <Route
        path="/login"
        element={
          user
            ? <Navigate to={defaultPath} replace />
            : <Login />
        }
      />

      {/* Authenticated Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/assignments"
              element={<AdminAssignments />}
            />
            <Route
              path="/admin/assignments/:assignmentId"
              element={<AdminAssignmentReview />}
            />
          </Route>

          {/* Student Routes */}
          <Route element={<ProtectedRoute role="student" />}>
            <Route
              path="/student"
              element={<StudentDashboard />}
            />

            <Route
              path="/student/assignments"
              element={<StudentAssignments />}
            />

            <Route
              path="/student/assignments/:assignmentId"
              element={<StudentAssignmentDetails />}
            />
          </Route>

        </Route>
      </Route>

      {/* Fallback Route */}
      <Route
        path="*"
        element={<NotFoundPage />}
      />

    </Routes>
  );
}
