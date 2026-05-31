const ratesToINR = { INR: 1, USD: 83, EUR: 90, GBP: 105 };
export function convertToBase(amount, currency = "INR", base = "INR") {
  if (currency === base) return Number(amount);
  const inr = Number(amount) * (ratesToINR[currency] || 1);
  if (base === "INR") return inr;
  return inr / (ratesToINR[base] || 1);
}
