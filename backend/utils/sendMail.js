import { transporter } from "../config/email.js";
import { ENV } from "../config/env.js";
import { mailTemplate } from "./mailTemplate.js";

export const sendMail = async (
  to,
  subject = "Verify your email",
  destination
) => {
  const info = await transporter.sendMail({
    from: `${ENV.FROM_NAME} <${ENV.FROM_EMAIL}>`,
    to,
    subject,
    html: mailTemplate(destination),
  });

  console.log("Message sent:", info.messageId);
};
