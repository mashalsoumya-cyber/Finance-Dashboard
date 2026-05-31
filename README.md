# Smart Expense Tracker Web App

An advanced MERN Stack personal finance dashboard for tracking income, expenses, budgets, recurring payments, multi-currency values, CSV imports, and spending analytics.

## Problem Statement
Many students, employees, families, freelancers, and small businesses lose track of daily spending. This app helps users record transactions, auto-categorize expenses, set budgets, and view dashboard insights before overspending.

## Features
- JWT register/login authentication
- Add, edit, delete, and filter transactions
- Income and expense tracking
- Auto-categorization using keyword rules
- Budget setup and budget alerts
- Dashboard KPIs: income, expense, balance, savings rate
- Category-wise pie chart and monthly trend chart using Recharts
- CSV transaction import
- Receipt OCR stub API for future AI/OCR integration
- Multi-currency conversion stub
- Recurring expenses generator
- Clean responsive UI with Tailwind CSS
- GitHub-ready folder structure

## Tech Stack
Frontend: React + Vite, Tailwind CSS, React Router, Axios, Recharts, Lucide Icons  
Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, multer, csv-parser  
Database: MongoDB Atlas or local MongoDB

## Architecture
```txt
User Browser
   ↓
React Frontend (client)
   ↓ Axios JWT requests
Express REST API (server)
   ↓ Mongoose models
MongoDB Database
```

## Folder Structure
```txt
Smart-Expense-Tracker-Web-App/
├── client/                  # React frontend
│   ├── src/components/       # UI components
│   ├── src/pages/            # Login, Register, Dashboard, Transactions, Budgets, Import
│   ├── src/services/         # Axios API setup
│   └── package.json
├── server/                  # Express backend
│   ├── config/              # DB connection
│   ├── controllers/         # Business logic
│   ├── middleware/          # Auth and error middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── utils/               # Helpers
│   ├── seed/                # Demo data
│   └── package.json
├── docs/                    # Project guide and interview prep
├── screenshots/             # Add your output screenshots here
├── .gitignore
└── README.md
```

## Setup Instructions

### 1. Open project in VS Code
```bash
cd Smart-Expense-Tracker-Web-App
```

### 2. Install dependencies
```bash
npm run install:all
```

### 3. Configure backend environment
Create `server/.env` using `server/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_expense_tracker
JWT_SECRET=change_this_secret
CLIENT_URL=http://localhost:5173
BASE_CURRENCY=INR
```

### 4. Run MongoDB
Use local MongoDB or MongoDB Atlas. For local MongoDB, make sure MongoDB service is running.

### 5. Seed sample data
```bash
npm run seed
```
Sample login:
```txt
Email: demo@example.com
Password: demo1234
```

### 6. Start full project
```bash
npm run dev
```
Frontend: http://localhost:5173  
Backend: http://localhost:5000

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/transactions | List transactions |
| POST | /api/transactions | Add transaction |
| PUT | /api/transactions/:id | Update transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/budgets | List budgets |
| POST | /api/budgets | Create budget |
| DELETE | /api/budgets/:id | Delete budget |
| GET | /api/dashboard/summary | Dashboard analytics |
| POST | /api/import/csv | Import CSV |
| POST | /api/import/ocr | Receipt OCR stub |
| POST | /api/recurring/run | Generate recurring transactions |

## CSV Format
Use `docs/sample-transactions.csv`.

## Screenshots to Capture
- Register page
- Login page
- Dashboard KPIs
- Category chart
- Monthly trend chart
- Add transaction page
- Budget alert section
- CSV import result
- MongoDB collection data
- GitHub repository preview

## GitHub Push Commands
```bash
git init
git add .
git commit -m "Initial commit: Smart Expense Tracker MERN project"
git branch -M main
git remote add origin https://github.com/mashalsoumya-cyber/Smart-Expense-Tracker-Web-App.git
git push -u origin main
```

## Interview: Explain Your Project
This Smart Expense Tracker is a full-stack MERN web app that helps users track income, expenses, budgets, and spending patterns. I built authentication using JWT, REST APIs using Express, MongoDB schemas with Mongoose, and a React dashboard with charts. Users can add transactions manually, import CSV files, set budgets, and view financial insights like income, expenses, savings rate, category-wise spending, and monthly trends.

## Future Enhancements
- Real OCR integration using Tesseract or cloud OCR
- Bank API integration
- AI spending prediction
- Email budget alerts
- PDF monthly report export
- Mobile app version
