# 💰 Savings App API - Backend Solution

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-green)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

> **Tutor/Developer Project**: A robust savings application backend that I built to help my students understand wallet management, transaction handling, and financial application architecture.

## 🎯 Overview

This is a production-ready savings application API that allows users to create savings plans, make payments, track progress, and manage their financial goals. Built as a teaching tool to demonstrate real-world financial app development concepts to my students.

### ✨ Key Features

- 🔐 **JWT-based Authentication** with refresh tokens
- 💳 **Paystack Integration** for payment processing (NGN)
- 📊 **Savings Plan Management** with flexible configurations
- 💰 **Wallet System** for tracking user balances
- 📈 **Transaction History** with detailed records
- ⚡ **Recurring Payments** with auto-debit support
- 🔒 **Security Best Practices** implemented throughout

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────┐
│ Client │
└─────────────────────────────────────────────┘
│
┌─────────────────────────────────────────────┐
│ Express Server │
│ ┌─────────┐ ┌──────────┐ ┌────────────┐ │
│ │ Auth │ │ Savings │ │ Payments │ │
│ │ Routes │ │ Routes │ │ Routes │ │
│ └─────────┘ └──────────┘ └────────────┘ │
└─────────────────────────────────────────────┘
│
┌─────────────────────────────────────────────┐
│ Controllers & Services │
└─────────────────────────────────────────────┘
│
┌─────────────────────────────────────────────┐
│ MongoDB Database │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ │
│ │Users │ │Plans │ │Trans │ │Wallet│ │
│ └──────┘ └──────┘ └──────┘ └──────┘ │
└─────────────────────────────────────────────┘

```


## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- MongoDB 6.x or higher
- Paystack account (for payment processing)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/savings-app-api.git
cd savings-app-api

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env


```


### Server
```text
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Database
```text
MONGODB_URI=mongodb://localhost:27017/savings_app
```

### JWT
```text
JWT_ACCESS_SECRET=your_access_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

### Paystack (for Nigerian payments)
```text
PAYSTACK_SECRET_KEY=your_paystack_secret_key
PAYSTACK_PUBLIC_KEY=your_paystack_public_key
PAYSTACK_BASE_URL=https://api.paystack.co
PAYSTACK_SECRET_HASH=your_webhook_secret_hash

```


### Development mode
```text
npm run dev
```

### Production mode
```text
npm start
```

### Run tests
```text
npm test
```


## 📚 API Documentation

### Swagger Documentation
Once the server is running, visit:  
**http://localhost:5000/api-docs**

---

### 🔑 Key Endpoints

```text

| Method | Endpoint                          | Description                     | Auth Required |
|------|----------------------------------|---------------------------------|--------------|
| POST | /api/v1/auth/register            | Register new user               | No           |
| POST | /api/v1/auth/login               | User login                      | No           |
| GET  | /api/v1/auth/me                  | Get current user                | Yes          |
| POST | /api/v1/savings                  | Create savings plan             | Yes          |
| GET  | /api/v1/savings                  | Get user's savings plans        | Yes          |
| POST | /api/v1/payments/initialize      | Initialize payment              | Yes          |
| GET  | /api/v1/payments/verify          | Verify payment                  | No           |

---

```

### 🔐 Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```http
Authorization: Bearer <access_token>
```


## 🗄️ Database Models

### 👤 User Model

- Basic user information with authentication

- Refresh token storage for secure session management

- Email verification support

### 💰 SavingsPlan Model

- Flexible savings configurations (duration, amount, recurrence)

- Progress tracking with automatic completion detection

- Support for one-time and recurring payments

### 👛 Wallet Model

- User balance tracking

- Total savings aggregation

- Currency support (NGN by default)

### 💳 Transaction Model

- Detailed payment records

- Paystack integration for Nigerian payments

- Status tracking (pending, successful, failed)

## 🔧 Technology Stack

- Runtime: Node.js

- Framework: Express.js

- Database: MongoDB with Mongoose ODM

- Authentication: JWT with bcrypt password hashing

- Payments: Paystack API (Nigeria)

- Validation: Built-in Mongoose validation

- Security: Helmet, CORS, rate limiting ready

- Documentation: Swagger / OpenAPI

## 🛡️ Security Features

- Password hashing with bcrypt (12 rounds)

- JWT tokens with short-lived access tokens

- Refresh token rotation

- Environment-based configuration

- Input validation and sanitization

- CORS configuration

- Centralized error handling middleware

- Request rate limiting (ready for implementation)


## 🧪 Testing the API

### Using cURL

```bash
# Register a new user
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "securepassword123",
    "phone": "+2348012345678"
  }'

