import bcrypt from "bcrypt";
import {
  existingUser,
  registerBroker,
  verifyAccount,
} from "../models/broker.model.js";
import { throwError } from "../utils/throwError.js";
import { sanitizeEmail, sanitizeInput } from "../utils/validateInput.js";
import { generateToken } from "../utils/generateToken.js";
import { sendMail } from "../utils/sendMail.js";
import { ENV } from "../config/env.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeEmail(email);
    if (!sanitizedName || !sanitizedEmail || !password)
      return throwError(400, "All fields are required", next);

    if (password && password.length < 6) {
      return throwError(
        400,
        "Password must be at least 6 characters long",
        next
      );
    }
    const alreadyExists = await existingUser({ email: sanitizedEmail });
    if (alreadyExists) return throwError(400, "User already exists", next);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await registerBroker(
      sanitizedName,
      sanitizedEmail,
      hashedPassword
    );

    const tempToken = jwt.sign({ userId: user.id }, ENV.JWT_SECRET_2, {
      expiresIn: "1h",
    });
    console.log(tempToken);

    const verifyEndPoint = `${ENV.DESTINATION_EMAIL}/verify-email/${tempToken}`;

    await sendMail(
      sanitizedEmail,
      "Welcome! Verify your email",
      verifyEndPoint
    );

    res.status(201).json({
      user: { ...user, password: undefined },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const sanitizedEmail = sanitizeEmail(email);
    if (!sanitizedEmail || !password)
      return throwError(404, "All fields are required", next);

    const userExisting = await existingUser({ email: sanitizedEmail });
    if (!userExisting) return throwError(400, "Invalid Credentials", next);
    if (!userExisting.isverified)
      return throwError(400, "Verify your account to login", next);

    const isValidPassword = await bcrypt.compare(
      password,
      userExisting.password
    );
    if (!isValidPassword) throwError(400, "Invalid Credentials", next);

    generateToken(userExisting.id, res, next);

    res.status(200).json({
      user: { ...userExisting, password: undefined },
    });
  } catch (error) {
    next(error);
  }
};

export const getLoggedInUser = async (req, res, next) => {
  try {
    const id = req.user.id;
    if (!id) return throwError(404, "Unauthenticated", next);

    const userExists = await existingUser({ id });
    if (!userExists) return throwError(404, "Unauthenticated User", next);

    res.status(200).json({
      user: { ...userExists, password: undefined },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token").json({ message: "Logged out" });
  } catch (error) {
    next(error);
  }
};

export const verifyID = async (req, res, next) => {
  try {
    const { token } = req.body;
    const decoded = jwt.verify(token, ENV.JWT_SECRET_2);
    if (!decoded) return throwError(400, "Verify token failed", next);
    const user = await existingUser({ id: decoded.userId });
    if (!user) return throwError(404, "User not found", next);
    if (user.isVerified) {
      return res.status(200).json({
        user: { ...user, password: undefined },
        visited: false,
      });
    }

    const verified = await verifyAccount(user.id);
    if (!verified) return throwError(400, "Verification failed", next);

    res.status(200).json({
      user: { ...verified, password: undefined },
      visited: true,
    });
  } catch (error) {
    next(error);
  }
};
