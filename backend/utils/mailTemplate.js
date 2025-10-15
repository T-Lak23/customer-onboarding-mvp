export const mailTemplate = (destination) => {
  return `
    <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px;">
      <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 20px; border: 1px solid #ddd;">
        <h2 style="color: #333;">Verify your account</h2>
        <p style="font-size: 16px; color: #555;">
          Welcome to <strong>Onboardly</strong>. Please verify your account to
          get started.
        </p>
        <a
          href="${destination}"
          style="display: inline-block; margin-top: 20px; padding: 10px 20px;
           background-color: #007bff; color: #ffffff; text-decoration: none; border-radius: 4px;"
        >
          Verify Account
        </a>
      </div>
    </body>
  `;
};
