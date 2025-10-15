import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  addNewCustomer,
  fetchAllCustomers,
  fetchSingleCustomer,
} from "../controllers/customer.controller.js";
import {
  customerSchemaValidator,
  schemaValidator,
} from "../middleware/schemaVaidator.middleware.js";
import { verifyRole } from "../middleware/roleVerify.Middleware.js";
const router = express.Router();

router.post(
  "/create-customer",
  customerSchemaValidator,
  verifyToken,
  verifyRole(["broker", "admin"]),
  addNewCustomer
);
router.get(
  "/fetch-all-customers",
  verifyToken,
  verifyRole(["broker", "admin"]),
  fetchAllCustomers
);
router.get(
  "/fetch-one/:id",
  verifyToken,
  verifyRole(["broker", " admin"]),
  fetchSingleCustomer
);
export default router;
