import type { Category, Expense } from "@/types/expense";

const rows: [string, string, number, Category, string][] = [
  ["Taxi", "Ishga borish", 25000, "Transport", "2026-12-03"],
  ["Tushlik", "Hamkasblar bilan osh", 45000, "Food", "2026-12-02"],
  ["Elektr energiyasi", "Noyabr oyi uchun", 120000, "Bills", "2026-12-01"],
  ["Kitob", "Next.js bo‘yicha qo‘llanma", 85000, "Education", "2026-11-29"],
  ["Dorixona", "Vitaminlar", 62000, "Health", "2026-11-27"],
  ["Metro", "Haftalik yo‘l puli", 14000, "Transport", "2026-11-26"],
  ["Kino", "Do‘stlar bilan seans", 70000, "Entertainment", "2026-11-24"],
  ["Bozorlik", "Meva va sabzavotlar", 180000, "Food", "2026-11-22"],
  ["Internet", "Oylik tarif", 99000, "Bills", "2026-11-20"],
  ["Ko‘ylak", "Bayram uchun", 220000, "Shopping", "2026-11-18"],
  ["Taxi", "Aeroportga", 75000, "Transport", "2026-11-15"],
  ["Qahva", "Ertalabki kofe", 22000, "Food", "2026-11-12"],
  ["Sovg‘a", "Tug‘ilgan kun uchun", 150000, "Other", "2026-11-09"],
];

export const initialExpenses: Expense[] = rows.map(
  ([title, description, amount, category, date], i) => ({
    id: String(i + 1), title, description, amount, category, date,
  }),
);
