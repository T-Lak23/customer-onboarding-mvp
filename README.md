# OnBoardly - Customs Broker Onboarding MVP

This is a full stack MVP for onboarding exporters/importer. It allows brokers to register, authenticate securely, and onboard new customers through a clean, responsive dashboard.

## Demo Login Credentials

- Email: **andrew@gmail.com**
- Password: **andrew**

## Features

### Broker Registration with Email Verification

- Brokers register using name, email, password.

- The backend sends a verification email with a secure token link (using nodemailer).

- The account becomes active only after the email link is verified.

### Secure Authentication (JWT)

- Once verified, brokers can log in using JWT-based authentication.

### Customer Onboarding (Exporters/Importers)

Brokers can onboard customers with:

- Name

- Email

- GSTIN

- Customer Type (importer/exporter)

### Dashboard View

- Displays broker info and onboarded customers fetched from the backend API.

### Bonus: Admin Dashboard (Optional)

- Admins can view all brokers and customers.

### Responsive and Clean UI

- Built with React, optimized for both desktop and mobile.

## Tech Stack

| Layer             | Technology                |
| ----------------- | ------------------------- |
| **Frontend**      | React                     |
| **Backend**       | Node.js + Express         |
| **Database**      | PostgreSQL                |
| **Email Service** | Nodemailer + Gmail/SMTP   |
| **Security**      | bcrypt, JWT, dotenv, cors |
| **Validation**    | JOI and validator         |

## System Flow

```
User (Broker)
   ↓
Registration → bcrypt hash password
   ↓
Send Verification Email (link with token)
   ↓
User clicks verification link → backend verifies token → activates account
   ↓
Login (JWT issued)
   ↓
Dashboard → Onboard Customers → PostgreSQL (customers table)
   ↓
Fetch & Display Customers
```

## Security Implementation

- Passwords: Encrypted using bcrypt before saving.

- Email Verification:

- On registration, a verification token is generated.

- A verification link is emailed to the user.

- Clicking the link verifies and activates the account.

- Authentication: JWT cookies for login sessions.

- Validation: validator checks all inputs (email format, GSTIN, etc.).

- CORS & HTTPS Ready: Configured for secure API access.

- Centralized Error Handling: Clean JSON responses for all failures.

- Schema Validation: Done using JOI

## Folder Structure

```
customer-onboarding-mvp/
│
├── backend/
│   ├── index.js
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── config/
│   ├── utils/
│   ├── middleware/
│   └── schemas/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── config/
│       ├── store/
│       ├── utils/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
└── README.md
```

## Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/yourusername/customer-onboarding-mvp.git
cd customer-onboarding-mvp

```

### Backend Setup

```bash
cd backend
npm install
```

### Create .env File

```
PORT: 3000,
DATABASE_URL: DB URL (any provider) || Render_Postges_url,
JWT_SECRET: your_secret,
NODE_ENV: development/production,
FROM_NAME: yout_website_name,
FROM_EMAIL: email_to_send_for_verification,
DESTINATION_EMAIL: base_url_for_email_destination,
JWT_SECRET_2: your_secret,
FRONTEND_URL: frontend_url || http://localhost:5173,
NODEMAILER_AUTH_EMAIL: your_email (google),
NODEMAILER_AUTH_PASSWORD: your_app_password (generate from google),
```

- Start Backend Server

  ```bash
  npm run dev
  ```

### Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

#### Environment Variables

- Create .env in frontend:

```
VITE_API_URL=http://localhost:3000/api
```
