import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User.js";
import Transaction from "../src/models/Transaction.js";
import Budget from "../src/models/Budget.js";
import RecurringRule from "../src/models/RecurringRule.js";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_expense_tracker";
const month = new Date().toISOString().slice(0, 7);

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Promise.all([User.deleteMany({}), Transaction.deleteMany({}), Budget.deleteMany({}), RecurringRule.deleteMany({})]);
  const password = await bcrypt.hash("demo1234", 10);
  const user = await User.create({ name: "Demo User", email: "demo@example.com", password, currency: "INR" });
  const txns = [
    ["income", 45000, "Salary", "Salary Credit", 1],
    ["expense", 480, "Food", "Zomato Dinner", 2],
    ["expense", 320, "Travel", "Uber to Office", 3],
    ["expense", 1499, "Shopping", "Amazon Headphones", 5],
    ["expense", 9000, "Rent", "Room Rent", 7],
    ["expense", 1200, "Education", "Online Course", 10],
    ["expense", 950, "Bills", "Wifi bill", 12]
  ];
  for (const [type, amount, category, description, day] of txns) {
    await Transaction.create({ user: user._id, type, amount, currency: "INR", amountBase: amount, category, description, paymentMethod: "UPI", source: "manual", date: new Date(`${month}-${String(day).padStart(2,"0")}T10:00:00.000Z`) });
  }
  await Budget.insertMany([
    { user: user._id, category: "Food", amount: 3000, currency: "INR", month },
    { user: user._id, category: "Travel", amount: 2500, currency: "INR", month },
    { user: user._id, category: "Shopping", amount: 4000, currency: "INR", month },
    { user: user._id, category: "Rent", amount: 9000, currency: "INR", month },
    { user: user._id, category: "Bills", amount: 1500, currency: "INR", month }
  ]);
  await RecurringRule.create({ user: user._id, title: "Monthly Rent", type: "expense", amount: 9000, currency: "INR", category: "Rent", dayOfMonth: 7, description: "Room Rent" });
  console.log("Seed completed: demo@example.com / demo1234");
  await mongoose.disconnect();
}
seed().catch(err => { console.error(err); process.exit(1); });
