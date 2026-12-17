import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../context/UserContext";

// Not logged in? Go to login. This is only for UX, the backend does the real check.
const ProtectedRoute = () => {
  const { user } = useUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />; // show the page inside this route
};

export default ProtectedRoute;
