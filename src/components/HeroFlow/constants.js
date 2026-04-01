export const billCards = [
  { id: 1, vendor: "Sharma Electronics", amount: "₹24,500", emoji: "🧾", color: "#ef4444" },
  { id: 2, vendor: "Metro Supplies", amount: "₹32,000", emoji: "📄", color: "#f59e0b" },
  { id: 3, vendor: "Gupta Traders", amount: "₹45,000", emoji: "🧾", color: "#8b5cf6" },
  { id: 4, vendor: "Quick Print", amount: "₹35,000", emoji: "📑", color: "#ec4899" },
  { id: 5, vendor: "Royal Packaging", amount: "₹18,200", emoji: "🧾", color: "#06b6d4" },
  { id: 6, vendor: "City Electricals", amount: "₹67,500", emoji: "📄", color: "#f97316" },
];

export const scatterTargets = [
  { x: 6,  y: 12, r: -18 },
  { x: 82, y: 8,  r: 22 },
  { x: 3,  y: 45, r: 15 },
  { x: 85, y: 42, r: -20 },
  { x: 8,  y: 78, r: 20 },
  { x: 80, y: 75, r: -16 },
];

export const organizedTargets = [
  { x: 38, y: 32, r: 0 },
  { x: 55, y: 32, r: 0 },
  { x: 38, y: 48, r: 0 },
  { x: 55, y: 48, r: 0 },
  { x: 38, y: 64, r: 0 },
  { x: 55, y: 64, r: 0 },
];

export const leftStackTargets = [
  { x: 8,  y: 28, r: 0 },
  { x: 22, y: 28, r: 0 },
  { x: 8,  y: 44, r: 0 },
  { x: 22, y: 44, r: 0 },
  { x: 8,  y: 60, r: 0 },
  { x: 22, y: 60, r: 0 },
];

export const chatSequence = [
  { from: "user", text: "📄 Here's the bill from Sharma Electronics", hasFile: true },
  { from: "bot", text: "✅ Captured!\n💰 ₹24,500\n🏢 Sharma Electronics\n📅 31 Mar 2026\n\nAdded to your books!" },
  { from: "user", text: "📄 Bill from Metro Supplies", hasFile: true },
  { from: "bot", text: "✅ Got it!\n💰 ₹32,000\n🏢 Metro Supplies\n📦 Paper & Ink\n🧾 GST: ₹5,760\n\nBooked!" },
];
