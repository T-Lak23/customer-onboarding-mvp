import { Navigate, Outlet } from "react-router-dom";
import { useBrokerStore } from "../../store/useBrokerStore";

const RedirectedRoute = () => {
  const { authUser } = useBrokerStore();
  return authUser ? <Navigate to={"/dashboard"} /> : <Outlet />;
};
export default RedirectedRoute;
