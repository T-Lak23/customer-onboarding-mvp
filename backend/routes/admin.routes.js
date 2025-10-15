import express from "express";
import { getAllUsers } from "../models/broker.model.js";
import { throwError } from "../utils/throwError.js";
import { verifyRole } from "../middleware/roleVerify.Middleware.js";
import { verifyToken } from "../middleware/verifyToken.js";
const router = express.Router();

router.get(
  "/all-users",
  verifyToken,
  verifyRole(["admin"]),
  async (req, res, next) => {
    try {
      const users = await getAllUsers();
      if (!users || users.length === 0) {
        return throwError(200, "No users found", next);
      }
      res.status(200).json({
        users,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