# Create a savings plan (after authentication)
curl -X POST http://localhost:5000/api/v1/savings \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Car Fund",
    "targetAmount": 5000000,
    "monthlyAmount": 100000,
    "durationMonths": 12
  }'

  ```

## 🤝 Contributing
This project was created to help students learn backend development. If you're interested in contributing:

1. Fork the repository

1. Create a feature branch (git checkout -b feature/AmazingFeature)

1. Commit your changes (git commit -m 'Add some AmazingFeature')

1. Push to the branch (git push origin feature/AmazingFeature)

1. Open a Pull Request


## Teaching Points Covered

This project demonstrates:

- RESTful API design best practices

- Authentication and authorization patterns

- Financial application architecture

- Third-party API integration (Paystack)

- Database modeling for financial data

- Error handling and validation

- Security considerations for financial apps

## 📖 Learning Resources

As a tutor, I've included educational comments throughout the code. Look for:

1. Security considerations in authController.js

1. Payment flow explanations in paymentController.js

1. Database design patterns in model files

1. Error handling strategies in errorHandler.js

1. Middleware architecture in auth.js



## 🚨 Common Issues & Solutions

### 1. MongoDB Connection Issues
```bash
# Make sure MongoDB is running
sudo systemctl start mongod

# Or for macOS
brew services start mongodb-community
```


### 2. JWT Token Issues

- Ensure JWT secrets are set in .env

- Tokens expire: access=15min, refresh=7days

- Use refresh token endpoint to get new tokens


### 3. Paystack Integration

- Nigerian phone numbers required (+234 format)

- Test with Paystack test keys first

- Webhook URL must be publicly accessible

## 📊 Project Structure

```text
savings-app-api/
├── controllers/          # Business logic
│   ├── authController.js
│   ├── savingsController.js
│   └── paymentController.js
├── models/              # MongoDB schemas
│   ├── User.js
│   ├── SavingsPlan.js
│   ├── Transaction.js
│   └── Wallet.js
├── routes/              # API routes
│   ├── auth.js
│   ├── savings.js
│   └── payments.js
├── middlewares/         # Custom middleware
│   ├── auth.js
│   └── errorHandler.js
├── utils/               # Helper functions
│   ├── generateTokens.js
│   └── paystackService.js
├── database/            # DB connection
│   └── db.js
├── .env.example         # Environment template
├── package.json         # Dependencies
└── index.js            # Entry point
```

## 📈 Future Enhancements
Planned features for student learning:

1. Admin Dashboard - User management interface

1. Analytics - Savings trend analysis

1. Notifications - Email/SMS reminders

1. Multi-currency - International payment support

1. Investment Options - Connect savings to investments

1. Social Features - Group savings challenges

## 👨‍🏫 Tutor Notes

This project is intentionally structured to teach:

- Clean code organization

- Separation of concerns

- Error handling patterns

- Security best practices

- API documentation

- Testing strategies


Each file includes educational comments explaining design decisions and alternative approaches.


## 🙏 Acknowledgments

- [Paystack](https://paystack.com) for their excellent payment API

- My students for the inspiration to build this teaching tool

- The open-source community for amazing tools and libraries

Built with ❤️ by Favour Ronald Enu - Developer & Tutor

Helping students bridge the gap between theory and real-world application development