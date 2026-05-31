import fs from "fs";
import csv from "csv-parser";
import Transaction from "../models/Transaction.js";
import { convertToBase } from "../utils/currency.js";
import { suggestCategory } from "../utils/categorize.js";

export async function importCsv(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ message: "CSV file is required" });
    const rows = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", row => rows.push(row))
      .on("end", async () => {
        const created = [];
        for (const row of rows) {
          const type = (row.type || row.Type || "expense").toLowerCase();
          const amount = Math.abs(Number(row.amount || row.Amount || 0));
          const currency = (row.currency || row.Currency || "INR").toUpperCase();
          const description = row.description || row.Description || row.memo || "Imported transaction";
          const date = row.date || row.Date || new Date();
          const category = row.category || row.Category || suggestCategory(description, type);
          if (!amount) continue;
          created.push(await Transaction.create({ user: req.user._id, type, amount, currency, amountBase: convertToBase(amount, currency, req.user.currency), category, description, date, source: "csv" }));
        }
        fs.unlinkSync(req.file.path);
        res.json({ imported: created.length, transactions: created });
      });
  } catch (error) { next(error); }
}

export async function ocrStub(req, res) {
  res.json({ message: "OCR stub ready. Replace this with real OCR later.", extracted: ["Cafe Latte 180 INR", "GST 9 INR", "Total 189 INR"], suggestedTransaction: { type: "expense", amount: 189, currency: "INR", category: "Food", description: "Cafe receipt" } });
}
