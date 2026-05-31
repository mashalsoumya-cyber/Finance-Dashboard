# Interview Questions and Answers

## 1. Explain your project.
My project is a Smart Expense Tracker Web App. It helps users track income, expenses, budgets, and spending trends. I built it using React, Node.js, Express, MongoDB, Mongoose, JWT authentication, and Recharts. Users can log in, add transactions, import CSV data, set budgets, and view dashboard analytics.

## 2. What problem does it solve?
It solves poor personal finance tracking. Users can understand where money is spent, avoid overspending, and plan monthly budgets.

## 3. Why did you choose MERN stack?
MERN is widely used for full-stack web apps. React builds interactive UI, Express handles APIs, MongoDB stores flexible finance data, and Node connects everything efficiently.

## 4. How did you implement authentication?
I used JWT authentication. After login, the backend returns a token. The frontend stores it and sends it in the Authorization header for protected API routes.

## 5. What collections did you create?
Users, Transactions, Budgets, and RecurringRules.

## 6. How does auto-categorization work?
The backend checks transaction descriptions for keywords like Zomato, Uber, Amazon, Rent, and assigns a category automatically.

## 7. How are dashboard charts generated?
The backend groups transactions by category and month. The frontend displays this data using Recharts pie and bar charts.

## 8. How does budget alert work?
Budget usage is calculated by comparing category spending with the saved budget limit. If spending crosses 80% or 100%, the UI shows alerts.

## 9. What challenges did you face?
Important challenges were protecting routes, aggregating dashboard data correctly, handling user-specific records, and making the UI responsive.

## 10. How can this project be improved?
It can be improved with real OCR, bank sync, email alerts, AI-based expense prediction, PDF reports, and mobile app support.
