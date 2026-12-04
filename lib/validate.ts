import { CATEGORIES, type ExpenseInput } from "@/types/expense";

export type Errors = Partial<Record<keyof ExpenseInput, string>>;

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** partial = true bo'lsa (PATCH), faqat yuborilgan maydonlar tekshiriladi. */
export function validateExpense(body: unknown, partial = false) {
  const errors: Errors = {};
  const data: Partial<ExpenseInput> = {};
  const raw = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const has = (key: string) => !partial || raw[key] !== undefined;

  if (has("title")) {
    const title = typeof raw.title === "string" ? raw.title.trim() : "";
    if (title.length < 2 || title.length > 60) errors.title = "Nom 2–60 ta belgidan iborat bo‘lsin.";
    else data.title = title;
  }
  if (has("description")) {
    const description = typeof raw.description === "string" ? raw.description.trim() : "";
    if (description.length > 300) errors.description = "Izoh 300 belgidan oshmasin.";
    else data.description = description;
  }
  if (has("amount")) {
    const amount = typeof raw.amount === "number" ? raw.amount : NaN;
    if (!Number.isFinite(amount) || amount <= 0) errors.amount = "Summa 0 dan katta son bo‘lsin.";
    else data.amount = amount;
  }
  if (has("category")) {
    const category = raw.category;
    if (typeof category !== "string" || !Object.hasOwn(CATEGORIES, category))
      errors.category = "Kategoriyani tanlang.";
    else data.category = category as ExpenseInput["category"];
  }
  if (has("date")) {
    const date = typeof raw.date === "string" ? raw.date : "";
    if (!isRealDate(date)) errors.date = "To‘g‘ri sanani kiriting.";
    else data.date = date;
  }

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
