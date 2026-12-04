"use client";

import { notFound } from "next/navigation";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpense } from "@/components/useExpense";

export default function EditExpense({ id }: { id: string }) {
  const { expense, error, missing } = useExpense(id);

  if (missing) notFound();
  if (error) return <p className="card error">{error.message}</p>;
  if (!expense) return <p className="muted">Yuklanmoqda...</p>;
  return <ExpenseForm expense={expense} />;
}
