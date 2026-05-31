import mongoose from "mongoose";

const recurringRuleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ["income", "expense"], default: "expense" },
  amount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  category: { type: String, default: "Bills" },
  description: { type: String },
  dayOfMonth: { type: Number, min: 1, max: 28, default: 1 },
  active: { type: Boolean, default: true },
  lastGeneratedMonth: { type: String }
}, { timestamps: true });

export default mongoose.model("RecurringRule", recurringRuleSchema);
