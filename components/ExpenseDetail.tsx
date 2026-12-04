"use client";

import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { useState } from "react";
import { useExpense } from "@/components/useExpense";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { CATEGORIES } from "@/types/expense";

export default function ExpenseDetail({ id }: { id: string }) {
  const router = useRouter();
  const { expense, error, missing } = useExpense(id);
  const [deleteError, setDeleteError] = useState("");

  if (missing) notFound();
  if (error) return <p className="card error">{error.message}</p>;
  if (!expense) return <p className="muted">Yuklanmoqda...</p>;

  async function remove() {
    if (!confirm("Xarajat o‘chirilsinmi?")) return;
    try {
      await api(`/api/expenses/${id}`, { method: "DELETE" });
      alert("Xarajat o‘chirildi.");
      router.push("/expenses");
    } catch (e) {
      setDeleteError((e as Error).message);
    }
  }

  return (
    <article className="card detail">
      <span className="badge">{CATEGORIES[expense.category]}</span>
      <h1>{expense.title}</h1>
      <p className="big">{formatMoney(expense.amount)}</p>
      <p className="muted">Sana: {formatDate(expense.date)}</p>
      <p>{expense.description || "Izoh kiritilmagan."}</p>
      {deleteError && <p className="error" role="alert">{deleteError}</p>}
      <div className="actions">
        <Link href="/expenses" className="btn secondary">← Ro‘yxatga</Link>
        <Link href={`/expenses/edit/${expense.id}`} className="btn">Tahrirlash</Link>
        <button className="btn danger" onClick={remove}>O‘chirish</button>
      </div>
    </article>
  );
}
