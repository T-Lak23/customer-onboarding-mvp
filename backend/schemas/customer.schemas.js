import Joi from "joi";

export const customerSchema = Joi.object({
  name: Joi.string().max(100).required(),
  email: Joi.string().email().max(200).required(),
  gstin: Joi.string()
    .length(15)
    .pattern(/^[0-9A-Z]{15}$/)
    .required(),
  type: Joi.string().valid("importer", "exporter").required(),
});
