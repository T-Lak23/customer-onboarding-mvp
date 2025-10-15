import { throwError } from "../utils/throwError.js";

export const verifyRole = (allowedRoles) => {
  return (req, res, next) => {
    const role = req.user.role;
    if (!allowedRoles.includes(role)) {
      return throwError(403, "Access Denied", next);
    }
    next();
  };
};
