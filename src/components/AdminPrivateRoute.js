import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
const AdminPrivateRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  let userDetails = localStorage.getItem("userData");
  userDetails=userDetails ? JSON.parse(userDetails) : null;
  // ❌ Not logged ins
  if (!token) {
    return <Navigate to="/login" />;
  }
  // ❌ Not admin
  if (userDetails?.role !== "admin" && userDetails.role !== "user") {
    return <Navigate to="/notfound" />;
  }
  // ✅ Admin → allow access
  return children;
};
export default AdminPrivateRoute;