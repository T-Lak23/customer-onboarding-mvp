import nodemailer from "nodemailer";
import { ENV } from "./env.js";

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: ENV.NODEMAILER_AUTH_EMAIL,
    pass: ENV.NODEMAILER_AUTH_PASSWORD,
  },
});
