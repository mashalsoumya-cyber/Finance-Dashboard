import RecurringRule from "../models/RecurringRule.js";
import Transaction from "../models/Transaction.js";
import { convertToBase } from "../utils/currency.js";

export async function createRule(req, res, next) {
  try {
    const rule = await RecurringRule.create({ ...req.body, user: req.user._id });
    res.status(201).json(rule);
  } catch (error) { next(error); }
}

export async function getRules(req, res, next) {
  try { res.json(await RecurringRule.find({ user: req.user._id }).sort({ createdAt: -1 })); }
  catch (error) { next(error); }
}

export async function runRecurring(req, res, next) {
  try {
    const now = new Date();
    const month = now.toISOString().slice(0, 7);
    const rules = await RecurringRule.find({ user: req.user._id, active: true, lastGeneratedMonth: { $ne: month } });
    let count = 0;
    for (const rule of rules) {
      if (now.getDate() >= rule.dayOfMonth) {
        await Transaction.create({ user: req.user._id, type: rule.type, amount: rule.amount, currency: rule.currency, amountBase: convertToBase(rule.amount, rule.currency, req.user.currency), category: rule.category, description: rule.description || rule.title, date: now, source: "recurring" });
        rule.lastGeneratedMonth = month;
        await rule.save();
        count++;
      }
    }
    res.json({ generated: count });
  } catch (error) { next(error); }
}
