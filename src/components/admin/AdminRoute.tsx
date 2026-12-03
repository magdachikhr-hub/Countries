import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function AdminRoute() {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/login" replace></Navigate>;
  return isAdmin ? <Outlet></Outlet> : <Navigate to="/" replace></Navigate>;
}
