# Banking System Backend

A RESTful Banking System Backend built using Node.js, Express.js, and MongoDB. This project provides user authentication, account management, balance tracking, and secure money transfer functionality.

## 🚀 Features

- User Registration and Login
- JWT Authentication
- Password Hashing using bcrypt
- Account Creation
- Account Status Management (ACTIVE, FROZEN, CLOSED)
- Balance Management
- Money Transfer Between Accounts
- Transaction History
- Ledger Management
- MongoDB Transactions
- Email Notifications
- Secure API Routes

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Nodemailer
- Multer (if configured)

## 📁 Project Structure

```text
banking-system/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── services/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/himmat2510/banking-system-backend.git
```

Navigate to the project directory:

```bash
cd banking-system-backend
```

Install dependencies:

```bash
npm install
```

## 🔐 Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add other environment variables required by your email service.

## ▶️ Run the Project

Start the development server:

```bash
npm node server.js
```

Or:

```bash
npx nodemon server.js
```

## 🔒 Security

- JWT-based authentication
- Password hashing
- Protected routes
- Environment variables for sensitive credentials
- Account ownership validation

## 👨‍💻 Author

**Himmat Singh Rajput**

GitHub: https://github.com/himmat2510