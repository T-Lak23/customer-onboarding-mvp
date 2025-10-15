import {
  createCustomerByBroker,
  getCustomerByBroker,
  getCustomerByIdAndBroker,
} from "../models/customer.model.js";
import { throwError } from "../utils/throwError.js";
import { sanitizeEmail, sanitizeInput } from "../utils/validateInput.js";

export const addNewCustomer = async (req, res, next) => {
  try {
    const { name, email, gstin, type } = req.body;
    const brokerId = req.user.id;
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeEmail(email);
    const sanitizedGSTIN = sanitizeInput(gstin);
    const sanitizedType = sanitizeInput(type);
    if (!sanitizedName || !sanitizedEmail || !sanitizedGSTIN || !sanitizedType)
      return throwError(400, "All fields are required", next);
    const loweredType = sanitizedType.toLowerCase();

    const customer = await createCustomerByBroker(
      sanitizedName,
      sanitizedEmail,
      sanitizedGSTIN,
      loweredType,
      brokerId
    );

    res.status(201).json({
      customer,
    });
  } catch (error) {
    next(error);
  }
};

export const fetchAllCustomers = async (req, res, next) => {
  try {
    const brokerId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const { customers, totalCount } = await getCustomerByBroker(
      brokerId,
      page,
      limit
    );

    if (customers.length === 0) {
      return throwError(200, "No Customers Found", next);
    }

    const totalPages = Math.ceil(totalCount / limit);

    res.status(200).json({
      page,
      limit,
      totalPages,
      totalCount,
      customers,
    });
  } catch (error) {
    next(error);
  }
};

export const fetchSingleCustomer = async (req, res, next) => {
  try {
    const brokerId = req.user.id;
    const customerId = req.params.id;
    const customer = await getCustomerByIdAndBroker(customerId, brokerId);
    if (!customer) return throwError(400, "Cannot fetch customer", next);
    res.status(200).json({ customer });
  } catch (error) {
    next(error);
  }
};
