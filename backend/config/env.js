import "dotenv/config";

export const ENV = {
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  NODE_ENV: process.env.NODE_ENV,
  FROM_NAME: process.env.FROM_NAME,
  FROM_EMAIL: process.env.FROM_EMAIL,
  DESTINATION_EMAIL: process.env.EMAIL_DESTINATION,
  JWT_SECRET_2: process.env.JWT_SECRET2,
  FRONTEND_URL: process.env.FRONTEND_URL,
  NODEMAILER_AUTH_EMAIL: process.env.NODEMAILER_AUTH_EMAIL,
  NODEMAILER_AUTH_PASSWORD: process.env.NODEMAILER_AUTH_PASSWORD,
};
