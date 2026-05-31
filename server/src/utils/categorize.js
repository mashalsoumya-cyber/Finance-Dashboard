const rules = [
  { category: "Food", keywords: ["zomato", "swiggy", "restaurant", "cafe", "pizza", "hotel"] },
  { category: "Travel", keywords: ["uber", "ola", "metro", "bus", "train", "fuel", "petrol"] },
  { category: "Shopping", keywords: ["amazon", "flipkart", "myntra", "mall", "shopping"] },
  { category: "Rent", keywords: ["rent", "room", "pg", "hostel"] },
  { category: "Bills", keywords: ["electricity", "wifi", "internet", "recharge", "bill"] },
  { category: "Education", keywords: ["course", "college", "exam", "book", "tuition"] },
  { category: "Salary", keywords: ["salary", "stipend", "freelance"] }
];

export function suggestCategory(description = "", type = "expense") {
  const text = description.toLowerCase();
  const matched = rules.find(rule => rule.keywords.some(keyword => text.includes(keyword)));
  if (matched) return matched.category;
  return type === "income" ? "Income" : "Other";
}
