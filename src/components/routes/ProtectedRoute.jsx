
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();

  // Check authentication
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check role authorization
  if (role && user.role !== role) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/student"}
        replace
      />
    );
  }

  return children || <Outlet />;
}
