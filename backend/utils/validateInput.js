import validator from "validator";

export const sanitizeInput = (string) => {
  const sanitize = validator.escape(string.trim());
  return sanitize;
};
export const sanitizeEmail = (mail) => {
  const sanitize = validator.normalizeEmail(mail.trim().toLowerCase());
  return sanitize;
};
