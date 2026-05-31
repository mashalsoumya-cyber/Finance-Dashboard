import Transaction from "../models/Transaction.js";
import { convertToBase } from "../utils/currency.js";
import { suggestCategory } from "../utils/categorize.js";

export async function getTransactions(req, res, next) {
  try {
    const { type, category, search, start, end } = req.query;
    const filter = { user: req.user._id };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (search) filter.description = { $regex: search, $options: "i" };
    if (start || end) filter.date = { ...(start && { $gte: new Date(start) }), ...(end && { $lte: new Date(end) }) };
    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.json(transactions);
  } catch (error) { next(error); }
}

export async function createTransaction(req, res, next) {
  try {
    const { type, amount, currency = "INR", category, description = "", paymentMethod = "Cash", date, tags = [] } = req.body;
    if (!type || !amount || !date) return res.status(400).json({ message: "type, amount and date are required" });
    const finalCategory = category || suggestCategory(description, type);
    const amountBase = convertToBase(amount, currency, req.user.currency || "INR");
    const transaction = await Transaction.create({ user: req.user._id, type, amount, currency, amountBase, category: finalCategory, description, paymentMethod, date, tags, source: "manual" });
    res.status(201).json(transaction);
  } catch (error) { next(error); }
}

export async function updateTransaction(req, res, next) {
  try {
    const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: "Transaction not found" });
    const data = { ...req.body };
    if (data.amount || data.currency) data.amountBase = convertToBase(data.amount || tx.amount, data.currency || tx.currency, req.user.currency || "INR");
    const updated = await Transaction.findByIdAndUpdate(tx._id, data, { new: true });
    res.json(updated);
  } catch (error) { next(error); }
}

export async function deleteTransaction(req, res, next) {
  try {
    const deleted = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!deleted) return res.status(404).json({ message: "Transaction not found" });
    res.json({ message: "Transaction deleted" });
  } catch (error) { next(error); }
}
