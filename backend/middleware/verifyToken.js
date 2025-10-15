import jwt from "jsonwebtoken";
import { throwError } from "../utils/throwError.js";
import { ENV } from "../config/env.js";
import { existingUser } from "../models/broker.model.js";

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return throwError(404, "Invalid token", next);

    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    if (!decoded) return throwError(400, "Unauhtorized, Invalid token", next);

    const user = await existingUser({ id: decoded.userId });
    if (!user) return throwError(404, "Invalid token no user found", next);
    const { password, ...safeUser } = user;
    req.user = safeUser;
    next();
  } catch (error) {
    next(error);
  }
};
