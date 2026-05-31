import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";

export async function summary(req, res, next) {
  try {
    const month = req.query.month || new Date().toISOString().slice(0, 7);
    const start = new Date(`${month}-01T00:00:00.000Z`);
    const end = new Date(start); end.setMonth(end.getMonth() + 1);
    const txns = await Transaction.find({ user: req.user._id, date: { $gte: start, $lt: end } }).sort({ date: 1 });
    const income = txns.filter(t => t.type === "income").reduce((sum, t) => sum + t.amountBase, 0);
    const expense = txns.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amountBase, 0);
    const balance = income - expense;
    const savingsRate = income ? Math.round((balance / income) * 100) : 0;
    const categoryMap = {};
    txns.filter(t => t.type === "expense").forEach(t => { categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amountBase; });
    const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
    const dailyMap = {};
    txns.forEach(t => {
      const key = t.date.toISOString().slice(0, 10);
      dailyMap[key] = dailyMap[key] || { date: key, income: 0, expense: 0 };
      dailyMap[key][t.type] += t.amountBase;
    });
    const trendData = Object.values(dailyMap);
    const budgets = await Budget.find({ user: req.user._id, month });
    const budgetTotal = budgets.reduce((sum, b) => sum + b.amount, 0);
    const alerts = categoryData.filter(c => {
      const b = budgets.find(x => x.category === c.name);
      return b && c.value >= b.amount * 0.8;
    }).map(c => {
      const b = budgets.find(x => x.category === c.name);
      return { category: c.name, spent: c.value, limit: b.amount, level: c.value >= b.amount ? "Exceeded" : "Warning" };
    });
    res.json({ income, expense, balance, savingsRate, budgetTotal, categoryData, trendData, alerts, transactionCount: txns.length });
  } catch (error) { next(error); }
}
