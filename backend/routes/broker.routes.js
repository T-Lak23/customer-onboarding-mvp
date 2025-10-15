import express from "express";
import {
  getLoggedInUser,
  login,
  logout,
  register,
  verifyID,
} from "../controllers/broker.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyRole } from "../middleware/roleVerify.Middleware.js";
import { schemaValidator } from "../middleware/schemaVaidator.middleware.js";
const router = express.Router();

router.post("/register", schemaValidator, register);
router.post("/login", login);
router.get(
  "/get-user",
  verifyToken,
  verifyRole(["broker", "admin"]),
  getLoggedInUser
);
router.post("/logout", logout);
router.patch("/verify-account", verifyID);

export default router;
