import { initialExpenses } from "@/data/expenses";
import type { Expense, ExpenseInput } from "@/types/expense";

// Vaqtinchalik xotira. globalThis barcha route fayllari bitta arraydan foydalanishini ta'minlaydi.
const globalStore = globalThis as unknown as { expenses?: Expense[] };
const expenses = (globalStore.expenses ??= [...initialExpenses]);

export const getExpenses = () => expenses;

export const findExpense = (id: string) => expenses.find((e) => e.id === id);

export function createExpense(input: ExpenseInput): Expense {
  const expense = { id: crypto.randomUUID(), ...input };
  expenses.unshift(expense);
  return expense;
}

export function updateExpense(id: string, changes: Partial<ExpenseInput>) {
  const expense = findExpense(id);
  if (expense) Object.assign(expense, changes);
  return expense;
}

export function deleteExpense(id: string) {
  const index = expenses.findIndex((e) => e.id === id);
  if (index === -1) return false;
  expenses.splice(index, 1);
  return true;
}
