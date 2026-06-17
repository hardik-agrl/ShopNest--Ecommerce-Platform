import { Navigate, useLocation } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function ProtectedRoute({ children, admin = false }) {
  const { user } = useStore();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (admin && user.role !== "admin") return <Navigate to="/" replace />;
  return children;
}

