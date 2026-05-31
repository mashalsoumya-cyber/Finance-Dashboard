import Budget from "../models/Budget.js";
import Transaction from "../models/Transaction.js";

export async function getBudgets(req, res, next) {
  try {
    const month = req.query.month || new Date().toISOString().slice(0, 7);
    const budgets = await Budget.find({ user: req.user._id, month }).sort({ category: 1 });
    const start = new Date(`${month}-01T00:00:00.000Z`);
    const end = new Date(start); end.setMonth(end.getMonth() + 1);
    const results = await Promise.all(budgets.map(async budget => {
      const spent = await Transaction.aggregate([
        { $match: { user: req.user._id, type: "expense", category: budget.category, date: { $gte: start, $lt: end } } },
        { $group: { _id: null, total: { $sum: "$amountBase" } } }
      ]);
      const used = spent[0]?.total || 0;
      return { ...budget.toObject(), spent: used, percentage: Math.round((used / budget.amount) * 100), alert: used >= budget.amount ? "Exceeded" : used >= budget.amount * 0.8 ? "Warning" : "Safe" };
    }));
    res.json(results);
  } catch (error) { next(error); }
}

export async function upsertBudget(req, res, next) {
  try {
    const { category, amount, currency = "INR", month } = req.body;
    if (!category || !amount || !month) return res.status(400).json({ message: "category, amount and month are required" });
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category, month },
      { amount, currency },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(budget);
  } catch (error) { next(error); }
}

export async function deleteBudget(req, res, next) {
  try {
    await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: "Budget deleted" });
  } catch (error) { next(error); }
}
