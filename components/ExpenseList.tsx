"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Filters from "@/components/Filters";
import Pagination from "@/components/Pagination";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { queryExpenses } from "@/lib/query";
import { CATEGORIES, type Expense } from "@/types/expense";

export default function ExpenseList() {
  const params = useSearchParams();
  const [expenses, setExpenses] = useState<Expense[] | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api<Expense[]>("/api/expenses").then(setExpenses).catch((e: Error) => setError(e.message));
  }, []);

  async function remove(expense: Expense) {
    if (!confirm(`“${expense.title}” o‘chirilsinmi?`)) return;
    setError("");
    setMessage("");
    try {
      await api(`/api/expenses/${expense.id}`, { method: "DELETE" });
      setExpenses((list) => list?.filter((e) => e.id !== expense.id) ?? null);
      setMessage(`“${expense.title}” o‘chirildi.`);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const result = queryExpenses(expenses ?? [], new URLSearchParams(params.toString()));

  return (
    <>
      <Filters sort={result.sort} />
      {message && <p className="card success" role="status">{message}</p>}
      {error && <p className="card error" role="alert">{error}</p>}
      {!expenses ? (
        !error && <p className="muted">Yuklanmoqda...</p>
      ) : (
        <>
          <p className="muted">Topildi: {result.total} ta · Jami: {formatMoney(result.sum)}</p>
          {result.items.length === 0 && <p className="card muted">Mos xarajat topilmadi.</p>}
          <ul className="list">
            {result.items.map((e) => (
              <li key={e.id} className="card row">
                <div className="info">
                  <Link href={`/expenses/${e.id}`} className="title">{e.title}</Link>
                  <span className="muted"><span className="badge">{CATEGORIES[e.category]}</span> {formatDate(e.date)}</span>
                </div>
                <strong>{formatMoney(e.amount)}</strong>
                <div className="actions">
                  <Link href={`/expenses/${e.id}`} className="btn small secondary">Ko‘rish</Link>
                  <Link href={`/expenses/edit/${e.id}`} className="btn small secondary">Tahrirlash</Link>
                  <button className="btn small danger" onClick={() => remove(e)}>O‘chirish</button>
                </div>
              </li>
            ))}
          </ul>
          <Pagination page={result.page} totalPages={result.totalPages} />
        </>
      )}
    </>
  );
}
