import { Navigate } from "react-router-dom";

const Role = ({ allowedRoles = [], userRole, children }) => {
  return allowedRoles.includes(userRole) ? children : <Navigate to={"/"} />;
};

export default Role;
