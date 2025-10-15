import { customerSchema } from "../schemas/customer.schemas.js";
import { userSchema } from "../schemas/user.schemas.js";
import { throwError } from "../utils/throwError.js";

export const schemaValidator = (req, res, next) => {
  const { error, value } = userSchema.validate(req.body);
  if (error) {
    // console.log(error);
    return throwError(400, error.details[0].message, next);
  }
  //   console.log(value);
  next();
};

export const customerSchemaValidator = (req, res, next) => {
  const { error, value } = customerSchema.validate(req.body);
  if (error) {
    // console.log(error);
    return throwError(400, error.details[0].message, next);
  }
  //   console.log(value);
  next();
};
