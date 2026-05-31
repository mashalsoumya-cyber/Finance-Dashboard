import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["income", "expense"], required: true },
  amount: { type: Number, required: true, min: 0 },
  currency: { type: String, default: "INR" },
  amountBase: { type: Number, required: true },
  category: { type: String, required: true, default: "Other" },
  description: { type: String, trim: true },
  paymentMethod: { type: String, default: "Cash" },
  source: { type: String, enum: ["manual", "csv", "ocr", "recurring"], default: "manual" },
  date: { type: Date, required: true },
  tags: [{ type: String }]
}, { timestamps: true });

export default mongoose.model("Transaction", transactionSchema);
