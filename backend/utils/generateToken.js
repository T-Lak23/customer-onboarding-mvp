import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
import { throwError } from "./throwError.js";

export const generateToken = (userId, res, next) => {
  try {
    const token = jwt.sign({ userId }, ENV.JWT_SECRET, {
      expiresIn: "7d",
    });
    if (!token) throwError(404, "Token not found", next);

    res.cookie("token", token, {
      httpOnly: ENV.NODE_ENV === "production",
      sameSite: ENV.NODE_ENV === "production" ? "none" : "strict",
      secure: ENV.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  } catch (error) {
    next(error);
  }
};
