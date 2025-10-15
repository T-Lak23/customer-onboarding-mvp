import { Navigate } from "react-router-dom";
import { useBrokerStore } from "../../store/useBrokerStore";

const ProtectedRoute = ({ children }) => {
  const { authUser } = useBrokerStore();

  if (!authUser) return <Navigate to="/login" replace />;
  if (!authUser.isverified) return <Navigate to="/verification" replace />;

  return children;
};

export default ProtectedRoute;
