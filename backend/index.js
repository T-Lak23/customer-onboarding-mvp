import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { ENV } from "./config/env.js";
import { globalErrorHandler } from "./middleware/globalError.middleware.js";
import { createBrokerTable } from "./models/broker.model.js";
import brokerRoutes from "./routes/broker.routes.js";
import customerRoutes from "./routes/customers.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { dbConnection } from "./config/db.js";
import { createCustomerTable } from "./models/customer.model.js";
const app = express();

app.use(
  cors({
    origin: ENV.FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", brokerRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/admin", adminRoutes);

app.use(globalErrorHandler);

const port = ENV.PORT;

app.listen(port, () => {
  // createBrokerTable();
  // createCustomerTable();
  dbConnection();
  console.log("Listening on port", port);
});
